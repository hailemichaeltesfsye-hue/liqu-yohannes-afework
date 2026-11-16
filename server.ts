import dotenv from "dotenv";
dotenv.config();

import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { ai, isGeminiConfigured, MODEL_TRANSCRIBE, MODEL_TTS } from "./server/geminiClient.ts";
import { isBasetenConfigured } from "./server/basetenClient.ts";
import { isModalConfigured, transcribeAudioOnModal } from "./server/modalClient.ts";
import { masterSupervisor } from "./server/agents/supervisor.ts";
import { ragEngine } from "./server/rag/engine.ts";
import { executeMCPTool, MCP_TOOLS } from "./server/mcp/tools.ts";
import { db } from "./server/db/schema.ts";
import { getEthiopianLiturgicalToday } from "./server/utils/bahireHasab.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: "15mb" }));

// Logging middleware
app.use((req, _res, next) => {
  if (req.path.startsWith("/api")) {
    console.log(`[API] ${req.method} ${req.path}`);
  }
  next();
});

// Health endpoint
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    product: "ሊቁ ዮሐንስ አፈወርቅ",
    englishName: "LIQU YOHANNES AFEWORK",
    version: "2.0.0",
    sourcesCount: ragEngine.getAllSources().length,
    geezTermsCount: ragEngine.getAllGeezTerms().length,
    providers: {
      gemini: isGeminiConfigured(),
      baseten: isBasetenConfigured(),
      modal: isModalConfigured(),
    },
  });
});

// Ethiopian Liturgical Calendar & Bahire Hasab endpoint
app.get("/api/calendar/today", (_req, res) => {
  res.json(getEthiopianLiturgicalToday(new Date()));
});

// Real-Time Digital Teacher endpoint (Unary)
app.post("/api/teacher/teach", async (req, res) => {
  try {
    const { query, language, learningLevel } = req.body;
    if (!query || typeof query !== "string") {
      return res.status(400).json({ error: "Query is required" });
    }

    db.logAudit("TEACHER_QUERY", `Query: ${query.substring(0, 100)}...`);

    const result = await masterSupervisor.teach(query, {
      language,
      learningLevel,
    });

    res.json(result);
  } catch (error: any) {
    console.error("Error in /api/teacher/teach:", error);
    res.status(500).json({
      error: "Error processing teaching request",
      details: error?.message || String(error),
    });
  }
});

// Real-Time Digital Teacher SSE Streaming endpoint
app.post("/api/teacher/teach-stream", async (req, res) => {
  const { query, language, learningLevel } = req.body || {};
  if (!query || typeof query !== "string") {
    return res.status(400).json({ error: "Query is required" });
  }

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders?.();

  const emit = (event: string, payload: unknown) => {
    if (!res.writableEnded) {
      res.write(`event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`);
    }
  };

  try {
    db.logAudit("TEACHER_STREAM_QUERY", `Query: ${query.substring(0, 100)}...`);
    await masterSupervisor.teachStream(query, { language, learningLevel }, emit);
  } catch (error: any) {
    console.error("Error in /api/teacher/teach-stream:", error);
    emit("error", { message: error?.message || "Streaming error" });
  } finally {
    if (!res.writableEnded) {
      res.end();
    }
  }
});

// Master Supervisor routing plan
app.post("/api/supervisor/plan", (req, res) => {
  try {
    const { query } = req.body;
    if (!query) return res.status(400).json({ error: "Query is required" });
    const plan = masterSupervisor.planRouting(query);
    res.json(plan);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// RAG Search endpoint
app.post("/api/rag/search", async (req, res) => {
  try {
    const { query, sourceType, tradition } = req.body;
    const result = await ragEngine.searchHybrid(query || "", {
      sourceType,
      tradition,
    });
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get all verified sources
app.get("/api/sources", (_req, res) => {
  res.json({
    sources: ragEngine.getAllSources(),
  });
});

// Get Ge'ez theological lexicon
app.get("/api/geez/lexicon", (_req, res) => {
  res.json({
    terms: ragEngine.getAllGeezTerms(),
  });
});

// MCP Tools execution endpoint
app.post("/api/mcp/execute", async (req, res) => {
  try {
    const { toolName, args } = req.body;
    if (!toolName) return res.status(400).json({ error: "Tool name required" });

    db.logAudit("MCP_TOOL_EXECUTION", `Executed tool: ${toolName}`);
    const result = await executeMCPTool(toolName, args || {});
    res.json(result);
  } catch (error: any) {
    console.error("MCP tool error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Get MCP tool declarations
app.get("/api/mcp/tools", (_req, res) => {
  res.json({
    tools: MCP_TOOLS,
  });
});

// Server Audio Transcription endpoint (Modal Whisper Large-v3 -> Gemini Transcribe fallback)
app.post("/api/audio/transcribe", async (req, res) => {
  try {
    const { audioBase64, mimeType = "audio/webm", language = "Amharic" } = req.body || {};
    if (!audioBase64 || typeof audioBase64 !== "string") {
      return res.status(400).json({ error: "audioBase64 is required" });
    }

    const modalResult = await transcribeAudioOnModal(audioBase64, mimeType, language);
    if (modalResult) {
      return res.json(modalResult);
    }

    if (isGeminiConfigured()) {
      const resp = await ai.models.generateContent({
        model: MODEL_TRANSCRIBE,
        contents: [
          {
            role: "user",
            parts: [
              {
                inlineData: {
                  mimeType,
                  data: audioBase64,
                },
              },
              {
                text: `Transcribe this spoken Christian theological question accurately in ${language}. Return only the transcribed text.`,
              },
            ],
          },
        ],
      });
      return res.json({
        text: (resp.text || "").trim(),
        provider: "Gemini",
      });
    }

    return res.status(503).json({ error: "No server transcription provider configured" });
  } catch (error: any) {
    console.error("Audio transcription error:", error);
    res.status(500).json({ error: error?.message || "Transcription failed" });
  }
});

// Gemini Text-to-Speech endpoint (Unary WAV)
app.post("/api/tts/speak", async (req, res) => {
  try {
    const { text, voiceName = "Kore" } = req.body;
    if (!text) return res.status(400).json({ error: "Text is required" });

    const cleanText = text.substring(0, 500).replace(/[#*`_]/g, "");

    const ttsResponse = await ai.models.generateContent({
      model: MODEL_TTS,
      contents: [
        {
          role: "user",
          parts: [
            {
              text: cleanText,
              speechMetadata: {
                style: "Reverent, calm, warm Christian teacher, articulate and peaceful",
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voiceName },
          },
        },
      },
    });

    const base64Audio = ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      return res.status(500).json({ error: "Failed to generate audio output" });
    }

    res.json({
      audioBase64: base64Audio,
      mimeType: "audio/wav",
    });
  } catch (error: any) {
    console.error("TTS generation error:", error);
    res.status(200).json({
      fallbackToBrowser: true,
      message: "Server TTS unavailable, use browser voice synthesis",
    });
  }
});

// Courses & Progress endpoints
app.get("/api/courses", (_req, res) => {
  res.json({
    courses: db.courses,
    profile: db.profiles.get("user_default_1"),
    progress: db.progress,
  });
});

app.post("/api/progress/complete", (req, res) => {
  const { lessonId, score } = req.body || {};
  if (!lessonId) return res.status(400).json({ error: "lessonId is required" });

  const existing = db.progress.find((p) => p.lessonId === lessonId && p.userId === "user_default_1");
  if (existing) {
    existing.completed = true;
    existing.score = score ?? existing.score;
    existing.lastAccessed = new Date().toISOString();
  } else {
    db.progress.push({
      id: "prog_" + Date.now(),
      userId: "user_default_1",
      lessonId,
      completed: true,
      score,
      lastAccessed: new Date().toISOString(),
    });
    const profile = db.profiles.get("user_default_1");
    if (profile) {
      profile.completedLessonsCount += 1;
    }
  }
  db.logAudit("LESSON_COMPLETED", `Completed ${lessonId}`);
  res.json({ ok: true, profile: db.profiles.get("user_default_1"), progress: db.progress });
});

// Admin & Audit
app.get("/api/admin/audit", (_req, res) => {
  res.json({
    logs: db.auditLogs,
    activeAgents: [
      "Master Supervisor",
      "Old Testament Scholar",
      "New Testament Scholar",
      "Monastic & Spiritual Scholar",
      "Patristic & Dogmatic Scholar",
      "Critic & Verification Judge",
    ],
    documentsIndexed: ragEngine.getAllSources().length,
  });
});

// Setup Vite or static files
async function startServer() {
  const isProd = process.env.NODE_ENV === "production";

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, "dist")));
    app.get("*", (_req, res) => {
      res.sendFile(path.resolve(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`====================================================`);
    console.log(` ሊቁ ዮሐንስ አፈወርቅ (LIQU YOHANNES AFEWORK) Server Running`);
    console.log(` Port: ${PORT}`);
    console.log(` Mode: ${isProd ? "production" : "development"}`);
    console.log(`====================================================`);
  });
}

if (!process.env.VERCEL) {
  startServer().catch((err) => {
    console.error("Failed to start server:", err);
  });
}

export default app;
