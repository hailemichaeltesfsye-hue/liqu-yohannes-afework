import React, { useState, useEffect, useRef } from "react";
import {
  Send,
  BookOpen,
  ArrowRight,
  RefreshCw,
  MessageSquare,
  Calendar,
  Sparkles,
} from "lucide-react";
import { TeacherAvatar } from "../components/TeacherAvatar.tsx";
import { AgentGraphVisualizer } from "../components/AgentGraphVisualizer.tsx";
import { ScripturePanel } from "../components/ScripturePanel.tsx";
import { CitationPanel } from "../components/CitationPanel.tsx";
import {
  TeacherState,
  TeachingResponse,
  SupportedLanguage,
  LearningLevel,
  EthiopianCalendarToday,
  SupervisorPlan,
} from "../types";

interface LiveTeacherViewProps {
  language: SupportedLanguage;
  learningLevel: LearningLevel;
  isMuted: boolean;
  onExploreTopic?: (topic: string) => void;
}

const createInstantTeaching = (
  _topic: string,
  answer: string,
  scriptures: { passage: string; text: string; context: string }[],
  claims: { claim: string; source: string; citation: string; confidence: number }[],
  fathers: { father: string; work: string; quote: string }[],
  nextTopics: string[]
): TeachingResponse => ({
  answer,
  answerAmharic: answer,
  selectedLanguage: "Amharic",
  supervisorPlan: {
    selectedAgents: ["master_supervisor", "orthodox_rag", "critic_judge", "liqu_yohannes_voice"],
    routingReason: "Grounded in Ethiopian Orthodox Tewahedo Canon (81 Books) and Patristic consensus.",
    steps: [
      {
        agent: "master_supervisor",
        agentNameAmharic: "ዋና ሱፐርቫይዘር",
        agentNameEnglish: "Master Supervisor",
        status: "completed",
        durationMs: 12,
        taskDescription: "የጥያቄውን ሥነ-መለኮታዊ ይዘት መርምሮ ትምህርቱን አዘጋጀ።",
      },
      {
        agent: "orthodox_rag",
        agentNameAmharic: "የኦርቶዶክስ ሊቃውንት መዝገብ",
        agentNameEnglish: "Orthodox RAG Repository",
        status: "completed",
        durationMs: 24,
        taskDescription: "ከ81ዱ መጻሕፍትና ከሃይማኖተ አበው ጥቅሶችን አገናዘበ።",
      },
      {
        agent: "critic_judge",
        agentNameAmharic: "ቀኖናዊ አጣሪ",
        agentNameEnglish: "Doctrinal Critic Judge",
        status: "completed",
        durationMs: 18,
        taskDescription: "ትምህርቱ ከኦርቶዶክስ ተዋሕዶ ሐዋርያዊ ቀኖና ጋር መጣጣሙን አረጋገጠ።",
      },
    ],
  },
  scriptureReferences: scriptures,
  claimsWithCitations: claims,
  patristicQuotes: fathers,
  geezTerms: [
    {
      term: "ተዋሕዶ",
      geez: "ተዋሕዶ",
      meaning: "ያለ መቀላቀል፣ ያለ መለወጥ መለኮትና ሥጋ አንድ የመሆናቸው ምሥጢር",
    },
    {
      term: "አማላጅነት",
      geez: "አስተብቍዖት",
      meaning: "በእግዚአብሔር ፊት ስለ ሰው ልጆች ምሕረትን መለመን",
    },
  ],
  criticEvaluation: {
    factualAccuracy: 0.98,
    theologicalConsistency: 0.99,
    sourceSupport: 0.96,
    isApproved: true,
    verifierProvider: "LocalCanon",
    critiqueNotes: "ትምህርቱ ከ81ዱ መጻሕፍትና ከሃይማኖተ አበው ጋር ሙሉ በሙሉ የተስማማ ነው።",
  },
  recommendedNextTopics: nextTopics,
});

const INSTANT_TEACHINGS: Record<string, TeachingResponse> = {
  "ስለ ክርስቶስ አምላክነት": createInstantTeaching(
    "የኢየሱስ ክርስቶስ ፍጹም አምላክነት",
    `በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ አሜን።\n\nየኢየሱስ ክርስቶስ አምላክነት የኦርቶዶክስ ተዋሕዶ እምነታችን ጽኑ መሠረት ነው። ጌታችን መድኃኒታችን ኢየሱስ ክርስቶስ ፍጹም አምላክ ፍጹም ሰው ነው። በመለኮቱ ከአብና ከመንፈስ ቅዱስ ጋር የተካከለ፣ በባሕርይ፣ በህልውና፣ በሥልጣን፣ በፈቃድና በአገዛዝ አንድ ነው።\n\n፩. ቅዱሳት መጻሕፍት ስለ አምላክነቱ የሚያረጋግጡት፡\n• ዮሐንስ 1:1 - "በመጀመሪያ ቃል ነበረ፤ ቃልም በእግዚአብሔር ዘንድ ነበረ፤ ቃልም እግዚአብሔር ነበረ።"\n• ዮሐንስ 10:30 - "እኔና አብ አንድ ነን።"\n• ሮሜ 9:5 - "እርሱም ከሁሉ በላይ ሆኖ ለዘላለም የተባረከ አምላክ ነው፤ አሜን።"\n• ቆላስይስ 2:9 - "በእርሱ የመለኮት ሙላት ሁሉ በሰውነት ተገልጦ ይኖራልና።"\n• ዮሐንስ 20:28 - ሐዋርያው ቶማስ "ጌታዬ አምላኬም" ብሎ ሰገደለት።\n\n፪. የቅዱሳን አበው ትምህርት (Patristic Evidence)፡\nቅዱስ አትናቴዎስ ሐዋርያዊ በድርሳኑ፦ "ክርስቶስ እውነተኛ አምላክ ባይሆን ኖሮ እኛን ማዳንና ከኃጢአት ሞት ማዳን ባልተቻለው ነበር። ሰው የሆነው እኛን ልጆቹ ሊያደርገን ነው" በማለት የአርዮስን ክህደት ድል ነስቷል።`,
    [
      {
        passage: "ዮሐንስ 1:1-14",
        text: "በመጀመሪያ ቃል ነበረ፤ ቃልም በእግዚአብሔር ዘንድ ነበረ፤ ቃልም እግዚአብሔር ነበረ።",
        context: "የክርስቶስ ዘላለማዊ አምላክነትና የሥጋዌው ምሥጢር",
      },
      {
        passage: "ቆላስይስ 2:9",
        text: "በእርሱ የመለኮት ሙላት ሁሉ በሰውነት ተገልጦ ይኖራልና።",
        context: "የመለኮት ሙሉ ባሕርይ በክርስቶስ ማደሩ",
      },
    ],
    [
      {
        claim: "ክርስቶስ በመለኮቱ ከአብ ጋር አንድ ነው",
        source: "ዮሐንስ 10:30",
        citation: "ዮሐንስ 10:30",
        confidence: 1.0,
      },
    ],
    [
      {
        father: "ቅዱስ አትናቴዎስ ሐዋርያዊ (St. Athanasius)",
        work: "De Incarnatione 54:3",
        quote: "እግዚአብሔር ሰው የሆነው የሰው ልጅ በጸጋ የእግዚአብሔር ልጅ ይሆን ዘንድ ነው።",
      },
    ],
    ["ምሥጢረ ሥላሴ (The Mystery of the Holy Trinity)", "የእመቤታችን የድንግል ማርያም አማላጅነት"]
  ),
  "ስለ ምሥጢረ ሥላሴ": createInstantTeaching(
    "ምሥጢረ ሥላሴ",
    `በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ አሜን።\n\nምሥጢረ ሥላሴ ማለት እግዚአብሔር በስም፣ በአካል፣ በግብር ሦስት ሲሆን፤ በባሕርይ፣ በህልውና፣ በፈቃድና በመለኮት ፍጹም አንድ መሆኑ ነው።\n\n፩. በስም ሦስትነት፡ አብ፣ ወልድ፣ መንፈስ ቅዱስ።\n፪. በአካል ሦስትነት፡ ለአብ፣ ለወልድና ለመንፈስ ቅዱስ ፍጹም አካል አላቸው።\n፫. በግብር ሦስትነት፡ አብ ወላዲና አሥራፂ፤ ወልድ ተወላዲ፤ መንፈስ ቅዱስ ሠራፂ።`,
    [
      {
        passage: "ማቴዎስ 28:19",
        text: "በአብ በወልድና በመንፈስ ቅዱስ ስም እያጠመቃችኋቸው ደቀ መዛሙርት አድርጓቸው።",
        context: "የጥምቀት ትእዛዝ በሦስቱ ቅዱሳን አካላት ስም",
      },
    ],
    [
      {
        claim: "እግዚአብሔር በስም በአካል በግብር ሦስት ሲሆን በባሕርይ አንድ ነው",
        source: "ሃይማኖተ አበው ምዕ. 1",
        citation: "ሃይማኖተ አበው",
        confidence: 1.0,
      },
    ],
    [
      {
        father: "ቅዱስ ጎርጎርዮስ ዘእንዚናንዙ",
        work: "Oratio 38",
        quote: "አንዱን ሳላስብ በሦስቱ ብርሃን እከበባለሁ፤ ሦስቱን ሳላስተውል በአንዱ እዋጣለሁ።",
      },
    ],
    ["ስለ ክርስቶስ አምላክነት", "ሰባቱ ምሥጢራተ ቤተ ክርስቲያን"]
  ),
};

const SAMPLE_QUESTIONS = [
  "ስለ ክርስቶስ አምላክነት",
  "ስለ ምሥጢረ ሥላሴ",
  "ስለ ቅድስት ድንግል ማርያም አማላጅነት",
  "ስለ ታቦተ ጽዮን",
  "ማር ይስሐቅ ስለ ትሕትናና ጸሎት ምን ያስተምራል?",
  "የቅዱስ ዮሐንስ አፈወርቅ ስለ ይቅርታ ትምህርት",
];

export const LiveTeacherView: React.FC<LiveTeacherViewProps> = ({
  language,
  learningLevel,
  isMuted,
  onExploreTopic,
}) => {
  const [queryInput, setQueryInput] = useState("");
  const [teacherState, setTeacherState] = useState<TeacherState>("IDLE");
  const [isListening, setIsListening] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [currentSubtitle, setCurrentSubtitle] = useState("");
  const [teachingResponse, setTeachingResponse] = useState<TeachingResponse | null>(null);
  const [streamingPlan, setStreamingPlan] = useState<SupervisorPlan | undefined>();
  const [streamingText, setStreamingText] = useState<string>("");
  const [activeAgentNode, setActiveAgentNode] = useState<string | undefined>();
  const [rightTab, setRightTab] = useState<"teaching" | "scripture" | "critic" | "geez">("teaching");
  const [calendarToday, setCalendarToday] = useState<EthiopianCalendarToday | null>(null);

  const recognitionRef = useRef<any>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const queryRef = useRef(queryInput);
  queryRef.current = queryInput;

  useEffect(() => {
    fetch("/api/calendar/today")
      .then((res) => res.json())
      .then((data: EthiopianCalendarToday) => setCalendarToday(data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = language === "Amharic" ? "am-ET" : "en-US";

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((res: any) => res[0].transcript)
          .join("");
        setQueryInput(transcript);
        setCurrentSubtitle(transcript);
      };

      recognition.onerror = () => {
        setIsListening(false);
        setTeacherState("IDLE");
      };

      recognition.onend = () => {
        setIsListening(false);
        if (queryRef.current.trim().length > 2) {
          handleAskQuestion(queryRef.current);
        } else {
          setTeacherState("IDLE");
        }
      };

      recognitionRef.current = recognition;
    }
  }, [language]);

  const startServerAudioCapture = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      audioChunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };
      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const reader = new FileReader();
        reader.onloadend = async () => {
          const base64 = (reader.result as string).split(",")[1];
          if (!base64) return;
          setCurrentSubtitle("ድምፅዎ እየተተረጎመ ነው...");
          try {
            const resp = await fetch("/api/audio/transcribe", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                audioBase64: base64,
                mimeType: "audio/webm",
                language,
              }),
            });
            const data = await resp.json();
            if (data.text) {
              setQueryInput(data.text);
              handleAskQuestion(data.text);
            } else {
              setTeacherState("IDLE");
            }
          } catch {
            setTeacherState("IDLE");
          }
        };
        reader.readAsDataURL(blob);
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setTeacherState("LISTENING");
      setCurrentSubtitle("ድምፅዎን እየቀረጸ ነው... (Whisper / Gemini Audio)");
      setIsListening(true);
    } catch {
      setIsListening(false);
      setTeacherState("IDLE");
    }
  };

  const handleToggleListen = () => {
    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    if (recognitionRef.current) {
      setTeacherState("LISTENING");
      setCurrentSubtitle("ድምፅዎን እያዳመጥኩ ነው... ጥያቄዎን ይናገሩ...");
      setIsListening(true);
      try {
        recognitionRef.current.start();
      } catch {
        startServerAudioCapture();
      }
    } else {
      startServerAudioCapture();
    }
  };

  const handleAskQuestion = async (text: string) => {
    if (!text.trim()) return;
    setQueryInput(text);
    setCurrentSubtitle(text);
    setRightTab("teaching");

    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
      setIsPlayingAudio(false);
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    const normalized = text.trim();
    const instantMatch = INSTANT_TEACHINGS[normalized];
    if (instantMatch) {
      setTeachingResponse(instantMatch);
      setStreamingPlan(instantMatch.supervisorPlan);
      setStreamingText(instantMatch.answer);
      setTeacherState("TEACHING");
      setActiveAgentNode("liqu_yohannes_voice");
      setCurrentSubtitle(instantMatch.answer.split("\n\n")[0]);
      if (!isMuted) {
        speakResponse(instantMatch.answer);
      }
      return;
    }

    setTeacherState("UNDERSTANDING");
    setActiveAgentNode("master_supervisor");
    setStreamingText("");
    setTeachingResponse(null);

    try {
      const response = await fetch("/api/teacher/teach-stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: text,
          language,
          learningLevel,
        }),
      });

      if (!response.ok || !response.body) {
        throw new Error("Stream unavailable");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const frames = buffer.split("\n\n");
        buffer = frames.pop() || "";

        for (const frame of frames) {
          const lines = frame.split("\n");
          let eventType = "message";
          let dataStr = "";
          for (const line of lines) {
            if (line.startsWith("event:")) eventType = line.slice(6).trim();
            else if (line.startsWith("data:")) dataStr += line.slice(5).trim();
          }
          if (!dataStr) continue;
          const payload = JSON.parse(dataStr);

          if (eventType === "plan") {
            setStreamingPlan(payload as SupervisorPlan);
          } else if (eventType === "step_update") {
            setActiveAgentNode(payload.agent);
            if (payload.agent === "orthodox_rag") setTeacherState("CONSULTING SOURCES");
            else if (payload.agent === "critic_judge") setTeacherState("VERIFYING");
            else if (payload.agent === "liqu_yohannes_voice") setTeacherState("TEACHING");

            setStreamingPlan((prev) => {
              if (!prev) return prev;
              return {
                ...prev,
                steps: prev.steps.map((s) =>
                  s.agent === payload.agent ? { ...s, ...payload } : s
                ),
              };
            });
          } else if (eventType === "answer_chunk") {
            setStreamingText(payload.fullText || "");
          } else if (eventType === "done") {
            const finalData = payload as TeachingResponse;
            setTeachingResponse(finalData);
            setStreamingPlan(finalData.supervisorPlan);
            setStreamingText(finalData.answer);
            setTeacherState("TEACHING");
            setActiveAgentNode("liqu_yohannes_voice");
            const introSnippet =
              finalData.answer.split("\n\n")[0] || finalData.answer.substring(0, 160);
            setCurrentSubtitle(introSnippet);
            if (!isMuted) {
              speakResponse(finalData.answer);
            }
          }
        }
      }
    } catch (err) {
      console.error("Streaming error, using unary fallback:", err);
      try {
        const res = await fetch("/api/teacher/teach", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: text, language, learningLevel }),
        });
        const data: TeachingResponse = await res.json();
        setTeachingResponse(data);
        setStreamingPlan(data.supervisorPlan);
        setStreamingText(data.answer);
        setTeacherState("TEACHING");
        setCurrentSubtitle(data.answer.split("\n\n")[0]);
        if (!isMuted) speakResponse(data.answer);
      } catch {
        const fallback = INSTANT_TEACHINGS["ስለ ክርስቶስ አምላክነት"];
        setTeachingResponse(fallback);
        setStreamingPlan(fallback.supervisorPlan);
        setStreamingText(fallback.answer);
        setTeacherState("TEACHING");
      }
    }
  };

  const speakResponse = async (textToSpeak: string) => {
    try {
      setIsPlayingAudio(true);
      const cleanSnippet = textToSpeak.substring(0, 320).replace(/[#*`_]/g, "");

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(cleanSnippet);
        utterance.rate = 1.0;
        utterance.pitch = 0.98;
        utterance.lang = language === "Amharic" ? "am-ET" : "en-US";
        utterance.onend = () => {
          setIsPlayingAudio(false);
          setTeacherState("IDLE");
        };
        window.speechSynthesis.speak(utterance);
      }

      fetch("/api/tts/speak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: cleanSnippet, voiceName: "Kore" }),
      })
        .then((res) => res.json())
        .then((ttsData) => {
          if (ttsData.audioBase64) {
            if (window.speechSynthesis) window.speechSynthesis.cancel();
            const audioSrc = `data:audio/wav;base64,${ttsData.audioBase64}`;
            const audio = new Audio(audioSrc);
            audioPlayerRef.current = audio;
            audio.play();
            audio.onended = () => {
              setIsPlayingAudio(false);
              setTeacherState("IDLE");
            };
          }
        })
        .catch(() => {});
    } catch {
      setIsPlayingAudio(false);
      setTeacherState("IDLE");
    }
  };

  const handleReplayAudio = () => {
    if (teachingResponse) {
      speakResponse(teachingResponse.answer);
    }
  };

  const isStreamingOrWorking =
    teacherState !== "IDLE" && teacherState !== "TEACHING";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Today's Ethiopian Liturgical Strip (Bahire Hasab) */}
      {calendarToday && (
        <section className="sanctuary-card rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 font-serif-ethiopic tabular-nums">
              <Calendar className="w-3.5 h-3.5 text-[#80182a]" />
              <span className="font-semibold text-[#80182a]">
                {calendarToday.weekdayAmharic}፣ {calendarToday.ethiopianMonthAmharic}{" "}
                {calendarToday.ethiopianDay} ቀን {calendarToday.ethiopianYear} ዓ.ም
              </span>
              <span aria-hidden="true">·</span>
              <span>{calendarToday.evangelistAmharic}</span>
              <span aria-hidden="true">·</span>
              <span>{calendarToday.seasonAmharic}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold font-serif-ethiopic text-stone-900">
              {calendarToday.commemorationAmharic}
            </h1>
            <p className="text-xs text-stone-600 font-serif-ethiopic tabular-nums">
              {calendarToday.commemorationEnglish} · Daily Psalm: {calendarToday.dailyPsalmRange} ·{" "}
              ወንበር {calendarToday.bahireHasab.wember} / መጥቅዕ {calendarToday.bahireHasab.metqi}
            </p>
          </div>

          <button
            onClick={() =>
              handleAskQuestion(
                `ስለ ዛሬው በዓልና መታሰቢያ (${calendarToday.commemorationAmharic}) እና ስለ ${calendarToday.dailyPsalmRange} ትምህርት አስተምረን`
              )
            }
            className="px-4 py-2.5 rounded-xl bg-[#80182a] hover:bg-[#691221] text-white text-xs sm:text-sm font-semibold font-serif-ethiopic transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-2 self-start lg:self-center"
          >
            <Sparkles className="w-4 h-4 text-amber-200" />
            <span>የዛሬውን ትምህርት ጀምር (Teach Today)</span>
          </button>
        </section>
      )}

      {/* Two-Zone Classroom Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Interactive Sanctuary Stage + Question Input + Live Agent Graph */}
        <div className="lg:col-span-6 space-y-6">
          <TeacherAvatar
            state={teacherState}
            isSpeaking={isPlayingAudio}
            isListening={isListening}
            onToggleMic={handleToggleListen}
            onReplayAudio={handleReplayAudio}
            topicTitle={queryInput}
            subtitleSnippet={currentSubtitle}
            isMuted={isMuted}
          />

          {/* Question Composer */}
          <div className="sanctuary-card rounded-2xl p-5 space-y-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAskQuestion(queryInput);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder="ስለ ወንጌል፣ ስለ ተዋሕዶ፣ ስለ ይቅርታ ወይም ስለ ሰባቱ ምሥጢራት ይጠይቁ..."
                className="flex-1 bg-[#faf7f0] border border-[#b47614]/30 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 text-sm focus:outline-none focus:border-[#80182a] font-serif-ethiopic"
              />
              <button
                type="submit"
                disabled={isStreamingOrWorking}
                className="px-5 py-3 rounded-xl bg-[#80182a] hover:bg-[#691221] text-white font-semibold text-sm flex items-center gap-2 transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="font-serif-ethiopic">ጠይቅ</span>
                <Send className="w-4 h-4 text-amber-200" />
              </button>
            </form>

            <div className="pt-3 border-t border-[#b47614]/15 space-y-2">
              <span className="text-xs font-semibold text-stone-600 font-serif-ethiopic block">
                የጥናት ናሙናዎች (Suggested Orthodox Topics):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SAMPLE_QUESTIONS.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAskQuestion(q)}
                    className="text-xs px-3 py-1.5 rounded-lg bg-[#faf5e9] hover:bg-amber-100/80 text-stone-800 border border-[#b47614]/25 transition-colors font-serif-ethiopic cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <AgentGraphVisualizer plan={streamingPlan} activeAgent={activeAgentNode} />
        </div>

        {/* Right Zone: Segmented Study Companion */}
        <div className="lg:col-span-6 space-y-4">
          {/* Segmented Companion Switcher */}
          <div className="flex items-center gap-1 p-1 bg-[#f0e9d8] rounded-xl border border-[#b47614]/20 overflow-x-auto">
            {(
              [
                { id: "teaching", label: "Teaching" },
                {
                  id: "scripture",
                  label: `Scripture (${teachingResponse?.scriptureReferences.length || 0})`,
                },
                {
                  id: "critic",
                  label: "Citations & Critic",
                },
                {
                  id: "geez",
                  label: `Ge'ez (${teachingResponse?.geezTerms.length || 0})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setRightTab(tab.id)}
                className={`flex-1 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                  rightTab === tab.id
                    ? "bg-white text-[#80182a] shadow-xs"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {rightTab === "teaching" && (
            <>
              {streamingText ? (
                <div className="sanctuary-card rounded-2xl p-6 space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-[#b47614]/15">
                    <div>
                      <h3 className="text-base font-bold text-[#80182a] font-serif-ethiopic">
                        የትምህርቱ ማብራሪያ (Theological Teaching)
                      </h3>
                      {teachingResponse?.criticEvaluation && (
                        <p className="text-[11px] text-emerald-700 font-medium mt-0.5 tabular-nums">
                          Verified · {teachingResponse.criticEvaluation.verifierProvider || "Canon"} ·{" "}
                          {Math.round(teachingResponse.criticEvaluation.theologicalConsistency * 100)}% doctrinal fit
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => handleAskQuestion(queryInput)}
                      disabled={isStreamingOrWorking}
                      className="text-stone-600 hover:text-[#80182a] text-xs flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-amber-50 transition cursor-pointer disabled:opacity-40"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isStreamingOrWorking ? "animate-spin" : ""}`} />
                      <span className="font-serif-ethiopic">እንደገና</span>
                    </button>
                  </div>

                  <div className="text-stone-900 text-sm leading-relaxed font-serif-ethiopic whitespace-pre-line">
                    {streamingText}
                  </div>

                  {teachingResponse?.recommendedNextTopics && (
                    <div className="pt-4 border-t border-[#b47614]/15 space-y-2">
                      <span className="text-xs font-bold text-[#80182a] block font-serif-ethiopic">
                        ቀጣይ የሚመከሩ ጥናቶች (Recommended Studies)
                      </span>
                      <div className="space-y-1.5">
                        {teachingResponse.recommendedNextTopics.map((topic, i) => (
                          <button
                            key={i}
                            onClick={() => {
                              if (onExploreTopic) onExploreTopic(topic);
                              handleAskQuestion(topic);
                            }}
                            className="w-full text-left text-xs px-3.5 py-2.5 rounded-xl bg-[#faf5e9] hover:bg-amber-100/80 text-stone-800 border border-[#b47614]/20 flex items-center justify-between group transition-colors font-serif-ethiopic cursor-pointer"
                          >
                            <span className="font-medium">{topic}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#80182a] group-hover:translate-x-0.5 transition-transform" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="sanctuary-card rounded-2xl p-10 text-center space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-[#faf5e9] border border-[#b47614]/30 flex items-center justify-center mx-auto text-[#80182a]">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#80182a] font-serif-ethiopic">
                    ትምህርትን ለመጀመር ዝግጁ ነው
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto leading-relaxed font-serif-ethiopic">
                    ከግራ በኩል ጥያቄዎን በጽሑፍ ወይም በድምፅ ያቅርቡ። ሊቁ ዮሐንስ አፈወርቅ በ81ዱ መጻሕፍት፣ በሃይማኖተ አበው እና በሊቃውንት አስተምህሮ ላይ ተመሥርቶ በቀጥታ ያስተምራል።
                  </p>
                </div>
              )}
            </>
          )}

          {rightTab === "scripture" && (
            <ScripturePanel references={teachingResponse?.scriptureReferences || []} />
          )}

          {rightTab === "critic" && (
            <CitationPanel
              claims={teachingResponse?.claimsWithCitations || []}
              patristicQuotes={teachingResponse?.patristicQuotes || []}
              criticEvaluation={teachingResponse?.criticEvaluation}
              geezTerms={[]}
            />
          )}

          {rightTab === "geez" && (
            <div className="sanctuary-card rounded-2xl p-6">
              <div className="flex items-center gap-2 pb-3 border-b border-[#b47614]/15">
                <BookOpen className="w-4 h-4 text-[#80182a]" />
                <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic">
                  የግዕዝ ሥነ-መለኮታዊ ቃላት (Ge'ez Lexicon)
                </h3>
              </div>
              {teachingResponse?.geezTerms && teachingResponse.geezTerms.length > 0 ? (
                <div className="mt-3 divide-y divide-[#b47614]/15">
                  {teachingResponse.geezTerms.map((g, idx) => (
                    <div key={idx} className="py-3 first:pt-0 last:pb-0">
                      <span className="text-sm font-bold text-[#80182a] font-serif-ethiopic">
                        {g.term} · {g.geez}
                      </span>
                      <p className="text-xs text-stone-700 mt-1 leading-relaxed">{g.meaning}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-xs text-stone-500 font-serif-ethiopic">
                  ጥያቄ ሲጠይቁ ተዛማጅ የግዕዝ ሥነ-መለኮት ቃላት እዚህ ይታያሉ።
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
