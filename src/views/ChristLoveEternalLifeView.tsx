import React, { useState } from "react";
import { Heart, Sparkles, ArrowRight, BookOpen, CheckCircle } from "lucide-react";
import { SupportedLanguage } from "../types";

interface ChristLoveEternalLifeViewProps {
  language: SupportedLanguage;
}

interface JourneyStage {
  step: number;
  title: string;
  titleEnglish: string;
  scripture: string;
  scriptureText: string;
  theology: string;
  patristicQuote: string;
  father: string;
}

const JOURNEY_STAGES: JourneyStage[] = [
  {
    step: 1,
    title: "የእግዚአብሔር ዘላለማዊ ፍቅር",
    titleEnglish: "God's Eternal Love",
    scripture: "1 ዮሐንስ 4:8, 16",
    scriptureText: "እግዚአብሔር ፍቅር ነው፥ በፍቅርም የሚኖር በእግዚአብሔር ይኖራል እግዚአብሔርም በእርሱ ይኖራል።",
    theology: "እግዚአብሔር ዓለምን ከመፍጠሩ በፊት ራሱ ፍቅር ነበረ። የሥላሴ የሦስቱ አካላት ዘላለማዊ ህልውና በፍቅር የተሳሰረ ነው።",
    patristicQuote: "እግዚአብሔር ፍጥረትን የፈጠረው ከፍላጎት ወይም ከጉድለት ሳይሆን ከመጠን በላይ በሆነው በጎነቱና ፍቅሩ ምክንያት ነው።",
    father: "ቅዱስ ጎርጎርዮስ ዘእንዚናንዙ",
  },
  {
    step: 2,
    title: "ፍጥረት",
    titleEnglish: "Creation",
    scripture: "ዘፍጥረት 1:1, 26-27",
    scriptureText: "እግዚአብሔርም አለ፡ ሰውን በመልካችን እንደ ምሳሌአችን እንፍጠር...",
    theology: "ሰው በእግዚአብሔር መልክና አርአያ የተፈጠረ ክቡር ፍጡር ነው፤ ነጻ ፈቃድ፣ የማሰብ ችሎታና የዘላለም ሕይወት ተሰጥቶታል።",
    patristicQuote: "ሰው የፍጥረት ሁሉ ዘውድና የምድራዊው ዓለም ካህን ሆኖ በእግዚአብሔር እጅ ተበጀ።",
    father: "ቅዱስ ባስልዮስ ዘቂሣርያ",
  },
  {
    step: 3,
    title: "የሰው ልጅ ውድቀት",
    titleEnglish: "The Fall",
    scripture: "ዘፍጥረት 3:1-19; ሮሜ 5:12",
    scriptureText: "ስለዚህ ምክንያት ኃጢአት በአንድ ሰው ወደ ዓለም ገባ በኃጢአትም ሞት...",
    theology: "የሰው ልጅ በሰይጣን ተንኰልና በራሱ አለመታዘዝ ከፈጣሪው ተለየ፤ የሞትና የኃጢአት ባርነት በሰው ዘር ላይ ሰለጠነ።",
    patristicQuote: "ሰው ትእዛዝን በማፍረሱ የእግዚአብሔርን ጸጋ ተገፈፈ፤ ሞትም በነፍሱና በሥጋው ነገሠበት።",
    father: "ቅዱስ አትናቴዎስ ሐዋርያዊ",
  },
  {
    step: 4,
    title: "ኪዳናት",
    titleEnglish: "The Covenants",
    scripture: "ዘፍጥረት 9:11; 15:18",
    scriptureText: "ከአንተና ከአንተ በኋላ ከዘርህ ጋር ኪዳኔን አጸናለሁ...",
    theology: "እግዚአብሔር የወደቀውን የሰው ልጅ አልተወውም፤ ከኖኅ፣ ከአብርሃም፣ ከሙሴና ከዳዊት ጋር የሕይወት ኪዳን አደረገ።",
    patristicQuote: "የብሉይ ኪዳን መስዋዕትና ሕግ ወደፊት ለሚመጣው እውነተኛው የመሲሕ መስዋዕት ሞግዚት ነበሩ።",
    father: "ቅዱስ ዮሐንስ አፈወቅ",
  },
  {
    step: 5,
    title: "የተስፋ ቃልና የነቢያት ትንቢት",
    titleEnglish: "Prophetic Promise",
    scripture: "ዘፍጥረት 3:15; ኢሳይያስ 7:14; 9:6",
    scriptureText: "እነሆ፥ ድንግል ትፀንሳለች ወንድ ልጅም ትወልዳለች፥ ስሙንም አማኑኤል ብላ ትጠራዋለች።",
    theology: "እግዚአብሔር የአዳም ዘር በሴቲቱ ዘር (በእመቤታችን በድንግል ማርያም) አማካኝነት እንደሚድን ቃል ገባ፤ ነቢያትም የመሲሑን መምጣት ተነበዩ።",
    patristicQuote: "ነቢያት በሩቅ ሆነው ያዩትንና የተነበዩትን ሐዋርያት በእጃቸው ዳሰሱ፤ በዓይናቸውም አዩ።",
    father: "ቅዱስ ያሬድ ማኅሌታይ",
  },
  {
    step: 6,
    title: "ሥጋዌ (የቃል ሰው መሆን)",
    titleEnglish: "Incarnation",
    scripture: "ዮሐንስ 1:14; ገላትያ 4:4",
    scriptureText: "ቃልም ሥጋ ሆነ፤ ጸጋንና እውነትንም ተሞልቶ በእኛ አደረ...",
    theology: "አምላክ ወልድ የሰውን ባሕርይ ከቅድስት ድንግል ማርያም ያለ ዘርዐ ብእሲ ተዋሐደ። ፍጹም አምላክ ፍጹም ሰው ሆነ።",
    patristicQuote: "እርሱ ሰው የሆነው እኛ በጸጋ መለኮታዊ የሕይወት ተካፋዮች እንድንሆን ነው።",
    father: "ቅዱስ አትናቴዎስ ዘእስክንድርያ",
  },
  {
    step: 7,
    title: "የክርስቶስ አገልግሎትና ትምህርት",
    titleEnglish: "Christ's Ministry & Healing",
    scripture: "ማቴዎስ 4:23; ዮሐንስ 14:6",
    scriptureText: "ኢየሱስም በምኵራቦቻቸው እያስተማረ የመንግሥቱንም ወንጌል እየሰበከ... ይዞር ነበር።",
    theology: "ክርስቶስ የመንግሥተ ሰማያትን ወንጌል አስተማረ፣ ድውያንን ፈወሰ፣ ሙታንን አስነሣ፣ ፍቅርንና ሰማያዊውን የቅድስና መንገድ ገለጠ።",
    patristicQuote: "የክርስቶስ ተአምራት እርሱ የፍጥረት ሁሉ ጌታና ፈጣሪ መሆኑን ይመሰክራሉ።",
    father: "ቅዱስ ቄርሎስ ዘእስክንድርያ",
  },
  {
    step: 8,
    title: "መስቀልና መሥዋዕትነት",
    titleEnglish: "The Cross & Atonement",
    scripture: "1 ጴጥሮስ 2:24; ኢሳይያስ 53:5",
    scriptureText: "እርሱ ራሱ በሥጋው ኃጢአታችንን በእንጨት ላይ ተሸከመ፤ በእርሱም ቍስል እናንተ ተፈወሳችሁ።",
    theology: "ክርስቶስ በፈቃዱ በመስቀል ላይ የፍቅር መስዋዕት ሆኖ ሞተ፤ የኃጢአታችንን የዕዳ ደብዳቤ ቀደደ፤ ሰይጣንንና ሞትን ረገጠ።",
    patristicQuote: "መስቀል የክርስቲያን ኃይል፣ የዲያብሎስ ድል መንሻ፣ እና የሰላማችን ማኅተም ነው።",
    father: "ቅዱስ ዮሐንስ አፈወቅ",
  },
  {
    step: 9,
    title: "ትንሣኤ",
    titleEnglish: "The Glorious Resurrection",
    scripture: "ማቴዎስ 28:6; 1 ቆሮንቶስ 15:20",
    scriptureText: "ክርስቶስ ላንቀላፉት በኩራት ሆኖ ከሙታን ተነሥቶአል። ሞት ሆይ፥ መውጊያህ የት አለ?",
    theology: "በሦስተኛው ቀን በታላቅ ክብርና ሥልጣን ተነሣ፤ መቃብርን ፈታ፤ ለሰው ልጆች ሁሉ የትንሣኤን ተስፋ አበራ።",
    patristicQuote: "ክርስቶስ ተነሥቷል! ሕይወት ሰፍኗል! መቃብር በሙታን ላይ ሥልጣን አጥቷል!",
    father: "ቅዱስ ዮሐንስ አፈወቅ (የትንሣኤ ስብከት)",
  },
  {
    step: 10,
    title: "ንስሐና የኃጢአት ሥርየት",
    titleEnglish: "Repentance & Forgiveness",
    scripture: "የሐዋርያት ሥራ 2:38; 1 ዮሐንስ 1:9",
    scriptureText: "ንስሐ ግቡ፥ ኃጢአታችሁም ይሰረይ ዘንድ እያንዳንዳችሁ በኢየሱስ ክርስቶስ ስም ተጠመቁ...",
    theology: "የመስቀሉ ድኅነት ለእኛ የሚደርሰው በንስሐ፣ በእምነትና በምሥጢራተ ቤተ ክርስቲያን ተሳትፎ አማካኝነት ነው።",
    patristicQuote: "ንስሐ ለኃጢአተኛው ሰው የተዘረጋ የእግዚአብሔር የይቅርታ እጅ ነው።",
    father: "ማር ይስሐቅ ሶርያዊ",
  },
  {
    step: 11,
    title: "በክርስቶስ የሚኖር ሕይወት",
    titleEnglish: "Life in Christ",
    scripture: "ገላትያ 2:20; ቆላስይስ 3:1-4",
    scriptureText: "ከክርስቶስ ጋር ተሰቅያለሁ፤ እኔም አሁን ሕያው ሆኜ አልኖርም ክርስቶስ ግን በእኔ ይኖራል...",
    theology: "በጸሎት፣ በጾም፣ በቅዱስ ቍርባንና በፍቅር ከክርስቶስ ጋር መኖር፤ መንፈሳዊ ፍሬን እያፈሩ ለዓለም ብርሃን መሆን።",
    patristicQuote: "እውነተኛ ክርስቲያን በውስጡ ክርስቶስን ተሸክሞ የሚመላለስ ሕያው ቤተ መቅደስ ነው።",
    father: "ቅዱስ አትናቴዎስ",
  },
  {
    step: 12,
    title: "የሙታን ትንሣኤና ፍርድ",
    titleEnglish: "Resurrection of the Dead",
    scripture: "ዮሐንስ 5:28-29; 1 ተሰሎንቄ 4:16-17",
    scriptureText: "በመቃብር ያሉቱ ሁሉ ድምፁን የሚሰሙበት ሰዓት ይመጣል፤ መልካም ያደረጉ ለሕይወት ትንሣኤ ይወጣሉ...",
    theology: "በዳግም ምጽአት ሙታን ሁሉ ይነሣሉ፤ ጌታችን በክብር ይመጣል፤ እያንዳንዱ እንደ ሥራው ፍርዱን ይቀበላል።",
    patristicQuote: "ሥጋና ነፍስ ዳግም ተዋሕደው በማይፈርስና ዘላለማዊ አካል በእግዚአብሔር ፊት ይቆማሉ።",
    father: "ሃይማኖተ አበው (የኒቅያ አበው)",
  },
  {
    step: 13,
    title: "የዘላለም ሕይወትና የእግዚአብሔር መንግሥት",
    titleEnglish: "Eternal Life & The Kingdom of God",
    scripture: "ዮሐንስ 17:3; ራእይ 21:3-4",
    scriptureText: "እውነተኛ አምላክ ብቻ የሆንህ አንተን የላክኸውንም ኢየሱስ ክርስቶስን ያውቁ ዘንድ ይህች የዘላለም ሕይወት ናት።",
    theology: "ሐዘን፣ ልቅሶ፣ ሕመም፣ ሞት የሌለበት፤ ከቅዱሳንና ከመላእክት ጋር በእግዚአብሔር ፊት በዘላለማዊ ደስታና ፍቅር የመኖር ፍጻሜ።",
    patristicQuote: "ዐይን ያላየችው ጆሮም ያልሰማችው በሰውም ልብ ያልታሰበው እግዚአብሔር ለሚወዱት ያዘጋጀው ዘላለማዊ ክብር ይህ ነው።",
    father: "ቅዱስ ዮሐንስ አፈወቅ",
  },
];

export const ChristLoveEternalLifeView: React.FC<ChristLoveEternalLifeViewProps> = () => {
  const [activeStep, setActiveStep] = useState(1);
  const currentStage = JOURNEY_STAGES.find((s) => s.step === activeStep) || JOURNEY_STAGES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Banner */}
      <div className="bg-[#141110] border border-stone-800 rounded-2xl p-5 shadow-lg">
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-red-500 fill-red-500/20" />
          <h1 className="text-xl sm:text-2xl font-bold text-[#f5e7b2] font-serif-ethiopic">
            የክርስቶስ ፍቅርና የዘላለም ሕይወት የእይታ ጉዞ (Visual Journey)
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-stone-300 mt-1">
          ከእግዚአብሔር ዘላለማዊ ፍቅርና ከፍጥረት ጀምሮ እስከ መስቀሉ መሥዋዕትነት፣ ትንሣኤና የዘላለም መንግሥት ድረስ ያለው 13ቱ የድኅነት ደረጃዎች።
        </p>
      </div>

      {/* 13 Stages Timeline Navigation Bar */}
      <div className="bg-[#141110] border border-stone-800 rounded-2xl p-4 overflow-x-auto scrollbar-none shadow-md">
        <div className="flex items-center gap-2 min-w-max">
          {JOURNEY_STAGES.map((s) => {
            const isCurrent = s.step === activeStep;
            const isPast = s.step < activeStep;
            return (
              <button
                key={s.step}
                onClick={() => setActiveStep(s.step)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-serif-ethiopic transition ${
                  isCurrent
                    ? "bg-[#80182a] text-[#f5e7b2] border border-[#d4af37] font-bold shadow-md"
                    : isPast
                    ? "bg-stone-900/80 text-amber-200/80 border border-amber-900/40"
                    : "bg-stone-950 text-stone-400 border border-stone-800 hover:border-stone-700"
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    isCurrent
                      ? "bg-[#d4af37] text-stone-900"
                      : isPast
                      ? "bg-amber-900 text-amber-200"
                      : "bg-stone-800 text-stone-400"
                  }`}
                >
                  {s.step}
                </span>
                <span className="truncate max-w-[140px]">{s.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Stage Detail Card */}
      <div className="bg-[#181312] border-2 border-[#d4af37]/40 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-800 gap-3">
          <div>
            <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider block">
              የጉዞ ደረጃ {currentStage.step} ከ 13
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#f5e7b2] font-serif-ethiopic mt-1">
              {currentStage.title}
            </h2>
            <span className="text-xs text-stone-400">{currentStage.titleEnglish}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveStep((prev) => Math.max(1, prev - 1))}
              disabled={activeStep === 1}
              className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-300 text-xs border border-stone-700 disabled:opacity-40"
            >
              ቀዳሚ ደረጃ
            </button>
            <button
              onClick={() => setActiveStep((prev) => Math.min(13, prev + 1))}
              disabled={activeStep === 13}
              className="px-4 py-1.5 rounded-lg bg-[#80182a] hover:bg-[#9a1d33] text-amber-100 text-xs font-medium border border-[#d4af37]/40 disabled:opacity-40 flex items-center gap-1"
            >
              <span>ቀጣይ ደረጃ</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Scripture Quote */}
        <div className="p-5 rounded-xl bg-stone-950/80 border border-stone-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#d4af37] font-serif-ethiopic uppercase tracking-wider">
              የቅዱሳት መጻሕፍት ቃል (Scriptural Foundation)
            </span>
            <span className="text-xs text-amber-300 font-medium">
              {currentStage.scripture}
            </span>
          </div>
          <blockquote className="text-base sm:text-lg font-serif-ethiopic text-amber-100 leading-relaxed italic border-l-4 border-[#d4af37] pl-4">
            "{currentStage.scriptureText}"
          </blockquote>
        </div>

        {/* Theological Explanation */}
        <div className="p-5 rounded-xl bg-stone-900/80 border border-stone-800 space-y-2">
          <span className="text-xs font-bold text-amber-300 font-serif-ethiopic uppercase tracking-wider block">
            የሥነ-መለኮት ማብራሪያ (Theological Truth)
          </span>
          <p className="text-sm sm:text-base font-serif-ethiopic text-stone-200 leading-relaxed">
            {currentStage.theology}
          </p>
        </div>

        {/* Patristic Father Testimony */}
        <div className="p-5 rounded-xl bg-[#230f14]/70 border border-[#80182a]/50 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-300 font-serif-ethiopic uppercase tracking-wider">
              የቅዱሳን አበው ምስክርነት (Patristic Testimony)
            </span>
            <span className="text-xs text-[#f5e7b2] font-serif-ethiopic font-semibold">
              {currentStage.father}
            </span>
          </div>
          <p className="text-sm font-serif-ethiopic text-stone-200 italic leading-relaxed">
            "{currentStage.patristicQuote}"
          </p>
        </div>
      </div>
    </div>
  );
};
