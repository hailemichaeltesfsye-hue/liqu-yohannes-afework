export interface User {
  id: string;
  email: string;
  fullName: string;
  preferredLanguage: string;
  learningLevel: "Beginner" | "Intermediate" | "Advanced" | "Theological Student" | "Teacher / Preacher";
  createdAt: string;
}

export interface Profile {
  userId: string;
  avatarUrl?: string;
  bio?: string;
  spiritualInterests: string[];
  memorizedVersesCount: number;
  completedLessonsCount: number;
}

export interface Course {
  id: string;
  title: string;
  titleAmharic: string;
  description: string;
  category: "Theology" | "Scripture" | "Ethics" | "Mysteries" | "Church History" | "Patristics";
  level: string;
  lessonsCount: number;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  titleAmharic: string;
  order: number;
  summary: string;
  biblicalPrinciple: string;
  churchTeaching: string;
  explanation: string;
  realLifeExample: string;
  practicalApplication: string;
  reflection: string;
}

export interface Topic {
  id: string;
  name: string;
  nameAmharic: string;
  category: string;
  description: string;
}

export interface UserProgress {
  id: string;
  userId: string;
  lessonId: string;
  completed: boolean;
  score?: number;
  lastAccessed: string;
}

export interface QuizResult {
  id: string;
  userId: string;
  topic: string;
  score: number;
  totalQuestions: number;
  passed: boolean;
  timestamp: string;
}

export interface DocumentRecord {
  id: string;
  title: string;
  author: string;
  tradition: string;
  language: string;
  sourceType: string;
  createdAt: string;
}

export interface DocumentChunk {
  id: string;
  documentId: string;
  chunkIndex: number;
  content: string;
  metadata: Record<string, any>;
}

export interface CitationRecord {
  id: string;
  claim: string;
  sourceId: string;
  citationText: string;
  confidenceScore: number;
  verified: boolean;
}

export interface ConversationSession {
  id: string;
  userId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
}

export interface MessageRecord {
  id: string;
  conversationId: string;
  sender: "user" | "liqu_yohannes" | "supervisor" | "scholar";
  content: string;
  timestamp: string;
  language?: string;
  audioGenerated?: boolean;
}

export interface VoiceSession {
  id: string;
  userId: string;
  language: string;
  durationSeconds: number;
  startedAt: string;
  endedAt?: string;
  turnCount: number;
}

export interface AgentRunRecord {
  id: string;
  conversationId: string;
  agentRole: string;
  prompt: string;
  response: string;
  status: "success" | "failure" | "running";
  confidence: number;
  durationMs: number;
  timestamp: string;
}

export interface AgentMessageRecord {
  id: string;
  agentRunId: string;
  fromAgent: string;
  toAgent: string;
  messageType: "query" | "retrieval_data" | "critique" | "synthesis";
  content: string;
  timestamp: string;
}

export interface AuditLog {
  id: string;
  action: string;
  userId?: string;
  details: string;
  ipAddress?: string;
  timestamp: string;
}

// In-Memory store mimicking PostgreSQL tables
class InMemoryDatabase {
  public users: Map<string, User> = new Map();
  public profiles: Map<string, Profile> = new Map();
  public courses: Course[] = [];
  public lessons: Lesson[] = [];
  public topics: Topic[] = [];
  public progress: UserProgress[] = [];
  public quizResults: QuizResult[] = [];
  public conversations: ConversationSession[] = [];
  public messages: MessageRecord[] = [];
  public voiceSessions: VoiceSession[] = [];
  public agentRuns: AgentRunRecord[] = [];
  public auditLogs: AuditLog[] = [];

  constructor() {
    this.seedDefaults();
  }

  private seedDefaults() {
    const defaultUser: User = {
      id: "user_default_1",
      email: "student@orthodox.et",
      fullName: "ተማሪ / Christian Disciple",
      preferredLanguage: "Amharic",
      learningLevel: "Intermediate",
      createdAt: new Date().toISOString(),
    };
    this.users.set(defaultUser.id, defaultUser);

    this.profiles.set(defaultUser.id, {
      userId: defaultUser.id,
      spiritualInterests: ["ተዋሕዶ ክርስቶሎጂ", "ሰባቱ ምሥጢራት", "የቅዱስ ዮሐንስ አፈወርቅ ድርሳናት", "ገዳማዊ ሕይወት"],
      memorizedVersesCount: 14,
      completedLessonsCount: 6,
    });

    this.courses = [
      {
        id: "course_1",
        title: "The Seven Mysteries of the Church",
        titleAmharic: "ሰባቱ ምሥጢራተ ቤተ ክርስቲያን",
        description: "Comprehensive study of Baptism, Chrismation, Eucharist, Penance, Matrimony, Priesthood, and Unction.",
        category: "Mysteries",
        level: "All Levels",
        lessonsCount: 7,
      },
      {
        id: "course_2",
        title: "Christ's Love & Eternal Life Journey",
        titleAmharic: "የክርስቶስ ፍቅር እና የዘላለም ሕይወት ጉዞ",
        description: "From Creation and Covenant to Incarnation, Cross, Resurrection, and the Kingdom of God.",
        category: "Theology",
        level: "Intermediate",
        lessonsCount: 12,
      },
      {
        id: "course_3",
        title: "Christian Life & Ethics",
        titleAmharic: "ክርስትናዊ አኗኗርና ሥነ-ምግባር",
        description: "Biblical principles and patristic wisdom applied to modern work, family, forgiveness, and relationships.",
        category: "Ethics",
        level: "Beginner to Advanced",
        lessonsCount: 10,
      },
      {
        id: "course_4",
        title: "Ethiopian Orthodox Patristics & Dogma",
        titleAmharic: "ሃይማኖተ አበውና የሥነ-መለኮት ትምህርት",
        description: "St. John Chrysostom, St. Athanasius, St. Cyril of Alexandria, St. Yared, and the Holy Councils.",
        category: "Patristics",
        level: "Theological Student",
        lessonsCount: 8,
      },
    ];
  }

  public logAudit(action: string, details: string, userId?: string) {
    this.auditLogs.unshift({
      id: "audit_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
      action,
      userId,
      details,
      timestamp: new Date().toISOString(),
    });
    if (this.auditLogs.length > 200) this.auditLogs.pop();
  }
}

export const db = new InMemoryDatabase();
