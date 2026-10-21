import React, { useState } from "react";
import { Scale, ShieldCheck, BookOpen, AlertCircle, Sparkles, CheckCircle2 } from "lucide-react";
import { SupportedLanguage } from "../types";

interface ApologeticsViewProps {
  language: SupportedLanguage;
}

interface ApologeticsTopic {
  id: string;
  topicTitle: string;
  comparedTradition: "Catholic" | "Protestant" | "Islam" | "Judaism";
  orthodoxPosition: string;
  otherPosition: string;
  primarySources: string[];
  scripturalEvidence: string;
  historicalContext: string;
  similarities: string[];
  differences: string[];
  reasonedConclusion: string;
}

const APOLOGETICS_DATA: ApologeticsTopic[] = [
  {
    id: "christology_chalcedon",
    topicTitle: "ክርስቶሎጂ - ተዋሕዶ ወይስ ሁለት ባሕርይ (Christology: One vs Two Natures)",
    comparedTradition: "Catholic",
    orthodoxPosition:
      "የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የቅዱስ ቄርሎስን 'አሐዱ ባሕርይ ዘቃል ሥጉው' (Mia Physis tou Theou Logou Sesarkomene) ትከተላለች። መለኮትና ትስብእት ያለመለወጥ፣ ያለመቀላቀል፣ ያለመለያየትና ያለመከፋፈል በተዋሕዶ አንድ ሆነዋል።",
    otherPosition:
      "የሮማ ካቶሊክ ቤተ ክርስቲያን በኬልቄዶን ጉባኤ (451 ዓ.ም.) በፖፕ ሊዮ የጦማር ቀኖና መሠረት ክርስቶስ 'በሁለት ባሕርያት' (In duabus naturis / Dyophysitism) ይኖራል ብላ ታምናለች።",
    primarySources: [
      "ቅዱስ ቄርሎስ ዘእስክንድርያ - ድርሳን ወደ ሱክሴሱስ",
      "ሃይማኖተ አበው አንቀጽ 71-72",
      "የኤፌሶን 3ኛው ዓለም አቀፍ ጉባኤ (431 ዓ.ም.)",
    ],
    scripturalEvidence:
      "ዮሐንስ 1:14 ('ቃል ሥጋ ሆነ'); 1 ዮሐንስ 1:1 ('ስለ ሕይወት ቃል በዓይኖቻችን ያየነውን በእጆቻችንም የዳሰስነውን'); ዕብራውያን 13:8።",
    historicalContext:
      "በ451 ዓ.ም. የተካሄደው የኬልቄዶን ጉባኤ በፖለቲካዊና በቋንቋ ልዩነቶች ምክንያት የምስራቅ ኦርየንታል አብያተ ክርስቲያናት (ኢትዮጵያ፣ ግብጽ፣ ሶርያ፣ አርመን፣ ሕንድ) ከአንጾኪያና ከሮም እንዲለያዩ አድርጓል። በዘመናችን በጋራ የክርስቶሎጂ ውይይት ልዩነቱ የቃላት እንጂ የክርስቶስን አምላክነትና ሰውነት የመካድ እንዳልሆነ በይፋ ተረጋግጧል።",
    similarities: [
      "ሁለቱም ወገኖች ክርስቶስ ፍጹም አምላክ ፍጹም ሰው መሆኑን ያምናሉ",
      "ሁለቱም ወገኖች የአርዮስን እና የንስጥሮስን ክህደት ያወግዛሉ",
      "ሁለቱም ወገኖች ድንግል ማርያም ወላዲተ አምላክ (Theotokos) መሆኗን ያረጋግጣሉ",
    ],
    differences: [
      "ኦርቶዶክስ ተዋሕዶ፡ 'ከሁለት ባሕርይ አንድ ባሕርይ' (Mia Physis) ትላለች፤ መለያየትን ለመከላከል",
      "ካቶሊክ፡ 'በሁለት ባሕርይ' (Dyophysis) ትላለች፤ ድብልቅልቅ እንዳይመስል በሚል",
    ],
    reasonedConclusion:
      "የኦርቶዶክስ ተዋሕዶ አቋም በኤፌሶን ጉባኤና በቅዱስ ቄርሎስ ሐዋርያዊ ትምህርት ላይ የጸና፣ የክርስቶስን ፍጹም አንድነት በምሥጢር የሚጠብቅ ጥልቅ ሥነ-መለኮታዊ እውነት ነው። ሰዎችን ሳያጠቁ ልዩነቶችን በሐዋርያዊ ምንጮች መመርመር ተገቢ ነው።",
  },
  {
    id: "sola_scriptura",
    topicTitle: "ቅዱሳት መጻሕፍትና ሐዋርያዊ ትውፊት (Scripture & Holy Tradition)",
    comparedTradition: "Protestant",
    orthodoxPosition:
      "መጽሐፍ ቅዱስና ሐዋርያዊ ትውፊት የአንድ ሳንቲም ሁለት ገጽታዎች ናቸው። መጽሐፍ ቅዱስ የተጻፈው፣ የተሰበሰበውና ቀኖናው የተረጋገጠው በቤተ ክርስቲያን ትውፊት አማካኝነት ነው። ያለ ትውፊት መጽሐፍ ቅዱስን ለግል ትርጓሜ መተው ክፍፍልን ያመጣል።",
    otherPosition:
      "የፕሮቴስታንት አስተምህሮ 'ሶላ ስክሪፕቱራ' (Sola Scriptura - መጽሐፍ ቅዱስ ብቻ) የሚል ሲሆን፤ ትውፊትን፣ የሊቃውንት ድርሳናትንና የቅዱሳን አበው ቀኖናን እንደ ሥልጣን አይቀበልም።",
    primarySources: [
      "2 ተሰሎንቄ 2:15 ('የተማራችሁትን ወግ ያዙ')",
      "1 ጢሞቴዎስ 3:15 ('ቤተ ክርስቲያን የእውነት ዓምድና መሠረት')",
      "ቅዱስ ባስልዮስ ዘቂሣርያ - ስለ መንፈስ ቅዱስ አንቀጽ 27",
    ],
    scripturalEvidence:
      "2 ጴጥሮስ 1:20-21 ('በመጽሐፍ ያለውን ትንቢት ሁሉ ማንም ለገዛ ራሱ ሊተረጉም አልተፈቀደም'); 2 ጴጥሮስ 3:16።",
    historicalContext:
      "በ16ኛው መቶ ክፍለ ዘመን የተነሳው የተሐድሶ እንቅስቃሴ በመካከለኛው ዘመን ምዕራባዊ ሮማ ካቶሊክ ውስጥ የነበሩ የአስተዳደር ብልሹነቶችን ለመቃወም 'መጽሐፍ ቅዱስ ብቻ' የሚል መርህ ይዞ ተነሣ፤ ነገር ግን ጥንታዊቷን የምስራቅ ኦርቶዶክስ ቀኖና ግምት ውስጥ አላስገባም።",
    similarities: [
      "ሁለቱም ወገኖች መጽሐፍ ቅዱስ በእግዚአብሔር መንፈስ የተጻፈ ቅዱስ ቃል መሆኑን ያምናሉ",
      "ሁለቱም ወገኖች ለድኅነት የወንጌልን ቃል መስበክ አስፈላጊ መሆኑን ይቀበላሉ",
    ],
    differences: [
      "ኦርቶዶክስ ተዋሕዶ፡ 81ዱን መጻሕፍትና ሐዋርያዊ ትውፊትን ትቀበላለች",
      "ፕሮቴስታንት፡ 66 መጻሕፍትን ብቻ ይቀበላል፤ ትውፊትን ውድቅ ያደርጋል",
    ],
    reasonedConclusion:
      "መጽሐፍ ቅዱስ የወጣው ከቤተ ክርስቲያን ጉባኤ ስለሆነ፣ መጽሐፉን ከቤተ ክርስቲያን ትውፊት ነጥሎ ማየት ራሱን መጽሐፍ ቅዱስን ከመቃረን ጋር እኩል ነው። የቀደሙትን አበው ትምህርት መከተል የእምነትን ንጽሕና ይጠብቃል።",
  },
  {
    id: "trinity_and_incarnation_islam",
    topicTitle: "ሥላሴና የክርስቶስ አምላክነት (Trinity & Divinity of Christ)",
    comparedTradition: "Islam",
    orthodoxPosition:
      "እግዚአብሔር አንድ አምላክ ነው፤ በሦስት አካላት (አብ፣ ወልድ፣ መንፈስ ቅዱስ) በዘላለም ፍቅርና ህልውና ይኖራል። ኢየሱስ ክርስቶስ ነቢይ ብቻ ሳይሆን እግዚአብሔር ወልድ ሰው ሆኖ የዳንንበት ፈጣሪያችን ነው።",
    otherPosition:
      "እስልምና 'ተውሒድ' (ፍጹም አሐዳዊነት) ያምናል፤ ኢየሱስ (ዒሳ) የእግዚአብሔር መልእክተኛና ነቢይ እንጂ አምላክ ወይም የእግዚአብሔር ልጅ አይደለም፤ አልተሰቀለምም ብሎ ያስተምራል።",
    primarySources: [
      "ማቴዎስ 28:19; ዮሐንስ 1:1, 14",
      "የኒቅያ ጉባኤ (325 ዓ.ም.)",
      "ቅዱስ ዮሐንስ አፈወቅ - ድርሳን በዮሐንስ ወንጌል ላይ",
    ],
    scripturalEvidence:
      "ቆላስይስ 2:9 ('የመለኮት ሙላት ሁሉ በሰውነት ተገልጦ በእርሱ ይኖራልና'); ዮሐንስ 10:30 ('እኔና አብ አንድ ነን'); 1 ዮሐንስ 5:20።",
    historicalContext:
      "በ7ኛው መቶ ክፍለ ዘመን በአረቢያ ምድር እስልምና ሲነሳ በአካባቢው የነበሩ የኑፋቄ ቡድኖች (እንደ ኮሊሪዲያን ያሉ ማርያምን አምላክ የሚያደርጉ) ስለ ሥላሴ የተዛባ ምስል ፈጥረው ነበር። ክርስትና ግን ማርያም ፍጡር መሆኗንና ሥላሴ አንድ አምላክ መሆናቸውን ያምናል።",
    similarities: [
      "ሁለቱም ወገኖች ዓለም በፈጣሪ መፈጠሩን ያምናሉ",
      "ሁለቱም ወገኖች የድንግል ማርያምን ንጽሕናና ተአምራዊ ፅንስ ያረጋግጣሉ",
      "የመጨረሻውን የፍርድ ቀንና የሙታን ትንሣኤ ይቀበላሉ",
    ],
    differences: [
      "ኦርቶዶክስ ተዋሕዶ፡ ክርስቶስ አምላክ ነው፣ ተሰቅሎ ሞቶ ተነሥቷል፣ ለሰው ልጆች ቤዛ ሆኗል",
      "እስልምና፡ ክርስቶስ ነቢይ ነው፣ አልተሰቀለም፣ ሥላሴን አይደግፍም",
    ],
    reasonedConclusion:
      "ክርስትና የሚያስተምረው ሦስት አማልክትን ሳይሆን አሐዱ አምላክን ነው። ክርስቶስ የመጣው የሰውን ባሕርይ በመስቀሉ ሞትና በትንሣኤው ለማዳን በመሆኑ፤ ክርስትና በፍቅርና በምክንያታዊ ማስረጃ እውነቱን ይመሰክራል።",
  },
];

export const ApologeticsView: React.FC<ApologeticsViewProps> = () => {
  const [selectedTopic, setSelectedTopic] = useState<ApologeticsTopic>(APOLOGETICS_DATA[0]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Banner */}
      <div className="bg-[#141110] border border-stone-800 rounded-2xl p-5 shadow-lg">
        <div className="flex items-center gap-2">
          <Scale className="w-5 h-5 text-[#d4af37]" />
          <h1 className="text-xl sm:text-2xl font-bold text-[#f5e7b2] font-serif-ethiopic">
            የንጽጽር ሥነ-መለኮትና አፖሎጂቲክስ (Christian Apologetics & Comparative Theology)
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-stone-300 mt-1">
          እውነት + ማስረጃ + ምክንያታዊ ውይይት + አክብሮት። ሰዎችን ሳያጠቁ አስተምህሮንና ምንጮችን በቅዱሳት መጻሕፍትና በታሪክ ማስረጃ ማመዛዘን።
        </p>
      </div>

      {/* Comparison Topics Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {APOLOGETICS_DATA.map((t) => {
          const isSelected = selectedTopic.id === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setSelectedTopic(t)}
              className={`p-3.5 rounded-xl text-left border transition ${
                isSelected
                  ? "bg-[#80182a] text-[#f5e7b2] border-[#d4af37] shadow-lg font-bold"
                  : "bg-[#141110] text-stone-300 border-stone-800 hover:border-amber-900/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] px-2 py-0.5 rounded bg-stone-900 text-amber-200 border border-stone-800">
                  ተነጻጻሪ፡ {t.comparedTradition}
                </span>
              </div>
              <h3 className="text-xs sm:text-sm font-serif-ethiopic mt-2 leading-snug">
                {t.topicTitle}
              </h3>
            </button>
          );
        })}
      </div>

      {/* 9-Part Mandatory Apologetics Comparison Structure Card */}
      <div className="bg-[#181312] border-2 border-[#d4af37]/40 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="pb-3 border-b border-stone-800">
          <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider block">
            ሥነ-መለኮታዊ ንጽጽር ከ {selectedTopic.comparedTradition} ወገን ጋር
          </span>
          <h2 className="text-2xl font-bold text-[#f5e7b2] font-serif-ethiopic mt-1">
            {selectedTopic.topicTitle}
          </h2>
        </div>

        {/* 1. ORTHODOX POSITION vs 2. OTHER POSITION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#220d13] border border-[#80182a] space-y-1.5">
            <span className="text-xs font-bold text-amber-300 uppercase tracking-wide block font-serif-ethiopic">
              ፩. የኦርቶዶክስ ተዋሕዶ አቋም (ORTHODOX POSITION)
            </span>
            <p className="text-xs sm:text-sm text-stone-200 font-serif-ethiopic leading-relaxed">
              {selectedTopic.orthodoxPosition}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-stone-900/80 border border-stone-800 space-y-1.5">
            <span className="text-xs font-bold text-stone-300 uppercase tracking-wide block font-serif-ethiopic">
              ፪. የተነጻጻሪው ወገን አቋም (OTHER POSITION)
            </span>
            <p className="text-xs sm:text-sm text-stone-300 font-serif-ethiopic leading-relaxed">
              {selectedTopic.otherPosition}
            </p>
          </div>
        </div>

        {/* 3. PRIMARY SOURCES & 4. SCRIPTURAL EVIDENCE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-stone-950/80 border border-stone-800 space-y-2">
            <span className="text-xs font-bold text-[#d4af37] uppercase tracking-wide block font-serif-ethiopic">
              ፫. ቀዳሚ ምንጮች (PRIMARY SOURCES)
            </span>
            <ul className="text-xs text-stone-300 space-y-1 list-disc pl-4 font-serif-ethiopic">
              {selectedTopic.primarySources.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-stone-950/80 border border-stone-800 space-y-1.5">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wide block font-serif-ethiopic">
              ፬. የመጽሐፍ ቅዱስ ማስረጃ (SCRIPTURAL EVIDENCE)
            </span>
            <p className="text-xs text-stone-200 font-serif-ethiopic leading-relaxed">
              {selectedTopic.scripturalEvidence}
            </p>
          </div>
        </div>

        {/* 5. HISTORICAL CONTEXT */}
        <div className="p-4 rounded-xl bg-stone-900/80 border border-stone-800 space-y-1.5">
          <span className="text-xs font-bold text-amber-200 uppercase tracking-wide block font-serif-ethiopic">
            ፭. ታሪካዊ ዳራ (HISTORICAL CONTEXT)
          </span>
          <p className="text-xs sm:text-sm text-stone-300 font-serif-ethiopic leading-relaxed">
            {selectedTopic.historicalContext}
          </p>
        </div>

        {/* 6. SIMILARITIES vs 7. DIFFERENCES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#141b14] border border-emerald-900/50 space-y-2">
            <span className="text-xs font-bold text-emerald-300 uppercase tracking-wide block font-serif-ethiopic">
              ፮. የጋራ ነጥቦች (SIMILARITIES)
            </span>
            <ul className="text-xs text-stone-300 space-y-1 list-disc pl-4 font-serif-ethiopic">
              {selectedTopic.similarities.map((sim, i) => (
                <li key={i}>{sim}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-[#201414] border border-amber-900/50 space-y-2">
            <span className="text-xs font-bold text-amber-300 uppercase tracking-wide block font-serif-ethiopic">
              ፯. ልዩነቶች (DIFFERENCES)
            </span>
            <ul className="text-xs text-stone-300 space-y-1 list-disc pl-4 font-serif-ethiopic">
              {selectedTopic.differences.map((diff, i) => (
                <li key={i}>{diff}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* 8. REASONED CONCLUSION */}
        <div className="p-5 rounded-xl bg-gradient-to-r from-[#2a1017] to-[#181110] border-2 border-[#d4af37]/60 shadow-xl space-y-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-300" />
            <span className="text-xs font-bold text-amber-300 uppercase tracking-wide font-serif-ethiopic">
              ፰. ምክንያታዊና ፍቅራዊ ማጠቃለያ (REASONED CONCLUSION)
            </span>
          </div>
          <p className="text-sm font-serif-ethiopic text-amber-100 leading-relaxed">
            {selectedTopic.reasonedConclusion}
          </p>
        </div>
      </div>
    </div>
  );
};
