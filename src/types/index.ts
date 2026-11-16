export type LearningLevel =
  | "Beginner"
  | "Intermediate"
  | "Advanced"
  | "Theological Student"
  | "Teacher / Preacher";

export type SupportedLanguage =
  | "Amharic"
  | "Tigrinya"
  | "Afaan Oromo"
  | "English"
  | "Ge'ez"
  | "Arabic"
  | "French"
  | "Swahili"
  | "Greek"
  | "Chinese"
  | "Hindi";

export type TeacherState =
  | "IDLE"
  | "LISTENING"
  | "UNDERSTANDING"
  | "SEARCHING SCRIPTURE"
  | "CONSULTING SOURCES"
  | "VERIFYING"
  | "TEACHING";

export interface AgentStep {
  agent: string;
  agentNameAmharic: string;
  agentNameEnglish: string;
  status: "idle" | "running" | "completed" | "skipped";
  taskDescription: string;
  output?: string;
  citations?: string[];
  confidence?: number;
  durationMs?: number;
}

export interface SupervisorPlan {
  selectedAgents: string[];
  routingReason: string;
  steps: AgentStep[];
}

export interface TeachingClaim {
  claim: string;
  source: string;
  citation: string;
  confidence: number;
}

export interface ScriptureRef {
  passage: string;
  text: string;
  context: string;
}

export interface PatristicQuote {
  father: string;
  quote: string;
  work: string;
}

export interface GeEzTermItem {
  term: string;
  geez: string;
  meaning: string;
}

export interface CriticReport {
  factualAccuracy: number;
  theologicalConsistency: number;
  sourceSupport: number;
  isApproved: boolean;
  critiqueNotes: string;
  verifierProvider?: "Baseten" | "Gemini" | "LocalCanon";
}

export interface TeachingResponse {
  answer: string;
  answerAmharic: string;
  selectedLanguage: string;
  supervisorPlan: SupervisorPlan;
  claimsWithCitations: TeachingClaim[];
  scriptureReferences: ScriptureRef[];
  patristicQuotes: PatristicQuote[];
  geezTerms: GeEzTermItem[];
  criticEvaluation: CriticReport;
  recommendedNextTopics: string[];
}

export interface SourceDocument {
  id: string;
  title: string;
  titleAmharic: string;
  author: string;
  authorAmharic: string;
  tradition: string;
  book: string;
  chapter?: string;
  section?: string;
  language: string;
  sourceType: string;
  topic: string[];
  content: string;
  geezText?: string;
  confidenceScore: number;
  citation: string;
}

export interface GeEzLexiconEntry {
  term: string;
  geez: string;
  transliteration: string;
  rootMeaning: string;
  theologicalDefinition: string;
  orthodoxContext: string;
  scriptureOrPatristicCitation: string;
}

export interface EthiopianCalendarToday {
  gregorianDate: string;
  ethiopianYear: number;
  ethiopianMonthIndex: number;
  ethiopianMonthAmharic: string;
  ethiopianMonthEnglish: string;
  ethiopianDay: number;
  weekdayAmharic: string;
  weekdayEnglish: string;
  evangelistAmharic: string;
  evangelistEnglish: string;
  seasonAmharic: string;
  seasonEnglish: string;
  commemorationAmharic: string;
  commemorationEnglish: string;
  dailyPsalmDivision: string;
  dailyPsalmRange: string;
  bahireHasab: {
    ameteAlem: number;
    wember: number;
    abekte: number;
    metqi: number;
  };
}
