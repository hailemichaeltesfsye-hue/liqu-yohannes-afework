import dotenv from "dotenv";
dotenv.config();
import "dotenv/config"; 
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { ai, MODEL_TTS } from "./server/geminiClient.ts";
import { masterSupervisor } from "./server/agents/supervisor.ts";
import { ragEngine } from "./server/rag/engine.ts";
import { executeMCPTool, MCP_TOOLS } from "./server/mcp/tools.ts";
import { db } from "./server/db/schema.ts";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: "15mb" }));

// Logging middleware
app.use((req, res, next) => {
  if (req.path.startsWith("/api")) {
    console.log(`[API] ${req.method} ${req.path}`);
  }
  next();
});

// Health endpoint
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    product: "ሊቁ ዮሐንስ አፈወቅ",
    englishName: "LIQU YOHANNES AFEWOK",
    version: "1.0.0",
    sourcesCount: ragEngine.getAllSources().length,
    geezTermsCount: ragEngine.getAllGeezTerms().length,
  });
});

// Real-Time Digital Teacher endpoint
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
app.post("/api/rag/search", (req, res) => {
  try {
    const { query, sourceType, tradition, topic, language } = req.body;
    const result = ragEngine.search(query || "", {
      sourceType,
      tradition,
      topic,
      language,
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

// Gemini Text-to-Speech endpoint (Unary WAV)
app.post("/api/tts/speak", async (req, res) => {
  try {
    const { text, voiceName = "Kore" } = req.body;
    if (!text) return res.status(400).json({ error: "Text is required" });

    // Limit text to avoid hitting API limits on long answers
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
    // Return gracefully so client can fallback to browser SpeechSynthesis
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
  });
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
    console.log(` ሊቁ ዮሐንስ አፈወቅ (LIQU YOHANNES AFEWOK) Server Running`);
    console.log(` Port: ${PORT}`);
    console.log(` Mode: ${isProd ? "production" : "development"}`);
    console.log(`====================================================`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
