import { Type } from "@google/genai";
import { ragEngine } from "../rag/engine.ts";
import { GEEZ_LEXICON } from "../data/orthodoxSources.ts";
import { ai, isGeminiConfigured, MODEL_TEXT } from "../geminiClient.ts";
import { generateWithBaseten, isBasetenConfigured } from "../basetenClient.ts";

export interface MCPToolDefinition {
  name: string;
  description: string;
  parameters: {
    type: string;
    properties: Record<string, { type: string; description: string; enum?: string[] }>;
    required: string[];
  };
}

export const MCP_TOOLS: MCPToolDefinition[] = [
  {
    name: "search_bible",
    description: "Search holy scripture across the 81-book Ethiopian Orthodox canon, OT, and NT.",
    parameters: {
      type: "object",
      properties: {
        query: { type: "string", description: "Search query, verse, topic, or book name" },
        testament: { type: "string", description: "Old or New Testament", enum: ["OT", "NT", "All"] },
      },
      required: ["query"],
    },
  },
  {
    name: "search_orthodox_sources",
    description: "Search primary Ethiopian Orthodox Tewahedo theological sources, Fetha Negest, Haymanote Abaw, etc.",
    parameters: {
      type: "object",
      properties: {
        query: { type: "string", description: "Theological inquiry or title" },
        sourceType: {
          type: "string",
          description: "Category of source",
          enum: ["Liturgical", "Dogmatic", "Patristic", "Monastic", "Canons"],
        },
      },
      required: ["query"],
    },
  },
  {
    name: "retrieve_source",
    description: "Retrieve complete source document and metadata by source ID.",
    parameters: {
      type: "object",
      properties: {
        id: { type: "string", description: "Source identifier" },
      },
      required: ["id"],
    },
  },
  {
    name: "search_theological_topic",
    description: "Search in-depth doctrinal synthesis on topics like Trinity, Incarnation, Salvation, Grace.",
    parameters: {
      type: "object",
      properties: {
        topic: { type: "string", description: "Name of the theological topic" },
      },
      required: ["topic"],
    },
  },
  {
    name: "search_church_history",
    description: "Search Ethiopian Orthodox and universal Church historical events, councils, and eras.",
    parameters: {
      type: "object",
      properties: {
        eraOrEvent: { type: "string", description: "Historical era, council, or saintly figure" },
      },
      required: ["eraOrEvent"],
    },
  },
  {
    name: "search_church_fathers",
    description: "Search teachings, homilies, and writings of the Church Fathers (St. John Chrysostom, Cyril, Athanasius, Yared, Basil).",
    parameters: {
      type: "object",
      properties: {
        fatherName: { type: "string", description: "Name of the Church Father" },
        theme: { type: "string", description: "Theological or ethical theme" },
      },
      required: ["fatherName"],
    },
  },
  {
    name: "search_geez_term",
    description: "Retrieve authentic Ge'ez theological lexicon definitions, scriptural roots, and transliterations.",
    parameters: {
      type: "object",
      properties: {
        term: { type: "string", description: "Ge'ez or transliterated term (e.g. Tewahedo, Akal, Bahrey)" },
      },
      required: ["term"],
    },
  },
  {
    name: "compare_traditions",
    description: "Compare Ethiopian Orthodox Tewahedo teaching with other traditions with evidence and primary sources.",
    parameters: {
      type: "object",
      properties: {
        topic: { type: "string", description: "Subject of comparison" },
        otherTradition: {
          type: "string",
          description: "Tradition to compare with",
          enum: ["Catholic", "Protestant", "Islam", "Judaism", "Eastern Orthodox"],
        },
      },
      required: ["topic", "otherTradition"],
    },
  },
  {
    name: "generate_lesson",
    description: "Generate structured interactive Christian lesson with Scripture, Church teaching, practical application, and reflection.",
    parameters: {
      type: "object",
      properties: {
        topic: { type: "string", description: "Topic to teach" },
        level: {
          type: "string",
          description: "Learning level",
          enum: ["Beginner", "Intermediate", "Advanced", "Theological Student", "Teacher / Preacher"],
        },
      },
      required: ["topic"],
    },
  },
  {
    name: "generate_quiz",
    description: "Generate quiz questions (multiple choice, Scripture identification) on a topic.",
    parameters: {
      type: "object",
      properties: {
        topic: { type: "string", description: "Quiz topic" },
        questionCount: { type: "number", description: "Number of questions to generate" },
      },
      required: ["topic"],
    },
  },
  {
    name: "generate_sermon_outline",
    description: "Generate a homiletic sermon outline for Ethiopian Orthodox preachers and Sunday school teachers.",
    parameters: {
      type: "object",
      properties: {
        liturgicalFeastOrTheme: { type: "string", description: "Feast day or sermon subject" },
        scriptureReading: { type: "string", description: "Gospel or Epistle reading" },
        audience: { type: "string", description: "Target audience (Adults, Youth, Children, Seminary)" },
      },
      required: ["liturgicalFeastOrTheme"],
    },
  },
];

async function generateStructuredJson<T>(
  systemPrompt: string,
  userPrompt: string,
  schema: Record<string, unknown>
): Promise<T | null> {
  if (isGeminiConfigured()) {
    try {
      const resp = await ai.models.generateContent({
        model: MODEL_TEXT,
        contents: userPrompt,
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          responseSchema: schema as any,
        },
      });
      if (resp.text) {
        return JSON.parse(resp.text.trim()) as T;
      }
    } catch (err) {
      console.warn("[MCP] Gemini JSON generation fallback:", err);
    }
  }

  if (isBasetenConfigured()) {
    const raw = await generateWithBaseten({
      systemPrompt,
      userPrompt,
      jsonMode: true,
      maxTokens: 1600,
    });
    if (raw) {
      try {
        const cleaned = raw.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
        return JSON.parse(cleaned) as T;
      } catch {
        return null;
      }
    }
  }

  return null;
}

export async function executeMCPTool(name: string, args: Record<string, any>) {
  switch (name) {
    case "search_bible": {
      const res = await ragEngine.searchHybrid(args.query, { sourceType: "Scripture" });
      return {
        query: args.query,
        count: res.matchedSources.length,
        results: res.matchedSources.map((m) => ({
          book: m.source.book,
          chapter: m.source.chapter,
          verse: m.source.section,
          text: m.source.content,
          citation: m.source.citation,
        })),
      };
    }

    case "search_orthodox_sources": {
      const res = await ragEngine.searchHybrid(args.query, { sourceType: args.sourceType });
      return {
        query: args.query,
        results: res.matchedSources.map((m) => ({
          title: m.source.title,
          author: m.source.author,
          citation: m.source.citation,
          content: m.matchedPassage,
          confidence: m.relevanceScore,
        })),
      };
    }

    case "retrieve_source": {
      const doc = ragEngine.getDocumentById(args.id);
      if (!doc) return { error: `Document with ID '${args.id}' not found.` };
      return { document: doc };
    }

    case "search_theological_topic": {
      const res = await ragEngine.searchHybrid(args.topic);
      return {
        topic: args.topic,
        sourcesFound: res.matchedSources.length,
        confidence: res.confidence,
        keySources: res.matchedSources.map((s) => s.source.title),
        geezTerms: res.geezTerms,
      };
    }

    case "search_church_history": {
      const res = ragEngine.search(args.eraOrEvent, { sourceType: "Historical" });
      return {
        query: args.eraOrEvent,
        historicalNotes: res.matchedSources.map((s) => ({
          event: s.source.title,
          details: s.source.content,
          citation: s.source.citation,
        })),
      };
    }

    case "search_church_fathers": {
      const res = ragEngine.search(args.fatherName);
      return {
        father: args.fatherName,
        writings: res.matchedSources
          .filter(
            (s) =>
              s.source.sourceType === "Patristic" ||
              s.source.author.toLowerCase().includes((args.fatherName || "").toLowerCase())
          )
          .map((s) => ({
            work: s.source.book,
            quote: s.source.content,
            citation: s.source.citation,
          })),
      };
    }

    case "search_geez_term": {
      const q = (args.term || "").toLowerCase();
      const matched = GEEZ_LEXICON.filter(
        (g) =>
          g.term.toLowerCase().includes(q) ||
          g.geez.includes(args.term) ||
          g.transliteration.toLowerCase().includes(q)
      );
      return {
        searchTerm: args.term,
        matches: matched,
      };
    }

    case "compare_traditions": {
      const topic = args.topic || "Tewahedo Christology";
      const other = args.otherTradition || "Eastern Orthodox";
      const aiComparison = await generateStructuredJson<{
        orthodoxPosition: string;
        otherPosition: string;
        primarySources: string[];
        similarities: string[];
        differences: string[];
        reasonedConclusion: string;
      }>(
        "You are an Ethiopian Orthodox Tewahedo scholar providing respectful, accurate, primary-source comparative theology in Amharic and English.",
        `Compare Ethiopian Orthodox Tewahedo teaching on "${topic}" with "${other}". Return JSON with orthodoxPosition, otherPosition, primarySources (array), similarities (array), differences (array), reasonedConclusion.`,
        {
          type: Type.OBJECT,
          properties: {
            orthodoxPosition: { type: Type.STRING },
            otherPosition: { type: Type.STRING },
            primarySources: { type: Type.ARRAY, items: { type: Type.STRING } },
            similarities: { type: Type.ARRAY, items: { type: Type.STRING } },
            differences: { type: Type.ARRAY, items: { type: Type.STRING } },
            reasonedConclusion: { type: Type.STRING },
          },
        }
      );

      if (aiComparison) {
        return {
          topic,
          comparedWith: other,
          comparisonStructure: aiComparison,
        };
      }

      return {
        topic,
        comparedWith: other,
        comparisonStructure: {
          orthodoxPosition: `በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ እምነት ስለ ${topic} የተሰጠው የቀደሙት አበው ትምህርት በ81ዱ መጻሕፍትና በሃይማኖተ አበው ቀኖና የተመሠረተ ነው።`,
          otherPosition: `በ${other} ወገን ስለ ${topic} የሚታየው አስተምህሮ ታሪካዊና መጽሐፋዊ ልዩነቶችን የያዘ ነው።`,
          primarySources: ["መጽሐፍ ቅዱስ (81 Books)", "ሃይማኖተ አበው", "የሦስቱ ዓለም አቀፍ ጉባኤያት ውሳኔዎች"],
          similarities: [`ሁለቱም ወገኖች በፈጣሪ መኖርና በቅዱሳት መጻሕፍት ክቡርነት ይስማማሉ።`],
          differences: [`በተዋሕዶ ክርስቶሎጂ እና በምሥጢራተ ቤተ ክርስቲያን ትርጓሜ ላይ ልዩነቶች አሉ።`],
          reasonedConclusion: `እውነትን በፍቅር መፈለግ፣ ሰዎችን አለማጥቃት፣ እና አስተምህሮን በቅዱሳት መጻሕፍት ማስረጃ መመርመር ይገባል።`,
        },
      };
    }

    case "generate_lesson": {
      const lesson = await generateStructuredJson<Record<string, string>>(
        "You are ሊቁ ዮሐንስ አፈወርቅ (Liqu Yohannes Afework), generating structured Ethiopian Orthodox Tewahedo lessons in Amharic + English.",
        `Generate a structured lesson on '${args.topic}' for level '${args.level || "Intermediate"}'. Return JSON with title, biblicalPrinciple, churchTeaching, explanation, realLifeExample, practicalApplication, reflection.`,
        {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            biblicalPrinciple: { type: Type.STRING },
            churchTeaching: { type: Type.STRING },
            explanation: { type: Type.STRING },
            realLifeExample: { type: Type.STRING },
            practicalApplication: { type: Type.STRING },
            reflection: { type: Type.STRING },
          },
        }
      );

      if (lesson) return lesson;

      return {
        title: args.topic,
        biblicalPrinciple: "የእግዚአብሔር ቃል ለእግራችን መብራት ለመንገዳችን ብርሃን ነው። (መዝ 119:105)",
        churchTeaching: "የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የቀደሙትን ሐዋርያዊ አበው ትምህርት ጠብቃ ታስተምራለች።",
        explanation: `ስለ ${args.topic} ጥልቅ ግንዛቤ ማግኘት መንፈሳዊ ዕድገትን ያጎናጽፋል።`,
        realLifeExample: "በዕለታዊ ሕይወት ውስጥ በፍቅርና በቅንነት መመላለስ።",
        practicalApplication: "ጸሎት፣ ጾም፣ ምጽዋት እና የበደሉንን ይቅር ማለት።",
        reflection: "ዛሬ እኔ ይህንን ትምህርት በሕይወቴ እንዴት ልፈጽመው እችላለሁ?",
      };
    }

    case "generate_quiz": {
      const topic = args.topic || "የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ እምነት";
      const count = Math.min(8, Math.max(2, Number(args.questionCount) || 5));
      const rag = await ragEngine.searchHybrid(topic);
      const sourceContext = rag.matchedSources
        .map((m) => `${m.source.title} (${m.source.citation}): ${m.source.content}`)
        .join("\n");

      const aiQuiz = await generateStructuredJson<{
        questions: Array<{
          id: number;
          type: string;
          question: string;
          options: string[];
          correctIndex: number;
          explanation: string;
        }>;
      }>(
        "You are an Ethiopian Orthodox Tewahedo seminary examiner creating accurate Amharic + English theological quiz questions grounded in the 81-book canon and Patristic fathers.",
        `Create ${count} multiple-choice questions on "${topic}". Ground in these sources when relevant:\n${sourceContext || "General Ethiopian Orthodox Tewahedo doctrine."}\nReturn JSON { "questions": [ { "id": 1, "type": "multiple_choice", "question": "...", "options": ["...","...","...","..."], "correctIndex": 0, "explanation": "..." } ] }.`,
        {
          type: Type.OBJECT,
          properties: {
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.INTEGER },
                  type: { type: Type.STRING },
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  correctIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING },
                },
              },
            },
          },
        }
      );

      if (aiQuiz?.questions && aiQuiz.questions.length > 0) {
        return { topic, questions: aiQuiz.questions };
      }

      return {
        topic,
        questions: [
          {
            id: 1,
            type: "multiple_choice",
            question: `ስለ "${topic}" የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ቀዳሚ ትምህርት ምንድን ነው?`,
            options: [
              "በቅዱሳት መጻሕፍትና በሐዋርያዊ ትውፊት የተመሠረተ እውነት ነው",
              "ሰው ሠራሽ ፍልስፍና ነው",
              "ከመጽሐፍ ቅዱስ ጋር የማይገናኝ ልማድ ነው",
              "ምንም ማስረጃ የለውም",
            ],
            correctIndex: 0,
            explanation: "የኦርቶዶክስ ተዋሕዶ እምነት በቅዱሳት መጻሕፍትና በሊቃውንት ትምህርት የጸናች ናት።",
          },
          {
            id: 2,
            type: "true_false",
            question: "ሰባቱ ምሥጢራተ ቤተ ክርስቲያን የማይታየውን መለኮታዊ ጸጋ በሚታይ ማቴሪያል የምንቀበልባቸው ናቸው።",
            options: ["እውነት (True)", "ሐሰት (False)"],
            correctIndex: 0,
            explanation: "ምሥጢራት መለኮታዊ ጸጋን በካህኑ ጸሎት አማካኝነት ያሰጣሉ።",
          },
        ],
      };
    }

    case "generate_sermon_outline": {
      const theme = args.liturgicalFeastOrTheme || "የመስቀሉ ፍቅርና ይቅርታ";
      const reading = args.scriptureReading || "የዕለቱ ወንጌል ንባብ";
      const audience = args.audience || "General Congregation & Sunday School";

      const rag = await ragEngine.searchHybrid(`${theme} ${reading}`);
      const sourceContext = rag.matchedSources
        .map((m) => `${m.source.author} - ${m.source.citation}: ${m.source.content}`)
        .join("\n");

      const aiOutline = await generateStructuredJson<{
        theme: string;
        scriptureReading: string;
        audience: string;
        sections: Array<{ title: string; content: string }>;
      }>(
        "You are an Ethiopian Orthodox Tewahedo homiletics master preparing canonical sermon outlines in Amharic with English section labels, citing verified Scripture and Church Fathers (such as St. John Chrysostom / ቅዱስ ዮሐንስ አፈወርቅ, St. Cyril, St. Athanasius).",
        `Create a rich 5-part canonical sermon outline for theme: "${theme}", Scripture reading: "${reading}", Audience: "${audience}".\nVerified references:\n${sourceContext}\nReturn JSON { "theme", "scriptureReading", "audience", "sections": [{ "title", "content" }] }.`,
        {
          type: Type.OBJECT,
          properties: {
            theme: { type: Type.STRING },
            scriptureReading: { type: Type.STRING },
            audience: { type: Type.STRING },
            sections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  content: { type: Type.STRING },
                },
              },
            },
          },
        }
      );

      if (aiOutline?.sections && aiOutline.sections.length > 0) {
        return aiOutline;
      }

      return {
        theme,
        scriptureReading: reading,
        audience,
        sections: [
          { title: "፩. መግቢያ (Introduction)", content: `ስለ ${theme} መንፈሳዊ አስፈላጊነትና የክርስቶስን ፍቅር ማወደስ።` },
          { title: "፪. የቅዱሳት መጻሕፍት ንባብ (Scripture Context)", content: `የዕለቱ ንባባት (${reading}) እና የሐዋርያት ሥራ ተዛምዶ።` },
          { title: "፫. የሊቃውንት ምስክርነት (Patristic Exegesis)", content: "የቅዱስ ዮሐንስ አፈወርቅ ወይም የቅዱስ ቄርሎስ ማብራሪያ።" },
          { title: "፬. የሥነ-ምግባር ትምህርት (Moral Application)", content: `ለ${audience} በሥራ፣ በትምህርት እና በቤተሰብ ውስጥ ሊተገበር የሚገባው ክርስቲያናዊ አኗኗር።` },
          { title: "፭. ማጠቃለያና ጸሎት (Conclusion & Benediction)", content: "የእግዚአብሔር ጸጋ ከሁላችን ጋር እንዲሆን በአንድነት መጸለይ።" },
        ],
      };
    }

    default:
      return { error: `Tool ${name} not recognized.` };
  }
}
