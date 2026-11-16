import React, { useState, useEffect } from "react";
import { Music, Award, BookOpen, Volume2, Printer, Sparkles } from "lucide-react";
import { EthiopianCalendarToday, SupportedLanguage } from "../types";

interface SynaxariumHymnsViewProps {
  language: SupportedLanguage;
}

interface YaredHymn {
  id: string;
  mode: "ግዕዝ (Ge'ez)" | "ዕዝል (Ezel)" | "አራራይ (Araray)";
  title: string;
  geezText: string;
  amharicMeaning: string;
  englishMeaning: string;
  liturgicalMoment: string;
  baseFrequency: number;
}

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const YARED_HYMNS: YaredHymn[] = [
  {
    id: "hymn_1",
    mode: "ግዕዝ (Ge'ez)",
    title: "አሐዱ አብ ቅዱስ (One is the Holy Father)",
    geezText: "አሐዱ አብ ቅዱስ፤ አሐዱ ወልድ ቅዱስ፤ አሐዱ ውእቱ መንፈስ ቅዱስ።",
    amharicMeaning: "አንድ አብ ቅዱስ ነው፤ አንድ ወልድ ቅዱስ ነው፤ አንድ መንፈስ ቅዱስም ቅዱስ ነው።",
    englishMeaning: "One is the Holy Father, One is the Holy Son, One is the Holy Spirit.",
    liturgicalMoment: "በቅዳሴ ጊዜ ከቅዱስ ቍርባን በፊት የሚዘመር ታላቅ ምስጋና",
    baseFrequency: 220,
  },
  {
    id: "hymn_2",
    mode: "ዕዝል (Ezel)",
    title: "ተዘከረነ እግዚኦ (Remember us, O Lord)",
    geezText:
      "ተዘከረነ እግዚኦ በውስተ መንግሥትከ፤ ተዘከረነ እግዚኦ ኦ አምላክነ አመ ትመጽእ በውስተ መንግሥትከ።",
    amharicMeaning: "አቤቱ በመንግሥትህ በመጣህ ጊዜ አስበን፤ አቤቱ አምላካችን በመንግሥትህ በመጣህ ጊዜ አስበን።",
    englishMeaning:
      "Remember us, O Lord, in Thy kingdom; remember us, O our God, when Thou comest into Thy kingdom.",
    liturgicalMoment: "የመስቀሉን ወንበዴ ንስሐ በማሰብ በቅዳሴ ጊዜ የሚቀርብ ምልጃ",
    baseFrequency: 246.94,
  },
  {
    id: "hymn_3",
    mode: "አራራይ (Araray)",
    title: "ቅዱስ ቅዱስ ቅዱስ (Holy, Holy, Holy)",
    geezText:
      "ቅዱስ ቅዱስ ቅዱስ እግዚአብሔር ጸባኦት፤ ፍጹም ምሉዕ ሰማያተ ወምድረ ቅድሳተ ስብሐቲከ።",
    amharicMeaning: "የሠራዊት ጌታ እግዚአብሔር ቅዱስ ቅዱስ ቅዱስ ነው፤ ክብሩና ቅድስናው ሰማይንና ምድርን የሞላ ነው።",
    englishMeaning:
      "Holy, Holy, Holy, Lord God of Sabaoth; heaven and earth are full of the holiness of Thy glory.",
    liturgicalMoment: "ከሱራፌልና ከኪሩቤል ጋር በመተባበር የሚዘመር የሰማያውያን ምስጋና",
    baseFrequency: 293.66,
  },
  {
    id: "hymn_4",
    mode: "ግዕዝ (Ge'ez)",
    title: "ሰላም ለኪ (Peace be unto Thee)",
    geezText: "ሰላም ለኪ ማርያም ድንግል፤ ወላዲተ አምላክ እመ እግዚእነ ኢየሱስ ክርስቶስ።",
    amharicMeaning: "የጌታችን የኢየሱስ ክርስቶስ እናት ወላዲተ አምላክ ድንግል ማርያም ሆይ ሰላም ላንቺ ይሁን።",
    englishMeaning:
      "Peace be unto Thee, Virgin Mary, Mother of God, Mother of our Lord Jesus Christ.",
    liturgicalMoment: "የእመቤታችን የውዳሴ ማርያም ማኅሌት",
    baseFrequency: 261.63,
  },
];

const DEFAULT_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የቅዱሳት መጻሕፍት ቀኖና ብዛት ስንት ነው?",
    options: ["66 መጻሕፍት", "73 መጻሕፍት", "81 መጻሕፍት", "39 መጻሕፍት"],
    correctIndex: 2,
    explanation:
      "የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቀኖና 46 የብሉይ እና 35 የሐዲስ በድምሩ 81 መጻሕፍትን ያጠቃልላል።",
  },
  {
    id: 2,
    question: "የቅዱስ ያሬድ ሦስቱ የዜማ ስልቶች እነማን ናቸው?",
    options: [
      "ግዕዝ፣ ዕዝል፣ አራራይ",
      "ድጓ፣ ዝማሬ፣ መዋሥዕት",
      "ማኅሌት፣ ሰዓታት፣ ቅዳሴ",
      "ወንጌል፣ ጳውሎስ፣ ካቶሊክ",
    ],
    correctIndex: 0,
    explanation:
      "ቅዱስ ያሬድ በ6ኛው መቶ ክፍለ ዘመን መንፈስ ቅዱስ በገለጸለት መሠረት ግዕዝ፣ ዕዝልና አራራይ የተባሉትን ሦስት የዜማ ስልቶች አዘጋጅቷል።",
  },
  {
    id: 3,
    question: "‘ተዋሕዶ’ የሚለው ቃል ሥነ-መለኮታዊ ፍቺ ምንድን ነው?",
    options: [
      "ሁለት የተለያዩ አካላት ተለያይተው መኖር",
      "መለኮትና ትስብእት ያለመለወጥና ያለመቀላቀል በተዋሕዶ አንድ መሆን (Mia Physis)",
      "ሥጋ ብቻውን መዳን",
      "ሰው ወደ መላእክትነት መቀየር",
    ],
    correctIndex: 1,
    explanation:
      "ተዋሕዶ ማለት አምላክ ወልድ የሰውን ባሕርይ ተዋሕዶ ያለመለወጥ፣ ያለመቀላቀል፣ ያለመለያየት ፍጹም ሰው የሆነበት ታላቅ ምሥጢር ነው።",
  },
  {
    id: 4,
    question: "ከሰባቱ ምሥጢራተ ቤተ ክርስቲያን መካከል 'የማይደገመው' ምሥጢር የትኛው ነው?",
    options: ["ምሥጢረ ቍርባን", "ምሥጢረ ንስሐ", "ምሥጢረ ጥምቀት", "ምሥጢረ ቀንዲል"],
    correctIndex: 2,
    explanation: "ጥምቀት አንዲት ናት (ኤፌ 4:5)፤ በሕይወት ዘመን አንድ ጊዜ ብቻ ትፈጸማለች።",
  },
  {
    id: 5,
    question: "በ325 ዓ.ም. በኒቅያ ጉባኤ የአርዮስን ኑፋቄ ተከራክሮ ያሳፈረውና ወልድ ከአብ ጋር እኩል መሆኑን የመሰከረው ሊቅ ማን ነው?",
    options: ["ቅዱስ አትናቴዎስ ሐዋርያዊ", "ቅዱስ ዮሐንስ አፈወርቅ", "ቅዱስ ባስልዮስ", "ቅዱስ ኤፍሬም"],
    correctIndex: 0,
    explanation:
      "ቅዱስ አትናቴዎስ በዲቁና ማዕረግ ሆኖ የኒቅያን ጉባኤ 318 ሊቃውንት አስተባብሮ የአርዮስን ክህደት አውግዟል።",
  },
];

export const SynaxariumHymnsView: React.FC<SynaxariumHymnsViewProps> = () => {
  const [activeSubTab, setActiveSubTab] = useState<"synaxarium" | "yared" | "certificate">(
    "synaxarium"
  );
  const [playingHymnId, setPlayingHymnId] = useState<string | null>(null);
  const [calendarToday, setCalendarToday] = useState<EthiopianCalendarToday | null>(null);

  const [studentName, setStudentName] = useState("የክርስቶስ ደቀ መዝሙር");
  const [quizTopic, setQuizTopic] = useState("የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ እምነትና ቀኖና");
  const [questions, setQuestions] = useState<QuizQuestion[]>(DEFAULT_QUIZ_QUESTIONS);
  const [generatingQuiz, setGeneratingQuiz] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  useEffect(() => {
    fetch("/api/calendar/today")
      .then((res) => res.json())
      .then((data: EthiopianCalendarToday) => setCalendarToday(data))
      .catch(() => {});
  }, []);

  const playHymnTone = (hymn: YaredHymn) => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      setPlayingHymnId(hymn.id);

      const base = hymn.baseFrequency;
      const intervals = [1, 1.125, 1.25, 1.5, 1.667, 2];
      let time = ctx.currentTime;

      intervals.forEach((ratio) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = hymn.mode.includes("አራራይ") ? "triangle" : "sine";
        osc.frequency.setValueAtTime(base * ratio, time);
        gain.gain.setValueAtTime(0.01, time);
        gain.gain.exponentialRampToValueAtTime(0.22, time + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.65);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(time);
        osc.stop(time + 0.7);
        time += 0.55;
      });

      if ("speechSynthesis" in window) {
        const u = new SpeechSynthesisUtterance(hymn.geezText);
        u.rate = 0.85;
        window.speechSynthesis.speak(u);
      }

      setTimeout(() => setPlayingHymnId(null), intervals.length * 550 + 800);
    } catch {
      setPlayingHymnId(null);
    }
  };

  const handleGenerateNewExam = async () => {
    setGeneratingQuiz(true);
    try {
      const res = await fetch("/api/mcp/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolName: "generate_quiz",
          args: { topic: quizTopic, questionCount: 5 },
        }),
      });
      const data = await res.json();
      if (Array.isArray(data.questions) && data.questions.length > 0) {
        setQuestions(data.questions);
        setSelectedAnswers({});
        setIsQuizSubmitted(false);
        setQuizScore(0);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setGeneratingQuiz(false);
    }
  };

  const handleSelectAnswer = (qId: number, optionIdx: number) => {
    setSelectedAnswers({ ...selectedAnswers, [qId]: optionIdx });
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score += 1;
      }
    });
    setQuizScore(score);
    setIsQuizSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="sanctuary-card rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[#80182a] text-lg font-serif">✝</span>
            <h1 className="text-xl sm:text-2xl font-bold text-[#80182a] font-serif-ethiopic">
              የዕለቱ ስንክሳር፣ ያሬዳዊ ዜማና የትምህርት ምስክር ወረቀት
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 mt-1">
            Daily Synaxarium · St. Yared Zema (ግዕዝ፣ ዕዝል፣ አራራይ) · Theological Examination & Certificate
          </p>
        </div>

        <div className="flex items-center gap-1 bg-[#f0e9d8] p-1 rounded-xl border border-[#b47614]/20 text-xs font-serif-ethiopic shrink-0">
          {(
            [
              { id: "synaxarium", label: "የዕለቱ ስንክሳር" },
              { id: "yared", label: "ቅዱስ ያሬድ ዜማ" },
              { id: "certificate", label: "ፈተናና ምስክር ወረቀት" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              className={`px-3 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                activeSubTab === tab.id
                  ? "bg-white text-[#80182a] font-bold shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* SUBTAB 1: LIVE SYNAXARIUM & BAHIRE HASAB */}
      {activeSubTab === "synaxarium" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="sanctuary-card rounded-2xl p-5 space-y-2 tabular-nums">
              <span className="text-xs font-semibold text-stone-500 block font-serif-ethiopic">
                የኢትዮጵያ ዘመን አቆጣጠር (Bahire Hasab)
              </span>
              <h3 className="text-xl font-bold text-[#80182a] font-serif-ethiopic">
                {calendarToday
                  ? `${calendarToday.ethiopianMonthAmharic} ${calendarToday.ethiopianDay} ቀን (${calendarToday.ethiopianMonthEnglish} ${calendarToday.ethiopianDay})`
                  : "በመጫን ላይ..."}
              </h3>
              <p className="text-xs text-stone-700 font-serif-ethiopic">
                {calendarToday
                  ? `${calendarToday.evangelistAmharic} · ${calendarToday.ethiopianYear} ዓ.ም · ዓመተ ዓለም ${calendarToday.bahireHasab.ameteAlem}`
                  : ""}
              </p>
              {calendarToday && (
                <p className="text-xs text-stone-600 pt-1">
                  ወንበር {calendarToday.bahireHasab.wember} · አበቅቴ {calendarToday.bahireHasab.abekte} · መጥቅዕ{" "}
                  {calendarToday.bahireHasab.metqi}
                </p>
              )}
            </div>

            <div className="sanctuary-card rounded-2xl p-5 space-y-2">
              <span className="text-xs font-semibold text-emerald-700 block font-serif-ethiopic">
                የዕለቱ ሥርዓተ ጾምና ወቅት (Liturgical Season)
              </span>
              <h3 className="text-lg font-bold text-stone-900 font-serif-ethiopic">
                {calendarToday?.seasonAmharic || "ዘመነ አስተምህሮ"}
              </h3>
              <p className="text-xs text-stone-600 font-serif-ethiopic leading-relaxed">
                {calendarToday?.seasonEnglish || "Apostolic Teaching & Grace"} — በጾም፣ በጸሎትና በምሕረት ከእግዚአብሔር ጋር የመገናኛ ወቅት።
              </p>
            </div>

            <div className="sanctuary-card rounded-2xl p-5 space-y-2">
              <span className="text-xs font-semibold text-[#80182a] block font-serif-ethiopic">
                የዕለቱ መዝሙረ ዳዊትና መታሰቢያ
              </span>
              <h3 className="text-base font-bold text-stone-900 font-serif-ethiopic">
                {calendarToday?.commemorationAmharic || "መታሰቢያ ቅዱሳን"}
              </h3>
              <p className="text-xs text-stone-600 font-serif-ethiopic">
                የዕለቱ መዝሙር፡ {calendarToday?.dailyPsalmDivision} ({calendarToday?.dailyPsalmRange})
              </p>
            </div>
          </div>

          <div className="sanctuary-card rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#b47614]/15">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#80182a]" />
                <h2 className="text-xl font-bold text-[#80182a] font-serif-ethiopic">
                  መጽሐፈ ስንክሳር — {calendarToday?.commemorationAmharic || "የዕለቱ ንባብ"}
                </h2>
              </div>
              <span className="text-xs text-stone-500 font-serif-ethiopic">ስንክሳር ዘዕለት</span>
            </div>

            <div className="space-y-3 font-serif-ethiopic text-stone-800 text-sm leading-relaxed">
              <p className="font-bold text-[#80182a]">
                በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ አሜን።
              </p>
              <p>
                በዚህች የተባረከች ቀን ({calendarToday?.weekdayAmharic}፣{" "}
                {calendarToday?.ethiopianMonthAmharic} {calendarToday?.ethiopianDay} ቀን) በቤተ ክርስቲያን ቀኖናዊ የስንክሳር መዝገብ{" "}
                <strong>{calendarToday?.commemorationAmharic}</strong> በክብር ይታሰባሉ። ቅዱሳኑ በእምነት፣ በትሕትናና በፍቅር እስከ መጨረሻው ጸንተው ለትውልድ ሁሉ የጽድቅ ምሳሌ ሆነዋል።
              </p>
              <p className="text-xs text-[#80182a] font-semibold pt-2">
                በረከታቸውና አማላጅነታቸው ከሁላችን ጋር ለዘላለሙ ጸንቶ ይኑር። አሜን።
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: ST. YARED HYMNS */}
      {activeSubTab === "yared" && (
        <div className="sanctuary-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-[#b47614]/15">
            <Music className="w-5 h-5 text-[#80182a]" />
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#80182a] font-serif-ethiopic">
                ቅዱስ ያሬድ ማኅሌታይና ሦስቱ የዜማ ስልቶች
              </h2>
              <p className="text-xs text-stone-600">
                Interactive Audio Chants & Liturgical Modes in Ge'ez, Ezel, and Araray
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl sanctuary-subsurface text-xs font-serif-ethiopic space-y-1">
              <span className="text-[#80182a] font-bold block text-sm">፩. ግዕዝ ዜማ (Ge'ez Mode)</span>
              <p className="text-stone-700 leading-relaxed">
                ቀዳሚውና መሠረታዊው ዜማ፤ ለዕለታዊ ጸሎትና ለደስታ በዓላት በግርማ የሚዘመር የታላቅነት ዜማ።
              </p>
            </div>
            <div className="p-4 rounded-xl sanctuary-subsurface text-xs font-serif-ethiopic space-y-1">
              <span className="text-[#80182a] font-bold block text-sm">፪. ዕዝል ዜማ (Ezel Mode)</span>
              <p className="text-stone-700 leading-relaxed">
                የተጣመረና ጥልቅ የሆነ ዜማ፤ ለጾም፣ ለሰቆቃው፣ ለንስሐና ለመከራ መስቀል ማስተንተኛ የሚሆን ዜማ።
              </p>
            </div>
            <div className="p-4 rounded-xl sanctuary-subsurface text-xs font-serif-ethiopic space-y-1">
              <span className="text-[#80182a] font-bold block text-sm">፫. አራራይ ዜማ (Araray Mode)</span>
              <p className="text-stone-700 leading-relaxed">
                ልብን የሚያቀልጥና የሚያራራ ዜማ፤ በእንባና በምሕረት ልመና ወደ እግዚአብሔር መንበር የሚቀርብ ዜማ።
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#b47614]/15">
            {YARED_HYMNS.map((hymn) => {
              const isPlaying = playingHymnId === hymn.id;
              return (
                <div
                  key={hymn.id}
                  className="py-4 first:pt-1 last:pb-1 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="text-xs text-stone-500 font-serif-ethiopic">
                      {hymn.mode} · {hymn.liturgicalMoment}
                    </div>
                    <h4 className="text-base font-bold text-[#80182a] font-serif-ethiopic">
                      {hymn.title}
                    </h4>
                    <p className="text-sm font-semibold font-serif-ethiopic text-stone-900 italic">
                      "{hymn.geezText}"
                    </p>
                    <p className="text-xs text-stone-600 font-serif-ethiopic">
                      ትርጉም፡ {hymn.amharicMeaning}
                    </p>
                  </div>

                  <button
                    onClick={() => playHymnTone(hymn)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-semibold font-serif-ethiopic flex items-center justify-center gap-2 transition whitespace-nowrap cursor-pointer shrink-0 ${
                      isPlaying
                        ? "bg-[#b47614] text-white"
                        : "bg-[#80182a] hover:bg-[#691221] text-white"
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{isPlaying ? "Playing Chant..." : "Listen (አድምጥ)"}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUBTAB 3: AI THEOLOGICAL QUIZ & CERTIFICATE */}
      {activeSubTab === "certificate" && (
        <div className="space-y-6">
          <div className="sanctuary-card rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-4 border-b border-[#b47614]/15 gap-4">
              <div>
                <span className="text-xs text-stone-500 font-medium block">
                  የኦርቶዶክሳዊ ነገረ-መለኮት ዕውቀት መመዘኛ · Adaptive AI Theological Exam
                </span>
                <h2 className="text-2xl font-bold text-[#80182a] font-serif-ethiopic mt-0.5">
                  የነገረ-መለኮት ፈተናና የምስክር ወረቀት
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Student Name"
                  className="bg-[#faf7f0] border border-[#b47614]/30 rounded-xl px-3 py-2 text-xs text-stone-900 font-serif-ethiopic focus:outline-none focus:border-[#80182a]"
                />
                <input
                  type="text"
                  value={quizTopic}
                  onChange={(e) => setQuizTopic(e.target.value)}
                  placeholder="Exam Topic"
                  className="bg-[#faf7f0] border border-[#b47614]/30 rounded-xl px-3 py-2 text-xs text-stone-900 font-serif-ethiopic focus:outline-none focus:border-[#80182a]"
                />
                <button
                  onClick={handleGenerateNewExam}
                  disabled={generatingQuiz}
                  className="px-3.5 py-2 rounded-xl bg-[#faf5e9] hover:bg-amber-100 text-[#80182a] border border-[#b47614]/30 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{generatingQuiz ? "Creating Exam..." : "AI New Exam"}</span>
                </button>
              </div>
            </div>

            <div className="space-y-5">
              {questions.map((q, idx) => {
                const userChoice = selectedAnswers[q.id];
                return (
                  <div
                    key={q.id}
                    className="p-4 rounded-xl sanctuary-subsurface space-y-3"
                  >
                    <span className="text-xs sm:text-sm font-bold text-[#80182a] font-serif-ethiopic block">
                      ጥያቄ {idx + 1}፡ {q.question}
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isChosen = userChoice === optIdx;
                        return (
                          <button
                            key={optIdx}
                            disabled={isQuizSubmitted}
                            onClick={() => handleSelectAnswer(q.id, optIdx)}
                            className={`p-3 rounded-xl text-left text-xs font-serif-ethiopic border transition cursor-pointer ${
                              isQuizSubmitted
                                ? optIdx === q.correctIndex
                                  ? "bg-emerald-50 text-emerald-900 border-emerald-500 font-semibold"
                                  : isChosen
                                  ? "bg-red-50 text-red-900 border-red-400"
                                  : "bg-white text-stone-500 border-stone-200"
                                : isChosen
                                ? "bg-[#80182a] text-white border-[#80182a]"
                                : "bg-white text-stone-800 border-stone-200 hover:border-[#b47614]"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {isQuizSubmitted && (
                      <p className="text-xs text-stone-700 font-serif-ethiopic pt-2 border-t border-stone-200">
                        <strong className="text-emerald-700">ማብራሪያ፡ </strong>
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {!isQuizSubmitted ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(selectedAnswers).length < questions.length}
                className="w-full py-3 rounded-xl bg-[#80182a] hover:bg-[#691221] text-white font-semibold text-sm disabled:opacity-50 transition cursor-pointer"
              >
                ውጤቴን አስላ እና ምስክር ወረቀቴን አውጣ (Submit & Generate Certificate)
              </button>
            ) : (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-1 tabular-nums">
                <span className="text-lg font-bold text-emerald-900 font-serif-ethiopic">
                  ውጤትዎ፡ {quizScore} / {questions.length} (
                  {Math.round((quizScore / questions.length) * 100)}%)
                </span>
                <p className="text-xs text-emerald-800 font-serif-ethiopic">
                  እንኳን ደስ አለዎት! ከታች የተዘጋጀውን ይፋዊ ምስክር ወረቀት መመልከትና ማተም ይችላሉ።
                </p>
              </div>
            )}
          </div>

          {isQuizSubmitted && (
            <div className="bg-[#fffdf6] border-4 border-[#b47614] rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden text-center font-serif-ethiopic space-y-5">
              <div className="mx-auto w-14 h-14 rounded-full bg-[#80182a] flex items-center justify-center border-2 border-[#b47614]">
                <span className="text-2xl text-amber-100">✝</span>
              </div>

              <div>
                <h3 className="text-xs sm:text-sm font-bold tracking-widest text-[#b47614] uppercase">
                  የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የትምህርት ሥርዓት
                </h3>
                <h2 className="text-2xl sm:text-4xl font-bold text-[#80182a] mt-1">
                  የነገረ-መለኮት ትምህርት ምስክር ወረቀት
                </h2>
                <p className="text-xs text-stone-500 tracking-wider mt-0.5">
                  CERTIFICATE OF ORTHODOX THEOLOGICAL EDUCATION
                </p>
              </div>

              <div className="max-w-xl mx-auto my-4 space-y-2">
                <p className="text-xs sm:text-sm text-stone-600">ይህ የምስክር ወረቀት ለተማሪ</p>
                <div className="text-xl sm:text-3xl font-bold text-stone-900 border-b-2 border-[#b47614]/60 pb-1 inline-block px-8">
                  {studentName}
                </div>
                <p className="text-xs sm:text-sm text-stone-700 pt-2 leading-relaxed">
                  በ<strong className="text-[#80182a]">"ሊቁ ዮሐንስ አፈወርቅ (Liqu Yohannes Afework)"</strong>{" "}
                  የትምህርት መድረክ የ81ዱ መጻሕፍት ቀኖና፣ የተዋሕዶ ክርስቶሎጂ፣ የሰባቱ ምሥጢራትና የቅዱሳን አበው ትምህርት ጥናትን በተሳካ ሁኔታ በማጠናቀቁ/ቋ ተበርክቶለታል/ታል።
                </p>
              </div>

              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#80182a] tabular-nums">
                <Award className="w-4 h-4 text-[#b47614]" />
                <span>
                  Score: {quizScore}/{questions.length} (
                  {Math.round((quizScore / questions.length) * 100)}%) · የበቃ ደቀ መዝሙር
                </span>
              </div>

              <div className="pt-8 border-t border-[#b47614]/25 grid grid-cols-2 gap-6 max-w-lg mx-auto text-center text-xs">
                <div>
                  <div className="font-serif italic text-[#80182a] text-sm mb-1 font-bold">
                    ሊቁ ዮሐንስ አፈወርቅ
                  </div>
                  <div className="w-32 h-0.5 bg-[#b47614]/60 mx-auto mb-1" />
                  <span className="text-stone-500 text-[11px]">Liqu Yohannes Afework · AI Teacher</span>
                </div>

                <div>
                  <div className="font-serif italic text-[#80182a] text-sm mb-1 font-bold">
                    ዲያቆን ኃይለሚካኤል ተስፋዬ
                  </div>
                  <div className="w-32 h-0.5 bg-[#b47614]/60 mx-auto mb-1" />
                  <span className="text-stone-500 text-[11px]">Built by Deacon Hailemichael Tesfaye</span>
                </div>
              </div>

              <div className="pt-4 flex justify-center">
                <button
                  onClick={() => window.print()}
                  className="px-5 py-2.5 rounded-xl bg-[#80182a] hover:bg-[#691221] text-white text-xs font-semibold flex items-center gap-2 cursor-pointer transition"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save Certificate</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
