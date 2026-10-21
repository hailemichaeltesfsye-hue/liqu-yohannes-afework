import React, { useState, useEffect } from "react";
import {
  Calendar,
  Sparkles,
  Music,
  Award,
  BookOpen,
  Volume2,
  CheckCircle2,
  Share2,
  Printer,
  Church,
  ChevronRight,
  Flame,
} from "lucide-react";
import { SupportedLanguage } from "../types";

interface SynaxariumHymnsViewProps {
  language: SupportedLanguage;
}

// Liturgical Hymn Types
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

const YARED_HYMNS: YaredHymn[] = [
  {
    id: "hymn_1",
    mode: "ግዕዝ (Ge'ez)",
    title: "አሐዱ አብ ቅዱስ (One is the Holy Father)",
    geezText: "አሐዱ አብ ቅዱስ፤ አሐዱ ወልድ ቅዱስ፤ አሐዱ ውእቱ መንፈስ ቅዱስ።",
    amharicMeaning: "አንድ አብ ቅዱስ ነው፤ አንድ ወልድ ቅዱስ ነው፤ አንድ መንፈስ ቅዱስም ቅዱስ ነው።",
    englishMeaning: "One is the Holy Father, One is the Holy Son, One is the Holy Spirit.",
    liturgicalMoment: "በቅዳሴ ጊዜ ከቅዱስ ቍርባን በፊት የሚዘመር ታላቅ ምስጋና",
    baseFrequency: 220, // A3
  },
  {
    id: "hymn_2",
    mode: "ዕዝል (Ezel)",
    title: "ተዘከረነ እግዚኦ (Remember us, O Lord)",
    geezText: "ተዘከረነ እግዚኦ በውስተ መንግሥትከ፤ ተዘከረነ እግዚኦ ኦ አምላክነ አመ ትመጽእ በውስተ መንግሥትከ።",
    amharicMeaning: "አቤቱ በመንግሥትህ በመጣህ ጊዜ አስበን፤ አቤቱ አምላካችን በመንግሥትህ በመጣህ ጊዜ አስበን።",
    englishMeaning: "Remember us, O Lord, in Thy kingdom; remember us, O our God, when Thou comest into Thy kingdom.",
    liturgicalMoment: "የመስቀሉን ወንበዴ ንስሐ በማሰብ በቅዳሴ ጊዜ የሚቀርብ ምልጃ",
    baseFrequency: 246.94, // B3
  },
  {
    id: "hymn_3",
    mode: "አራራይ (Araray)",
    title: "ቅዱስ ቅዱስ ቅዱስ (Holy, Holy, Holy)",
    geezText: "ቅዱስ ቅዱስ ቅዱስ እግዚአብሔር ጸባኦት፤ ፍጹም ምሉዕ ሰማያተ ወምድረ ቅድሳተ ስብሐቲከ።",
    amharicMeaning: "የሠራዊት ጌታ እግዚአብሔር ቅዱስ ቅዱስ ቅዱስ ነው፤ ክብሩና ቅድስናው ሰማይንና ምድርን የሞላ ነው።",
    englishMeaning: "Holy, Holy, Holy, Lord God of Sabaoth; heaven and earth are full of the holiness of Thy glory.",
    liturgicalMoment: "ከሱራፌልና ከኪሩቤል ጋር በመተባበር የሚዘመር የሰማያውያን ምስጋና",
    baseFrequency: 293.66, // D4
  },
  {
    id: "hymn_4",
    mode: "ግዕዝ (Ge'ez)",
    title: "ሰላም ለኪ (Peace be unto Thee)",
    geezText: "ሰላም ለኪ ማርያም ድንግል፤ ወላዲተ አምላክ እመ እግዚእነ ኢየሱስ ክርስቶስ።",
    amharicMeaning: "የጌታችን የኢየሱስ ክርስቶስ እናት ወላዲተ አምላክ ድንግል ማርያም ሆይ ሰላም ላንቺ ይሁን።",
    englishMeaning: "Peace be unto Thee, Virgin Mary, Mother of God, Mother of our Lord Jesus Christ.",
    liturgicalMoment: "የእመቤታችን የውዳሴ ማርያም ማኅሌት",
    baseFrequency: 261.63, // C4
  },
];

// Interactive Quiz Questions
const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የቅዱሳት መጻሕፍት ቀኖና ብዛት ስንት ነው?",
    options: ["66 መጻሕፍት", "73 መጻሕፍት", "81 መጻሕፍት", "39 መጻሕፍት"],
    correctIndex: 2,
    explanation: "የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቀኖና 46 የብሉይ እና 35 የሐዲስ በድምሩ 81 መጻሕፍትን ያጠቃልላል።",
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
    explanation: "ቅዱስ ያሬድ በ6ኛው መቶ ክፍለ ዘመን መንፈስ ቅዱስ በገለጸለት መሠረት ግዕዝ፣ ዕዝልና አራራይ የተባሉትን ሦስት የዜማ ስልቶች አዘጋጅቷል።",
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
    explanation: "ተዋሕዶ ማለት አምላክ ወልድ የሰውን ባሕርይ ተዋሕዶ ያለመለወጥ፣ ያለመቀላቀል፣ ያለመለያየት ፍጹም ሰው የሆነበት ታላቅ ምሥጢር ነው።",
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
    options: ["ቅዱስ አትናቴዎስ ሐዋርያዊ", "ቅዱስ ዮሐንስ አፈወቅ", "ቅዱስ ባስልዮስ", "ቅዱስ ኤፍሬም"],
    correctIndex: 0,
    explanation: "ቅዱስ አትናቴዎስ በዲቁና ማዕረግ ሆኖ የኒቅያን ጉባኤ 318 ሊቃውንት አስተባብሮ የአርዮስን ክህደት አውግዟል።",
  },
];

export const SynaxariumHymnsView: React.FC<SynaxariumHymnsViewProps> = () => {
  const [activeSubTab, setActiveSubTab] = useState<"synaxarium" | "yared" | "certificate">("synaxarium");
  const [playingHymnId, setPlayingHymnId] = useState<string | null>(null);

  // Quiz & Certificate states
  const [studentName, setStudentName] = useState("የክርስቶስ ደቀ መዝሙር");
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // Audio Context Synthesizer for Authentic Liturgical Tones
  const playHymnTone = (hymn: YaredHymn) => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();

      setPlayingHymnId(hymn.id);

      // Play traditional pentatonic arpeggio sequence matching Ge'ez chant cadences
      const base = hymn.baseFrequency;
      const intervals = [1, 1.125, 1.25, 1.5, 1.667, 2]; // Ethiopian pentatonic scale
      let time = ctx.currentTime;

      intervals.forEach((ratio, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = hymn.mode.includes("አራራይ") ? "triangle" : "sine";
        osc.frequency.setValueAtTime(base * ratio, time);

        gain.gain.setValueAtTime(0.01, time);
        gain.gain.exponentialRampToValueAtTime(0.25, time + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.65);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(time);
        osc.stop(time + 0.7);

        time += 0.55;
      });

      // Also speak the Ge'ez text softly with speech synthesis
      if ("speechSynthesis" in window) {
        const u = new SpeechSynthesisUtterance(hymn.geezText);
        u.rate = 0.85;
        window.speechSynthesis.speak(u);
      }

      setTimeout(() => {
        setPlayingHymnId(null);
      }, intervals.length * 550 + 800);
    } catch (e) {
      console.error(e);
      setPlayingHymnId(null);
    }
  };

  const handleSelectAnswer = (qId: number, optionIdx: number) => {
    setSelectedAnswers({ ...selectedAnswers, [qId]: optionIdx });
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    QUIZ_QUESTIONS.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score += 1;
      }
    });
    setQuizScore(score);
    setIsQuizSubmitted(true);
  };

  const handlePrintCertificate = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Top Banner */}
      <div className="bg-[#141110] border border-stone-800 rounded-2xl p-5 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[#d4af37] text-xl font-serif">✝</span>
            <h1 className="text-xl sm:text-2xl font-bold text-[#f5e7b2] font-serif-ethiopic">
              የዕለቱ ስንክሳር፣ ያሬዳዊ ዜማና የትምህርት ምስክር ወረቀት
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-stone-300 mt-1">
            Daily Synaxarium • St. Yared Chants (ግዕዝ፣ ዕዝል፣ አራራይ) • Certificate of Orthodox Christian Education
          </p>
        </div>

        {/* Subtabs Selector */}
        <div className="flex items-center gap-1.5 bg-stone-900 p-1 rounded-xl border border-stone-800 text-xs font-serif-ethiopic">
          <button
            onClick={() => setActiveSubTab("synaxarium")}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeSubTab === "synaxarium"
                ? "bg-[#80182a] text-[#f5e7b2] font-bold border border-[#d4af37]/40 shadow-sm"
                : "text-stone-400 hover:text-stone-200"
            }`}
          >
            የዕለቱ ስንክሳር
          </button>
          <button
            onClick={() => setActiveSubTab("yared")}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeSubTab === "yared"
                ? "bg-[#80182a] text-[#f5e7b2] font-bold border border-[#d4af37]/40 shadow-sm"
                : "text-stone-400 hover:text-stone-200"
            }`}
          >
            ቅዱስ ያሬድ ዜማ
          </button>
          <button
            onClick={() => setActiveSubTab("certificate")}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeSubTab === "certificate"
                ? "bg-[#80182a] text-[#f5e7b2] font-bold border border-[#d4af37]/40 shadow-sm"
                : "text-stone-400 hover:text-stone-200"
            }`}
          >
            የዕውቀት ፈተናና ምስክር ወረቀት
          </button>
        </div>
      </div>

      {/* SUBTAB 1: DAILY SYNAXARIUM & LITURGICAL CALENDAR */}
      {activeSubTab === "synaxarium" && (
        <div className="space-y-5">
          {/* Calendar & Fasting Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#181312] border-2 border-[#d4af37]/40 rounded-2xl p-5 shadow-xl space-y-2">
              <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-wide block font-serif-ethiopic">
                የኢትዮጵያ ዘመን አቆጣጠር
              </span>
              <h3 className="text-2xl font-bold text-[#f5e7b2] font-serif-ethiopic">
                ጥቅምት ፲፩ ቀን (Tikimt 11)
              </h3>
              <p className="text-xs text-stone-300 font-serif-ethiopic">
                ዘመነ ዮሐንስ ወንጌላዊ • ዓመተ ምሕረት ፳፻፲፱ (2019 A.M.)
              </p>
              <div className="pt-2 text-[11px] text-amber-300 font-medium">
                የዕለቱ ታላቅ በዓል፡ ቅድስት ሐና እና ቅዱስ ፋሲለደስ ሰማዕት
              </div>
            </div>

            <div className="bg-[#181312] border-2 border-emerald-900/60 rounded-2xl p-5 shadow-xl space-y-2">
              <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wide block font-serif-ethiopic">
                የዕለቱ ሥርዓተ ጾም (Fasting Status)
              </span>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                <h3 className="text-xl font-bold text-emerald-200 font-serif-ethiopic">
                  የረቡዕና የዓርብ ቀኖናዊ ጾም
                </h3>
              </div>
              <p className="text-xs text-stone-300 font-serif-ethiopic leading-relaxed">
                ክርስቲያኖች የጌታችንን ምክረ ሐሳብ (ረቡዕ) እና ቅዱስ ስቅለቱን (ዓርብ) በማሰብ በጾምና በጸሎት ይቆያሉ።
              </p>
            </div>

            <div className="bg-[#181312] border-2 border-[#80182a]/50 rounded-2xl p-5 shadow-xl space-y-2">
              <span className="text-[11px] font-semibold text-amber-300 uppercase tracking-wide block font-serif-ethiopic">
                የዕለቱ ምስባክና ቅዱስ ወንጌል
              </span>
              <h3 className="text-base font-bold text-[#f5e7b2] font-serif-ethiopic">
                መዝሙር ፹፱:፲፭ (Psalm 89:15)
              </h3>
              <p className="text-xs text-stone-300 font-serif-ethiopic italic">
                "እልልታን የሚያውቅ ሕዝብ ምስጉን ነው፤ አቤቱ፥ በብርሃንህ ፊት ይሄዳሉ..."
              </p>
              <span className="text-[11px] text-[#d4af37] block">
                የዕለቱ ወንጌል፡ ዮሐንስ ፲:፲፩-፲፮ (እኔ መልካም እረኛ ነኝ)
              </span>
            </div>
          </div>

          {/* Synaxarium Reading Card */}
          <div className="bg-[#181312] border-2 border-[#d4af37]/40 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-stone-800">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#d4af37]" />
                <h2 className="text-xl sm:text-2xl font-bold text-[#f5e7b2] font-serif-ethiopic">
                  መጽሐፈ ስንክሳር ዘወርኃ ጥቅምት (Synaxarium Reading)
                </h2>
              </div>
              <span className="text-xs px-2.5 py-1 rounded bg-[#80182a] text-amber-200 font-serif-ethiopic font-semibold">
                ስንክሳር ዘዕለት
              </span>
            </div>

            <div className="p-4 rounded-xl bg-stone-950/80 border border-stone-800 space-y-3 font-serif-ethiopic text-stone-200 text-sm leading-relaxed">
              <p className="text-[#f5e7b2] font-bold">
                በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ አሜን።
              </p>
              <p>
                በዚህች ቀን የቅድስት ድንግል ማርያም እናት ቅድስት ሐና እግዚአብሔርን በጸሎትና በስእለት የለመነችበት ታላቅ የመታሰቢያ በዓል ነው። እግዚአብሔር አምላክ የቅድስት ሐናን እና የጻድቁን ኢያቄምን ልመና ሰምቶ የፍጥረት ሁሉ መድኃኒት መገኛ የሆነችውን እመቤታችን ቅድስት ድንግል ማርያምን በጸጋ ሰጣቸው።
              </p>
              <p>
                ዳግመኛም በዚህች ቀን ታላቁ የክርስቶስ ሰማዕት ቅዱስ ፋሲለደስ በከሃዲው ንጉሥ ዲዮቅልጥያኖስ ፊት ቆሞ ስለ ጌታችን ስለ ኢየሱስ ክርስቶስ አምላክነት በድፍረት በመመስከሩ አንገቱ በሰይፍ ተቆርጦ የሰማዕትነት አክሊል ተቀዳጀ።
              </p>
              <div className="p-3 rounded-lg bg-[#240e14] border border-[#80182a]/60 text-xs text-amber-200">
                በረከታቸውና አማላጅነታቸው ከሁላችን ጋር ለዘላለሙ ጸንቶ ይኑር። አሜን።
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: ST. YARED HYMNS (ግዕዝ፣ ዕዝል፣ አራራይ) */}
      {activeSubTab === "yared" && (
        <div className="space-y-5">
          <div className="bg-[#181312] border-2 border-[#d4af37]/40 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-stone-800">
              <Music className="w-5 h-5 text-[#d4af37]" />
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#f5e7b2] font-serif-ethiopic">
                  ቅዱስ ያሬድ ማኅሌታይና ሦስቱ የዜማ ስልቶች
                </h2>
                <p className="text-xs text-stone-400">
                  Interactive Audio Chants & Liturgical Responses in Ge'ez, Ezel, and Araray
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 text-xs font-serif-ethiopic space-y-1">
                <span className="text-[#d4af37] font-bold block text-sm">፩. ግዕዝ ዜማ (Ge'ez Mode)</span>
                <p className="text-stone-300">
                  ቀዳሚውና መሠረታዊው ዜማ፤ ለዕለታዊ ጸሎትና ለደስታ በዓላት በግርማ የሚዘመር የታላቅነት ዜማ።
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 text-xs font-serif-ethiopic space-y-1">
                <span className="text-amber-300 font-bold block text-sm">፪. ዕዝል ዜማ (Ezel Mode)</span>
                <p className="text-stone-300">
                  የተጣመረና ጥልቅ የሆነ ዜማ፤ ለጾም፣ ለሰቆቃው፣ ለንስሐና ለመከራ መስቀል ማስተንተኛ የሚሆን አረጋጋጭ ዜማ።
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 text-xs font-serif-ethiopic space-y-1">
                <span className="text-emerald-400 font-bold block text-sm">፫. አራራይ ዜማ (Araray Mode)</span>
                <p className="text-stone-300">
                  ልብን የሚያቀልጥና የሚያራራ ዜማ፤ በእንባና በምሕረት ልመና ወደ እግዚአብሔር መንበር የሚቀርብ ዜማ።
                </p>
              </div>
            </div>

            {/* List of Interactive Liturgical Hymns */}
            <div className="space-y-3 pt-3">
              <span className="text-xs font-semibold text-amber-300 block font-serif-ethiopic">
                የተመረጡ የቅዳሴና የማኅሌት ዜማዎችን ያድምጡ (Listen to Chants):
              </span>
              {YARED_HYMNS.map((hymn) => {
                const isPlaying = playingHymnId === hymn.id;
                return (
                  <div
                    key={hymn.id}
                    className="p-4 rounded-xl bg-stone-900/80 border border-stone-800 hover:border-amber-900/60 transition flex flex-col md:flex-row md:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2 py-0.5 rounded bg-[#80182a] text-amber-200 font-bold">
                          {hymn.mode}
                        </span>
                        <h4 className="text-base font-bold text-[#f5e7b2] font-serif-ethiopic">
                          {hymn.title}
                        </h4>
                      </div>
                      <p className="text-sm font-bold font-serif-ethiopic text-amber-100 italic">
                        "{hymn.geezText}"
                      </p>
                      <p className="text-xs text-stone-300 font-serif-ethiopic">
                        ትርጉም፡ {hymn.amharicMeaning}
                      </p>
                      <span className="text-[10px] text-stone-500 block">
                        አውድ፡ {hymn.liturgicalMoment}
                      </span>
                    </div>

                    <button
                      onClick={() => playHymnTone(hymn)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-semibold font-serif-ethiopic flex items-center justify-center gap-2 transition whitespace-nowrap shadow-md cursor-pointer ${
                        isPlaying
                          ? "bg-amber-400 text-stone-950 animate-pulse"
                          : "bg-[#80182a] hover:bg-[#9a1d33] text-amber-100 border border-[#d4af37]/40"
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>{isPlaying ? "እየዘመረ ነው..." : "በድምፅ አድምጥ (Play)"}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: THEOLOGICAL QUIZ & OFFICIAL COMPLETION CERTIFICATE */}
      {activeSubTab === "certificate" && (
        <div className="space-y-6">
          {/* Quiz Section */}
          <div className="bg-[#181312] border-2 border-[#d4af37]/40 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-800 gap-3">
              <div>
                <span className="text-xs text-amber-400 uppercase tracking-wide font-semibold block">
                  የኦርቶዶክሳዊ ነገረ-መለኮት ዕውቀት መመዘኛ (Theological Exam)
                </span>
                <h2 className="text-2xl font-bold text-[#f5e7b2] font-serif-ethiopic mt-0.5">
                  የ5ቱ ጥያቄዎች ፈተናና የምስክር ወረቀት
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <label className="text-xs text-stone-400 font-serif-ethiopic">የተማሪው ስም፡</label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="bg-stone-950 border border-stone-700 rounded-lg px-3 py-1.5 text-xs text-stone-100 font-serif-ethiopic focus:outline-none focus:border-[#d4af37]"
                />
              </div>
            </div>

            {/* Questions List */}
            <div className="space-y-4">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const userChoice = selectedAnswers[q.id];
                const isCorrect = userChoice === q.correctIndex;
                return (
                  <div key={q.id} className="p-4 rounded-xl bg-stone-950/80 border border-stone-800 space-y-3">
                    <span className="text-xs font-bold text-[#d4af37] font-serif-ethiopic">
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
                            className={`p-2.5 rounded-lg text-left text-xs font-serif-ethiopic border transition ${
                              isQuizSubmitted
                                ? optIdx === q.correctIndex
                                  ? "bg-emerald-950 text-emerald-200 border-emerald-600 font-bold"
                                  : isChosen
                                  ? "bg-red-950 text-red-300 border-red-700"
                                  : "bg-stone-900/60 text-stone-400 border-stone-800"
                                : isChosen
                                ? "bg-[#80182a] text-[#f5e7b2] border-[#d4af37]"
                                : "bg-stone-900/60 text-stone-300 border-stone-800 hover:border-amber-900/60"
                            }`}
                          >
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {isQuizSubmitted && (
                      <p className="text-[11px] text-amber-200 font-serif-ethiopic pt-1 border-t border-stone-900">
                        <span className="font-semibold text-emerald-400">ማብራሪያ፡ </span>
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Submit Button */}
            {!isQuizSubmitted ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(selectedAnswers).length < QUIZ_QUESTIONS.length}
                className="w-full py-3 rounded-xl bg-[#80182a] hover:bg-[#9a1d33] text-amber-100 font-bold text-sm border border-[#d4af37]/40 disabled:opacity-50 transition shadow-lg cursor-pointer"
              >
                ውጤቴን አስላ እና ምስክር ወረቀቴን አውጣ (Submit & Generate Certificate)
              </button>
            ) : (
              <div className="p-4 rounded-xl bg-[#230f14] border border-[#80182a] text-center space-y-1">
                <span className="text-lg font-bold text-[#f5e7b2] font-serif-ethiopic">
                  ውጤትዎ፡ {quizScore} / {QUIZ_QUESTIONS.length} (
                  {Math.round((quizScore / QUIZ_QUESTIONS.length) * 100)}%)
                </span>
                <p className="text-xs text-amber-200 font-serif-ethiopic">
                  እንኳን ደስ አለዎት! ከታች የተዘጋጀውን ይፋዊ ምስክር ወረቀት መመልከትና ማተም ይችላሉ።
                </p>
              </div>
            )}
          </div>

          {/* OFFICIAL ORTHODOX CERTIFICATE (DISPLAYABLE & PRINTABLE) */}
          {isQuizSubmitted && (
            <div className="bg-gradient-to-b from-[#1f1714] via-[#161210] to-[#0d0a09] border-4 border-[#d4af37] rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden text-center font-serif-ethiopic space-y-5">
              {/* Corner Traditional Ornaments */}
              <div className="absolute top-4 left-4 text-[#d4af37] text-2xl">✥</div>
              <div className="absolute top-4 right-4 text-[#d4af37] text-2xl">✥</div>
              <div className="absolute bottom-4 left-4 text-[#d4af37] text-2xl">✥</div>
              <div className="absolute bottom-4 right-4 text-[#d4af37] text-2xl">✥</div>

              {/* Header Crest */}
              <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-tr from-[#80182a] to-[#d4af37] flex items-center justify-center border-2 border-[#f5e7b2] shadow-xl">
                <span className="text-2xl text-amber-100">✝</span>
              </div>

              <div>
                <h3 className="text-xs sm:text-sm font-bold tracking-widest text-amber-400 uppercase">
                  የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የትምህርት ሥርዓት
                </h3>
                <h2 className="text-2xl sm:text-4xl font-bold text-[#f5e7b2] mt-1">
                  የነገረ-መለኮት ትምህርት ምስክር ወረቀት
                </h2>
                <p className="text-xs text-stone-400 tracking-wider mt-0.5">
                  CERTIFICATE OF ORTHODOX THEOLOGICAL EDUCATION
                </p>
              </div>

              <div className="max-w-xl mx-auto my-4 space-y-2">
                <p className="text-xs sm:text-sm text-stone-300">
                  ይህ የምስክር ወረቀት ለተማሪ
                </p>
                <div className="text-xl sm:text-3xl font-bold text-[#f5e7b2] border-b-2 border-[#d4af37]/60 pb-1 inline-block px-8">
                  {studentName}
                </div>
                <p className="text-xs sm:text-sm text-stone-300 pt-2 leading-relaxed">
                  በ<strong className="text-amber-300">"ሊቁ ዮሐንስ አፈወቅ"</strong> የትምህርት መድረክ የ81ዱ መጻሕፍት ቀኖና፣ የተዋሕዶ ክርስቶሎጂ፣ የሰባቱ ምሥጢራትና የቅዱሳን አበው ትምህርት ጥናትን በተሳካ ሁኔታ በማጠናቀቁ/ቋ ተበርክቶለታል/ታል::
                </p>
              </div>

              {/* Score & Honors Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#80182a] text-amber-200 border border-[#d4af37]/60 text-xs font-semibold">
                <Award className="w-4 h-4 text-[#d4af37]" />
                <span>
                  የፈተና ውጤት፡ {quizScore}/{QUIZ_QUESTIONS.length} ({Math.round((quizScore / QUIZ_QUESTIONS.length) * 100)}%) • የበቃ ደቀ መዝሙር
                </span>
              </div>

              {/* Signatures */}
              <div className="pt-8 border-t border-stone-800/80 grid grid-cols-2 gap-6 max-w-lg mx-auto text-center text-xs">
                <div>
                  <div className="font-serif italic text-amber-200 text-sm mb-1 font-bold">
                    ሊቁ ዮሐንስ አፈወቅ
                  </div>
                  <div className="w-32 h-0.5 bg-[#d4af37]/60 mx-auto mb-1" />
                  <span className="text-stone-400 text-[11px]">ኦርቶዶክሳዊ ዲጂታል መምህር</span>
                </div>

                <div>
                  <div className="font-serif italic text-amber-200 text-sm mb-1 font-bold">
                    ዲያቆን ኃይለሚካኤል ተስፋዬ
                  </div>
                  <div className="w-32 h-0.5 bg-[#d4af37]/60 mx-auto mb-1" />
                  <span className="text-stone-400 text-[11px]">Built by Deacon Hailemichael Tesfaye</span>
                </div>
              </div>

              {/* Print Button */}
              <div className="pt-4 flex justify-center">
                <button
                  onClick={handlePrintCertificate}
                  className="px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-200 border border-[#d4af37]/50 text-xs font-medium flex items-center gap-2 shadow-md cursor-pointer transition"
                >
                  <Printer className="w-4 h-4" />
                  <span>ምስክር ወረቀቱን አትም (Print / Save Certificate)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
