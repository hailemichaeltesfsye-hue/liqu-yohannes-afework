import React, { useState } from "react";
import { Compass, Sparkles } from "lucide-react";
import { SupportedLanguage } from "../types";

interface ChristianEthicsViewProps {
  language: SupportedLanguage;
}

interface EthicsTopic {
  id: string;
  name: string;
  nameEnglish: string;
  category: "Spiritual Virtues" | "Personal Integrity" | "Relationships & Family" | "Society & Modern Life";
  biblicalPrinciple: string;
  biblicalPassage: string;
  churchTeaching: string;
  patristicSource: string;
  explanation: string;
  realLifeExample: string;
  practicalApplication: string;
  reflectionQuestion: string;
}

const ETHICS_TOPICS: EthicsTopic[] = [
  {
    id: "forgiveness",
    name: "ይቅርታና ምሕረት",
    nameEnglish: "Forgiveness & Mercy",
    category: "Spiritual Virtues",
    biblicalPrinciple:
      "ለሰዎች ኃጢአታቸውን ይቅር ብትሉ፥ የሰማዩ አባታችሁ እናንተን ደግሞ ይቅር ይላችኋል፤ ለሰዎች ግን ኃጢአታቸውን ይቅር ባትሉ፥ አባታችሁም ኃጢአታችሁን ይቅር አይላችሁም።",
    biblicalPassage: "ማቴዎስ 6:14-15",
    churchTeaching:
      "ሊቁ ቅዱስ ዮሐንስ አፈወርቅ እንዳስተማረው፡ በልቡ ቂም ይዞ ወደ ጸሎትና ወደ ቅዱስ ቍርባን የሚቀርብ ሰው መሥዋዕቱ ተቀባይነት የለውም። ይቅርታ የበደልን ዕዳ መደምሰስ ብቻ ሳይሆን የክርስቶስን የመስቀል ፍቅር መካፈል ነው።",
    patristicSource: "ቅዱስ ዮሐንስ አፈወርቅ - ድርሳን 19 በማቴዎስ ወንጌል ላይ",
    explanation:
      "ይቅርታ ማለት በደል አልተፈጸመም ማለት አይደለም፤ ነገር ግን የበደለን ሰው የበቀል ባሪያ ላለመሆንና በእግዚአብሔር ፍርድ ሥር አሳልፎ በመስጠት ነፍስን በሰላም መጠበቅ ነው።",
    realLifeExample:
      "አንድ የሥራ ባልደረባህ በማይገባ ሁኔታ ቢሰድብህ ወይም ስምህን ቢያጠፋ፣ መልሰህ በክፋት ሳትበቀል ነገር ግን በቅንነትና በሰላም አነጋግረህ ከልብ ይቅር ማለት።",
    practicalApplication:
      "1. ዛሬ የበደሉህን ሰዎች ስም በጸሎት አስብ። 2. ከልብህ የመበቀልን ፍላጎት አውጣ። 3. ከተቻለ እርቅ ለመፍጠር የመጀመሪያውን እርምጃ ውሰድ።",
    reflectionQuestion:
      "እግዚአብሔር እኔን የይቅርታው ባለጸጋ እንዳደረገኝ መጠን፥ እኔ ዛሬ ይቅር ማለት ያቃተኝ ማንን ነው?",
  },
  {
    id: "humility",
    name: "ትሕትናና ራስን ዝቅ ማድረግ",
    nameEnglish: "Humility",
    category: "Spiritual Virtues",
    biblicalPrinciple:
      "እግዚአብሔር ትዕቢተኞችን ይቃወማል፥ ለትሑታን ግን ጸጋን ይሰጣል። እንግዲህ በጊዜው ከፍ እንዲያደርጋችሁ ከኃይለኛው ከእግዚአብሔር እጅ በታች ራሳችሁን አዋርዱ።",
    biblicalPassage: "1 ጴጥሮስ 5:5-6",
    churchTeaching:
      "ማር ይስሐቅ እንዳስተማረው፡ 'ትሕትና የመለኮት ልብስ ናት።' ክርስቶስ የደቀመዛሙርቱን እግር በማጠብ ያሳየው የአገልጋይነት ሞዴል ለሁሉም ክርስቲያኖች መመሪያ ነው።",
    patristicSource: "ማር ይስሐቅ ሶርያዊ - መጽሐፈ መነኮሳት",
    explanation:
      "ትሕትና ራስን መናቅ ሳይሆን እውነተኛ ማንነትን ማወቅ ነው—ያለን መልካም ነገር ሁሉ ከእግዚአብሔር የተሰጠ ጸጋ መሆኑን መረዳትና ሌሎችን ከራስ ማስበለጥ ነው።",
    realLifeExample:
      "በትምህርትህ ወይም በሥራ ቦታህ የላቀ ውጤት ስታመጣ በትዕቢት ከመታበይ ይልቅ ለእግዚአብሔር ክብር ሰጥተህ የተቸገሩትን ባልንጀሮችህን ማገዝ።",
    practicalApplication:
      "1. በማንኛውም ውዳሴ ጊዜ ምስጋናውን ወደ እግዚአብሔር መልስ። 2. ዝቅተኛ የሚባሉ አገልግሎቶችን በደስታ ፈጽም። 3. ሌሎችን በትዕግሥት አድምጥ።",
    reflectionQuestion: "እኔ ሰዎችን የማገለግለው ለስሜ ዝና ነው ወይስ ለክርስቶስ ፍቅር?",
  },
  {
    id: "technology_social_media",
    name: "ቴክኖሎጂ እና ማኅበራዊ ሚዲያ",
    nameEnglish: "Technology & Social Media",
    category: "Society & Modern Life",
    biblicalPrinciple:
      "ሁሉ ተፈቅዶልኛል፥ ሁሉ ግን አይጠቅምም። ሁሉ ተፈቅዶልኛል፥ በእኔ ላይ ግን አንዳች አይሠለጥንብኝም። የሰማችሁትን ሁሉ ለሌሎች በጎ ለማነጽ ተጠቀሙበት።",
    biblicalPassage: "1 ቆሮንቶስ 6:12; ኤፌሶን 4:29",
    churchTeaching:
      "ቤተ ክርስቲያን ቴክኖሎጂን እንደ ፈጣሪ የጥበብ ስጦታ ትቀበላለች፤ ነገር ግን ማኅበራዊ ሚዲያ ለሐሜት፣ ለጥላቻ ንግግር፣ ለዝሙትና ለሱስ መሣሪያ ሲሆን ያወግዛል። የመረጃ ንጽሕና እንደ ሥጋ ንጽሕና አስፈላጊ ነው።",
    patristicSource: "የቅዱስ ሲኖዶስ መመሪያ እና የሃይማኖተ አበው ቀኖና",
    explanation:
      "ዲጂታል ዓለም የክርስቲያን ምስክርነት መስክ ነው። የምናጋራው ጽሑፍ፣ ቪዲዮና አስተያየት ሰላምን፣ እውነትንና ፍቅርን የሚያሰፍን መሆን ይገባዋል።",
    realLifeExample:
      "በማኅበራዊ ሚዲያ ላይ ያልተረጋገጠ መረጃ ወይም የሰውን ክብር የሚያጎድፍ ነገር ሲሰራጭ ሳያረጋግጡ ባለማጋራት (Share ባለማድረግ) እና በክርስቲያናዊ ጨዋነት መመለስ።",
    practicalApplication:
      "1. በማኅበራዊ ሚዲያ የምታጠፋውን ሰዓት ገድበህ ለጸሎትና ለመጽሐፍ ቅዱስ ንባብ ጊዜ ስጥ። 2. የስድብና የጥላቻ ገጾችን አትከተል። 3. እውነትንና ፍቅርን ብቻ አስፋፋ።",
    reflectionQuestion: "የእኔ የኦንላይን ገጽታ የክርስቶስን ቅድስናና ፍቅር ያንጸባርቃል?",
  },
  {
    id: "family_reconciliation",
    name: "የቤተሰብ ፍቅርና ሰላም",
    nameEnglish: "Family & Reconciliation",
    category: "Relationships & Family",
    biblicalPrinciple:
      "ፍቅር ይታገሣል፥ ቸርነትንም ያደርጋል፤ ፍቅር አይቀናም፤ ፍቅር አይመካም፥ አይታበይም፤ የማይገባውን አያደርግም፥ የራሱንም አይፈልግም፥ አይበሳጭም፥ በደልን አይቆጥርም።",
    biblicalPassage: "1 ቆሮንቶስ 13:4-5; ኤፌሶን 5:21-33",
    churchTeaching:
      "የክርስቲያን ቤተሰብ 'ትንሿ ቤተ ክርስቲያን' ናት። ባልና ሚስት፣ ወላጆችና ልጆች በመከባበር፣ በጸሎትና በጋራ መንፈሳዊ ጉዞ መተሳሰር አለባቸው።",
    patristicSource: "ቅዱስ ዮሐንስ አፈወርቅ - በኤፌሶን መልእክት ማብራሪያ (ስለ ጋብቻ ክብር)",
    explanation:
      "በቤተሰብ ውስጥ የሚፈጠሩ አለመግባባቶች በጸሎት፣ በውይይትና በይቅርታ መፈታት አለባቸው እንጂ በቁጣና በግትርነት መታመስ የለባቸውም።",
    realLifeExample:
      "በትዳር ጓደኞች ወይም በወላጅና በልጅ መካከል ቅሬታ ሲፈጠር ፀሐይ ሳትጠልቅ ይቅርታ ተባብሎ በጋራ ጸሎት ማደር።",
    practicalApplication:
      "1. በየቀኑ በቤተሰብ የጋራ ጸሎት አድርጉ። 2. ወላጆች ልጆቻቸውን በቃለ እግዚአብሔር አሳድጉ። 3. በትዕግሥት ተደማመጡ።",
    reflectionQuestion: "በቤተሰቤ ውስጥ የክርስቶስ ሰላም እንዲነግሥ እኔ ዛሬ ምን መስዋዕትነት ልክፈል?",
  },
  {
    id: "work_integrity",
    name: "በሥራና በትምህርት ታማኝነት",
    nameEnglish: "Integrity in Work & Education",
    category: "Personal Integrity",
    biblicalPrinciple:
      "የምታደርጉትን ሁሉ ለሰው ሳይሆን ለጌታ እንደምታደርጉት በትጋት አድርጉት፤ ከጌታ የርስትን ብድራት እንድትቀበሉ ታውቃላችሁና፤ የምታገለግሉት ጌታ ክርስቶስን ነውና።",
    biblicalPassage: "ቆላስይስ 3:23-24",
    churchTeaching:
      "ሥራ እግዚአብሔር ለሰው ልጅ የሰጠው ክቡር ኃላፊነት ነው። ማጭበርበር፣ ጉቦ፣ ስርቆትና ማስታመም በኦርቶዶክሳዊ ቀኖና በጥብቅ የተወገዘ ኃጢአት ነው።",
    patristicSource: "ፍትሐ ነገሥት - አንቀጽ 24 (ስለ ፍትሕና ታማኝነት)",
    explanation:
      "ክርስቲያን በሥራውና በትምህርቱ ቦታ የሚያሳየው ጥራት፣ ታማኝነትና ትጋት የስብከቱ ዋና አካል ነው።",
    realLifeExample:
      "በፈተና ወቅት ኩረጃን ባለመጠቀም ወይም በሥራ ቦታ ጉቦና ማጭበርበርን በድፍረት እምቢ በማለት በንጽሕና መሥራት።",
    practicalApplication:
      "1. የሰዓት አጠቃቀምህን አክብር። 2. እጅህ ከጉቦና ከማጭበርበር የጸዳ ይሁን። 3. ጥራት ያለው ሥራ አበርክት።",
    reflectionQuestion: "እኔ በሥራዬና በትምህርቴ ክርስቶስን እያስመሰገንኩ ነው ወይስ እያሰደብኩ?",
  },
];

export const ChristianEthicsView: React.FC<ChristianEthicsViewProps> = () => {
  const [selectedTopic, setSelectedTopic] = useState<EthicsTopic>(ETHICS_TOPICS[0]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Unified Brana Sanctuary Header */}
      <div className="sanctuary-card rounded-2xl p-6">
        <div className="flex items-center gap-2.5">
          <Compass className="w-5 h-5 text-[#80182a]" />
          <h1 className="text-xl sm:text-2xl font-bold text-[#80182a] font-serif-ethiopic">
            ክርስትናዊ አኗኗርና ሥነ-ምግባር (Christian Life &amp; Ethics)
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-stone-600 mt-1 font-serif-ethiopic">
          በስድስቱ ደረጃዎች የተዋቀረ ትምህርት፡ መጽሐፍ ቅዱሳዊ መርህ → የቤተ ክርስቲያን ትምህርት → ማብራሪያ → የእውነተኛ ሕይወት ምሳሌ → ተግባራዊ አተገባበር → ማስተንተኛ ጥያቄ።
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Topic Selector List */}
        <div className="lg:col-span-4 space-y-2.5">
          <span className="text-xs font-bold text-[#80182a] block px-1 font-serif-ethiopic">
            የትምህርት አርእስት ይምረጡ፡
          </span>
          {ETHICS_TOPICS.map((topic) => {
            const isSelected = selectedTopic.id === topic.id;
            return (
              <button
                key={topic.id}
                onClick={() => setSelectedTopic(topic)}
                className={`w-full text-left p-4 rounded-xl border transition flex items-center justify-between gap-2 cursor-pointer ${
                  isSelected
                    ? "bg-[#80182a] text-white border-[#80182a] shadow-sm font-bold"
                    : "bg-white/95 text-stone-800 border-[#b47614]/25 hover:border-[#80182a]/40 hover:bg-[#faf7f0]"
                }`}
              >
                <div className="min-w-0">
                  <h3 className="text-sm font-bold font-serif-ethiopic truncate">{topic.name}</h3>
                  <span
                    className={`text-[11px] block mt-0.5 truncate ${
                      isSelected ? "text-amber-100" : "text-stone-500"
                    }`}
                  >
                    {topic.nameEnglish}
                  </span>
                </div>
                <span
                  className={`text-[10px] font-semibold shrink-0 uppercase tracking-wide ${
                    isSelected ? "text-amber-200" : "text-[#b47614]"
                  }`}
                >
                  {topic.category.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Detail 6-Step Breakdown */}
        <div className="lg:col-span-8">
          <div className="sanctuary-card rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between pb-3.5 border-b border-[#b47614]/20">
              <div>
                <span className="text-xs text-[#b47614] font-semibold uppercase tracking-wider block">
                  {selectedTopic.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#80182a] font-serif-ethiopic mt-0.5">
                  {selectedTopic.name} ({selectedTopic.nameEnglish})
                </h2>
              </div>
              <span className="w-8 h-8 rounded-full bg-[#80182a] text-amber-100 flex items-center justify-center font-bold text-sm shrink-0">
                ✝
              </span>
            </div>

            {/* STEP 1: BIBLICAL PRINCIPLE */}
            <div className="sanctuary-subsurface p-4 rounded-xl space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#80182a] font-serif-ethiopic uppercase tracking-wide">
                  ፩. መጽሐፍ ቅዱሳዊ መርህ (Biblical Principle)
                </span>
                <span className="text-xs text-[#b47614] font-semibold">
                  {selectedTopic.biblicalPassage}
                </span>
              </div>
              <blockquote className="text-sm sm:text-base font-serif-ethiopic text-stone-800 italic leading-relaxed">
                “{selectedTopic.biblicalPrinciple}”
              </blockquote>
            </div>

            {/* STEP 2: CHURCH TEACHING */}
            <div className="p-4 rounded-xl bg-[#fff8ef] border border-[#80182a]/20 space-y-1.5">
              <span className="text-xs font-bold text-[#80182a] font-serif-ethiopic uppercase tracking-wide block">
                ፪. የቤተ ክርስቲያንና የሊቃውንት ትምህርት (Church Teaching)
              </span>
              <p className="text-sm font-serif-ethiopic text-stone-800 leading-relaxed">
                {selectedTopic.churchTeaching}
              </p>
              <span className="text-[11px] text-[#b47614] font-medium pt-1 block italic">
                ምንጭ፡ {selectedTopic.patristicSource}
              </span>
            </div>

            {/* STEP 3: EXPLANATION */}
            <div className="sanctuary-subsurface p-4 rounded-xl space-y-1.5">
              <span className="text-xs font-bold text-[#80182a] font-serif-ethiopic uppercase tracking-wide block">
                ፫. ጥልቅ ማብራሪያ (Explanation)
              </span>
              <p className="text-sm font-serif-ethiopic text-stone-700 leading-relaxed">
                {selectedTopic.explanation}
              </p>
            </div>

            {/* STEP 4: REAL-LIFE EXAMPLE */}
            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-700/20 space-y-1.5">
              <span className="text-xs font-bold text-emerald-800 font-serif-ethiopic uppercase tracking-wide block">
                ፬. የእውነተኛ ሕይወት ምሳሌ (Real-Life Example)
              </span>
              <p className="text-sm font-serif-ethiopic text-stone-800 leading-relaxed">
                {selectedTopic.realLifeExample}
              </p>
            </div>

            {/* STEP 5: PRACTICAL APPLICATION */}
            <div className="p-4 rounded-xl bg-amber-50/70 border border-[#b47614]/25 space-y-1.5">
              <span className="text-xs font-bold text-[#9a5b13] font-serif-ethiopic uppercase tracking-wide block">
                ፭. ተግባራዊ አተገባበር (Practical Application)
              </span>
              <p className="text-sm font-serif-ethiopic text-stone-800 leading-relaxed">
                {selectedTopic.practicalApplication}
              </p>
            </div>

            {/* STEP 6: REFLECTION */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-[#fff8ec] via-white to-[#fff6f4] border border-[#b47614]/35 space-y-1.5">
              <span className="text-xs font-bold text-[#80182a] font-serif-ethiopic uppercase tracking-wide flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#b47614]" />
                <span>፮. መንፈሳዊ ማስተንተኛ (Reflection Question)</span>
              </span>
              <p className="text-sm font-serif-ethiopic text-stone-800 font-medium leading-relaxed italic">
                “{selectedTopic.reflectionQuestion}”
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
