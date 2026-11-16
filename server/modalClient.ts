import dotenv from "dotenv";

dotenv.config();

const MODAL_ENDPOINT_URL = (process.env.MODAL_ENDPOINT_URL || "").replace(/\/+$/, "");

export function isModalConfigured(): boolean {
  return Boolean(MODAL_ENDPOINT_URL && MODAL_ENDPOINT_URL.startsWith("http"));
}

export interface ModalSemanticMatch {
  id: string;
  score: number;
}

export async function semanticSearchOnModal(
  query: string,
  documents: Array<{ id: string; text: string }>,
  topK = 5
): Promise<ModalSemanticMatch[] | null> {
  if (!isModalConfigured()) return null;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (process.env.MODAL_AUTH_TOKEN) {
      headers["Authorization"] = `Bearer ${process.env.MODAL_AUTH_TOKEN}`;
    }

    const res = await fetch(`${MODAL_ENDPOINT_URL}/semantic_search`, {
      method: "POST",
      headers,
      body: JSON.stringify({ query, documents, top_k: topK }),
      signal: controller.signal,
    });

    if (!res.ok) return null;
    const data = (await res.json()) as { matches?: ModalSemanticMatch[] };
    return Array.isArray(data.matches) ? data.matches : null;
  } catch (err) {
    console.warn("[Modal] Semantic search failed:", err instanceof Error ? err.message : String(err));
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function transcribeAudioOnModal(
  audioBase64: string,
  mimeType: string,
  language?: string
): Promise<{ text: string; provider: "Modal" } | null> {
  if (!isModalConfigured()) return null;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);

  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (process.env.MODAL_AUTH_TOKEN) {
      headers["Authorization"] = `Bearer ${process.env.MODAL_AUTH_TOKEN}`;
    }

    const res = await fetch(`${MODAL_ENDPOINT_URL}/transcribe`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        audio_base64: audioBase64,
        mime_type: mimeType,
        language: language || "am",
      }),
      signal: controller.signal,
    });

    if (!res.ok) return null;
    const data = (await res.json()) as { text?: string };
    if (data.text && data.text.trim()) {
      return { text: data.text.trim(), provider: "Modal" };
    }
    return null;
  } catch (err) {
    console.warn("[Modal] Audio transcription failed:", err instanceof Error ? err.message : String(err));
    return null;
  } finally {
    clearTimeout(timeout);
  }
}
