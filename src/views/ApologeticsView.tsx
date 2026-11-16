import React, { useState } from "react";
import { Scale, ShieldCheck, Sparkles, Search, Loader2 } from "lucide-react";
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
      "ቅዱስ ዮሐንስ አፈወርቅ - ድርሳን በዮሐንስ ወንጌል ላይ",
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
  const [customTopic, setCustomTopic] = useState("");
  const [customTradition, setCustomTradition] = useState("Protestant");
  const [isComparing, setIsComparing] = useState(false);

  const handleDynamicCompare = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTopic.trim() || isComparing) return;
    setIsComparing(true);
    try {
      const res = await fetch("/api/mcp/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolName: "compare_traditions",
          args: {
            topic: customTopic.trim(),
            comparedTradition: customTradition,
          },
        }),
      });
      const data = await res.json();
      if (data && data.orthodoxPosition) {
        setSelectedTopic({
          id: `custom_${Date.now()}`,
          topicTitle: data.topic || customTopic.trim(),
          comparedTradition: (data.comparedTradition || customTradition) as any,
          orthodoxPosition: data.orthodoxPosition,
          otherPosition: data.otherPosition || "",
          primarySources: Array.isArray(data.primarySources) ? data.primarySources : [],
          scripturalEvidence: data.scripturalEvidence || "",
          historicalContext: data.historicalContext || "",
          similarities: Array.isArray(data.similarities) ? data.similarities : [],
          differences: Array.isArray(data.differences) ? data.differences : [],
          reasonedConclusion: data.reasonedConclusion || "",
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsComparing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Sanctuary Header + Dynamic Comparison Bar */}
      <div className="sanctuary-card rounded-2xl p-6 space-y-4">
        <div>
          <div className="flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-[#80182a]" />
            <h1 className="text-xl sm:text-2xl font-bold text-[#80182a] font-serif-ethiopic">
              የንጽጽር ሥነ-መለኮትና አፖሎጂቲክስ (Christian Apologetics &amp; Comparative Theology)
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 mt-1 font-serif-ethiopic">
            እውነት + ማስረጃ + ምክንያታዊ ውይይት + አክብሮት። ሰዎችን ሳያጠቁ አስተምህሮንና ምንጮችን በቅዱሳት መጻሕፍትና በታሪክ ማስረጃ ማመዛዘን።
          </p>
        </div>

        <form onSubmit={handleDynamicCompare} className="grid grid-cols-1 md:grid-cols-12 gap-2.5 pt-2 border-t border-[#b47614]/15">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder="ሌላ ርእስ ያነጻጽሩ (ምሳሌ፡ ቅዱስ ቍርባን፣ አማላጅነት፣ ጥምቀት)..."
              className="w-full bg-[#faf7f0] border border-[#b47614]/30 rounded-xl pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-stone-900 font-serif-ethiopic focus:outline-none focus:border-[#80182a]"
            />
          </div>
          <div className="md:col-span-3">
            <select
              value={customTradition}
              onChange={(e) => setCustomTradition(e.target.value)}
              className="w-full bg-[#faf7f0] border border-[#b47614]/30 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 font-serif-ethiopic focus:outline-none focus:border-[#80182a]"
            >
              <option value="Protestant">Protestant (ፕሮቴስታንት)</option>
              <option value="Catholic">Catholic (ሮማ ካቶሊክ)</option>
              <option value="Islam">Islam (እስልምና)</option>
              <option value="Judaism">Judaism (ይሁዲነት)</option>
            </select>
          </div>
          <div className="md:col-span-3">
            <button
              type="submit"
              disabled={isComparing || !customTopic.trim()}
              className="w-full px-4 py-2.5 rounded-xl bg-[#80182a] hover:bg-[#580c16] text-white text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              {isComparing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>በመተንተን ላይ...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-200" />
                  <span>አነጻጽር (Compare)</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Comparison Topics Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {APOLOGETICS_DATA.map((t) => {
          const isSelected = selectedTopic.id === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setSelectedTopic(t)}
              className={`p-4 rounded-xl text-left border transition cursor-pointer ${
                isSelected
                  ? "bg-[#80182a] text-white border-[#80182a] shadow-sm font-bold"
                  : "bg-white/95 text-stone-800 border-[#b47614]/25 hover:border-[#80182a]/40 hover:bg-[#faf7f0]"
              }`}
            >
              <span
                className={`text-[11px] font-semibold uppercase tracking-wide block ${
                  isSelected ? "text-amber-200" : "text-[#b47614]"
                }`}
              >
                ተነጻጻሪ ወገን · {t.comparedTradition}
              </span>
              <h3 className="text-xs sm:text-sm font-serif-ethiopic mt-1.5 leading-snug">
                {t.topicTitle}
              </h3>
            </button>
          );
        })}
      </div>

      {/* 8-Part Apologetics Comparison Card */}
      <div className="sanctuary-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="pb-4 border-b border-[#b47614]/20">
          <span className="text-xs text-[#b47614] font-semibold uppercase tracking-wider block">
            ሥነ-መለኮታዊ ንጽጽር ከ {selectedTopic.comparedTradition} ወገን ጋር
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#80182a] font-serif-ethiopic mt-1">
            {selectedTopic.topicTitle}
          </h2>
        </div>

        {/* 1. ORTHODOX POSITION vs 2. OTHER POSITION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#fff8ef] border border-[#80182a]/25 space-y-1.5">
            <span className="text-xs font-bold text-[#80182a] uppercase tracking-wide block font-serif-ethiopic">
              ፩. የኦርቶዶክስ ተዋሕዶ አቋም (Orthodox Position)
            </span>
            <p className="text-xs sm:text-sm text-stone-800 font-serif-ethiopic leading-relaxed">
              {selectedTopic.orthodoxPosition}
            </p>
          </div>

          <div className="sanctuary-subsurface p-4 rounded-xl space-y-1.5">
            <span className="text-xs font-bold text-stone-700 uppercase tracking-wide block font-serif-ethiopic">
              ፪. የተነጻጻሪው ወገን አቋም (Other Position)
            </span>
            <p className="text-xs sm:text-sm text-stone-700 font-serif-ethiopic leading-relaxed">
              {selectedTopic.otherPosition}
            </p>
          </div>
        </div>

        {/* 3. PRIMARY SOURCES & 4. SCRIPTURAL EVIDENCE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="sanctuary-subsurface p-4 rounded-xl space-y-2">
            <span className="text-xs font-bold text-[#b47614] uppercase tracking-wide block font-serif-ethiopic">
              ፫. ቀዳሚ ምንጮች (Primary Sources)
            </span>
            <ul className="text-xs sm:text-sm text-stone-700 space-y-1.5 list-disc pl-4 font-serif-ethiopic">
              {selectedTopic.primarySources.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-700/20 space-y-1.5">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide block font-serif-ethiopic">
              ፬. የመጽሐፍ ቅዱስ ማስረጃ (Scriptural Evidence)
            </span>
            <p className="text-xs sm:text-sm text-stone-800 font-serif-ethiopic leading-relaxed">
              {selectedTopic.scripturalEvidence}
            </p>
          </div>
        </div>

        {/* 5. HISTORICAL CONTEXT */}
        <div className="sanctuary-subsurface p-4 rounded-xl space-y-1.5">
          <span className="text-xs font-bold text-[#80182a] uppercase tracking-wide block font-serif-ethiopic">
            ፭. ታሪካዊ ዳራ (Historical Context)
          </span>
          <p className="text-xs sm:text-sm text-stone-700 font-serif-ethiopic leading-relaxed">
            {selectedTopic.historicalContext}
          </p>
        </div>

        {/* 6. SIMILARITIES vs 7. DIFFERENCES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-700/20 space-y-2">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide block font-serif-ethiopic">
              ፮. የጋራ ነጥቦች (Similarities)
            </span>
            <ul className="text-xs sm:text-sm text-stone-700 space-y-1.5 list-disc pl-4 font-serif-ethiopic">
              {selectedTopic.similarities.map((sim, i) => (
                <li key={i}>{sim}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-amber-50/70 border border-[#b47614]/25 space-y-2">
            <span className="text-xs font-bold text-[#9a5b13] uppercase tracking-wide block font-serif-ethiopic">
              ፯. ልዩነቶች (Differences)
            </span>
            <ul className="text-xs sm:text-sm text-stone-700 space-y-1.5 list-disc pl-4 font-serif-ethiopic">
              {selectedTopic.differences.map((diff, i) => (
                <li key={i}>{diff}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* 8. REASONED CONCLUSION */}
        <div className="p-5 rounded-xl bg-gradient-to-r from-[#fff8ec] via-white to-[#fff6f4] border border-[#b47614]/35 space-y-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#80182a]" />
            <span className="text-xs font-bold text-[#80182a] uppercase tracking-wide font-serif-ethiopic">
              ፰. ምክንያታዊና ፍቅራዊ ማጠቃለያ (Reasoned Conclusion)
            </span>
          </div>
          <p className="text-sm font-serif-ethiopic text-stone-800 leading-relaxed">
            {selectedTopic.reasonedConclusion}
          </p>
        </div>
      </div>
    </div>
  );
};
