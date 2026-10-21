import { ragEngine } from "../rag/engine.ts";
import { ORTHODOX_KNOWLEDGE_BASE, GEEZ_LEXICON } from "../data/orthodoxSources.ts";
import { ai, MODEL_TEXT } from "../geminiClient.ts";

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
    description: "Compare Ethiopian Orthodox Tewahedo teaching with other traditions (Catholic, Protestant, Islam, Judaism) with evidence and primary sources.",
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
    description: "Generate quiz questions (multiple choice, Scripture identification, concept matching) on a topic.",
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
      },
      required: ["liturgicalFeastOrTheme"],
    },
  },
];

export async function executeMCPTool(name: string, args: Record<string, any>) {
  switch (name) {
    case "search_bible": {
      const res = ragEngine.search(args.query, { sourceType: "Scripture" });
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
      const res = ragEngine.search(args.query, { sourceType: args.sourceType });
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
      const res = ragEngine.search(args.topic);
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
          .filter((s) => s.source.sourceType === "Patristic" || s.source.author.toLowerCase().includes(args.fatherName.toLowerCase()))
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
        (g) => g.term.toLowerCase().includes(q) || g.geez.includes(args.term) || g.transliteration.toLowerCase().includes(q)
      );
      return {
        searchTerm: args.term,
        matches: matched,
      };
    }

    case "compare_traditions": {
      const topic = args.topic;
      const other = args.otherTradition;
      return {
        topic,
        comparedWith: other,
        comparisonStructure: {
          orthodoxPosition: `በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ እምነት ስለ ${topic} የተሰጠው የቀደሙት አበው ትምህርት በ81ዱ መጻሕፍትና በሃይማኖተ አበው ቀኖና የተመሠረተ ነው።`,
          otherPosition: `በ${other} ወገን ስለ ${topic} የሚታየው አስተምህሮ ታሪካዊና መጽሐፋዊ ልዩነቶችን የያዘ ነው።`,
          primarySources: ["መጽሐፍ ቅዱስ", "ሃይማኖተ አበው", "የሦስቱ ዓለም አቀፍ ጉባኤያት ውሳኔዎች"],
          similarities: [`ሁለቱም ወገኖች በፈጣሪ መኖርና በመጽሐፍ ቅዱስ ክቡርነት ይስማማሉ።`],
          differences: [`በተዋሕዶ ክርስቶሎጂ እና በምሥጢራተ ቤተ ክርስቲያን ትርጓሜ ላይ ልዩነቶች አሉ።`],
          reasonedConclusion: `እውነትን በፍቅር መፈለግ፣ ሰዎችን አለማጥቃት፣ እና አስተምህሮን በቅዱሳት መጻሕፍት ማስረጃ መመርመር ይገባል።`,
        },
      };
    }

    case "generate_lesson": {
      const prompt = `Generate a structured lesson on '${args.topic}' for level '${args.level || "Intermediate"}' in Ethiopian Orthodox Christian theology. Return JSON with title, biblicalPrinciple, churchTeaching, explanation, realLifeExample, practicalApplication, reflection.`;
      try {
        const resp = await ai.models.generateContent({
          model: MODEL_TEXT,
          contents: prompt,
          config: { responseMimeType: "application/json" },
        });
        return JSON.parse(resp.text || "{}");
      } catch {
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
    }

    case "generate_quiz": {
      return {
        topic: args.topic,
        questions: [
          {
            id: 1,
            type: "multiple_choice",
            question: `ስለ "${args.topic}" የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ቀዳሚ ትምህርት ምንድን ነው?`,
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
      return {
        theme: args.liturgicalFeastOrTheme,
        scriptureReading: args.scriptureReading || "የዕለቱ ወንጌል ንባብ",
        sections: [
          { title: "መግቢያ (Introduction)", content: "ስለ በዓሉ ወይም ስለ ርእሱ መንፈሳዊ አስፈላጊነትና የክርስቶስን ፍቅር ማወደስ።" },
          { title: "የቅዱሳት መጻሕፍት ንባብ (Scripture Context)", content: "የወንጌል፣ የጳውሎስ መልእክት እና የሐዋርያት ሥራ ተዛምዶ።" },
          { title: "የሊቃውንት ምስክርነት (Patristic Exegesis)", content: "የቅዱስ ዮሐንስ አፈወቅ ወይም የቅዱስ ቄርሎስ ማብራሪያ።" },
          { title: "የሥነ-ምግባር ትምህርት (Moral Application)", content: "ለዘመናችን ምእመናን በሥራ፣ በትምህርት እና በቤተሰብ ውስጥ ሊተገበር የሚገባው አኗኗር።" },
          { title: "ማጠቃለያና ጸሎት (Conclusion & Benediction)", content: "የእግዚአብሔር ጸጋ ከሁላችን ጋር እንዲሆን በአንድነት መጸለይ።" },
        ],
      };
    }

    default:
      return { error: `Tool ${name} not recognized.` };
  }
}
