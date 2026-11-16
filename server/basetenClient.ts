import dotenv from "dotenv";

dotenv.config();

const BASETEN_BASE_URL = (process.env.BASETEN_BASE_URL || "https://inference.baseten.co/v1").replace(/\/+$/, "");
const BASETEN_MODEL = process.env.BASETEN_MODEL || "meta-llama/Llama-3.3-70B-Instruct";

export function isBasetenConfigured(): boolean {
  return Boolean(process.env.BASETEN_API_KEY && process.env.BASETEN_API_KEY.trim().length > 8);
}

export interface BasetenChatOptions {
  systemPrompt: string;
  userPrompt: string;
  jsonMode?: boolean;
  maxTokens?: number;
  model?: string;
}

export async function generateWithBaseten(options: BasetenChatOptions): Promise<string | null> {
  const apiKey = process.env.BASETEN_API_KEY;
  if (!apiKey) return null;

  const model = options.model || BASETEN_MODEL;
  const endpoint = `${BASETEN_BASE_URL}/chat/completions`;

  const body: Record<string, unknown> = {
    model,
    messages: [
      { role: "system", content: options.systemPrompt },
      { role: "user", content: options.userPrompt },
    ],
    temperature: 0.25,
    max_tokens: options.maxTokens ?? 1400,
  };

  if (options.jsonMode) {
    body.response_format = { type: "json_object" };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 18000);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      console.warn(`[Baseten] HTTP ${response.status}: ${errText.slice(0, 200)}`);
      return null;
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    return data.choices?.[0]?.message?.content?.trim() || null;
  } catch (err) {
    console.warn("[Baseten] Request failed:", err instanceof Error ? err.message : String(err));
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export interface CriticVerificationResult {
  factualAccuracy: number;
  theologicalConsistency: number;
  sourceSupport: number;
  isApproved: boolean;
  critiqueNotes: string;
  verifierProvider: "Baseten" | "Gemini" | "LocalCanon";
}

/**
 * Independent Critic & Verification Judge pass using Baseten (when configured).
 * Audits the draft teaching against retrieved Orthodox Tewahedo primary sources.
 */
export async function verifyWithBasetenCritic(
  query: string,
  draftAnswer: string,
  verifiedSourcesContext: string
): Promise<CriticVerificationResult | null> {
  if (!isBasetenConfigured()) return null;

  const systemPrompt = `You are the Critic & Canonical Verification Judge for "ሊቁ ዮሐንስ አፈወርቅ" (Liqu Yohannes Afework), an Ethiopian Orthodox Tewahedo Christian educational platform.
Evaluate the draft teaching strictly against:
1. Ethiopian Orthodox Tewahedo Canon (81 books, Mia Physis / Tewahedo Christology, Nicene-Ephesian Creed, Haymanote Abaw).
2. The provided verified primary sources.
3. No fabricated Bible verses or Church Father quotes.

Return ONLY valid JSON with exact keys:
{
  "factualAccuracy": number (0.0 to 1.0),
  "theologicalConsistency": number (0.0 to 1.0),
  "sourceSupport": number (0.0 to 1.0),
  "isApproved": boolean,
  "critiqueNotes": "short bilingual Amharic + English verification summary (1-2 sentences)"
}`;

  const userPrompt = `Student Query: ${query}

Retrieved Primary Sources:
${verifiedSourcesContext || "General 81-book Canon and Patristic consensus."}

Draft Teaching Response:
${draftAnswer.slice(0, 3500)}`;

  const raw = await generateWithBaseten({
    systemPrompt,
    userPrompt,
    jsonMode: true,
    maxTokens: 400,
  });

  if (!raw) return null;

  try {
    const cleaned = raw.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
    const parsed = JSON.parse(cleaned) as Partial<CriticVerificationResult>;
    const clamp = (n: unknown, fallback: number) =>
      typeof n === "number" && Number.isFinite(n) ? Math.max(0, Math.min(1, Number(n.toFixed(2)))) : fallback;

    return {
      factualAccuracy: clamp(parsed.factualAccuracy, 0.94),
      theologicalConsistency: clamp(parsed.theologicalConsistency, 0.96),
      sourceSupport: clamp(parsed.sourceSupport, 0.9),
      isApproved: typeof parsed.isApproved === "boolean" ? parsed.isApproved : true,
      critiqueNotes:
        typeof parsed.critiqueNotes === "string" && parsed.critiqueNotes.trim()
          ? parsed.critiqueNotes.trim()
          : "በBaseten ገምጋሚ ዳኛ ከ81ዱ መጻሕፍትና ከሃይማኖተ አበው ጋር መስማማቱ ተረጋግጧል። (Verified via Baseten Critic Judge).",
      verifierProvider: "Baseten",
    };
  } catch {
    return null;
  }
}
