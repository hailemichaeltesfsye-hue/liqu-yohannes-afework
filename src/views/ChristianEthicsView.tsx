import React, { useState } from "react";
import {
  Compass,
  Heart,
  Shield,
  Users,
  Briefcase,
  Share2,
  Sparkles,
  CheckCircle2,
  HelpCircle,
} from "lucide-react";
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
    biblicalPrinciple: "ለሰዎች ኃጢአታቸውን ይቅር ብትሉ፥ የሰማዩ አባታችሁ እናንተን ደግሞ ይቅር ይላችኋል፤ ለሰዎች ግን ኃጢአታቸውን ይቅር ባትሉ፥ አባታችሁም ኃጢአታችሁን ይቅር አይላችሁም።",
    biblicalPassage: "ማቴዎስ 6:14-15",
    churchTeaching: "ሊቁ ቅዱስ ዮሐንስ አፈወቅ እንዳስተማረው፡ በልቡ ቂም ይዞ ወደ ጸሎትና ወደ ቅዱስ ቍርባን የሚቀርብ ሰው መሥዋዕቱ ተቀባይነት የለውም። ይቅርታ የበደልን ዕዳ መደምሰስ ብቻ ሳይሆን የክርስቶስን የመስቀል ፍቅር መካፈል ነው።",
    patristicSource: "ቅዱስ ዮሐንስ አፈወቅ - ድርሳን 19 በማቴዎስ ወንጌል ላይ",
    explanation: "ይቅርታ ማለት በደል አልተፈጸመም ማለት አይደለም፤ ነገር ግን የበደለን ሰው የበቀል ባሪያ ላለመሆንና በእግዚአብሔር ፍርድ ሥር አሳልፎ በመስጠት ነፍስን በሰላም መጠበቅ ነው።",
    realLifeExample: "አንድ የሥራ ባልደረባህ በማይገባ ሁኔታ ቢሰድብህ ወይም ስምህን ቢያጠፋ፣ መልሰህ በክፋት ሳትበቀል ነገር ግን በቅንነትና በሰላም አነጋግረህ ከልብ ይቅር ማለት።",
    practicalApplication: "1. ዛሬ የበደሉህን ሰዎች ስም በጸሎት አስብ። 2. ከልብህ የመበቀልን ፍላጎት አውጣ። 3. ከተቻለ እርቅ ለመፍጠር የመጀመሪያውን እርምጃ ውሰድ።",
    reflectionQuestion: "እግዚአብሔር እኔን የይቅርታው ባለጸጋ እንዳደረገኝ መጠን፥ እኔ ዛሬ ይቅር ማለት ያቃተኝ ማንን ነው?",
  },
  {
    id: "humility",
    name: "ትሕትናና ራስን ዝቅ ማድረግ",
    nameEnglish: "Humility",
    category: "Spiritual Virtues",
    biblicalPrinciple: "እግዚአብሔር ትዕቢተኞችን ይቃወማል፥ ለትሑታን ግን ጸጋን ይሰጣል። እንግዲህ በጊዜው ከፍ እንዲያደርጋችሁ ከኃይለኛው ከእግዚአብሔር እጅ በታች ራሳችሁን አዋርዱ።",
    biblicalPassage: "1 ጴጥሮስ 5:5-6",
    churchTeaching: "ማር ይስሐቅ እንዳስተማረው፡ 'ትሕትና የመለኮት ልብስ ናት።' ክርስቶስ የደቀመዛሙርቱን እግር በማጠብ ያሳየው የአገልጋይነት ሞዴል ለሁሉም ክርስቲያኖች መመሪያ ነው።",
    patristicSource: "ማር ይስሐቅ ሶርያዊ - መጽሐፈ መነኮሳት",
    explanation: "ትሕትና ራስን መናቅ ሳይሆን እውነተኛ ማንነትን ማወቅ ነው—ያለን መልካም ነገር ሁሉ ከእግዚአብሔር የተሰጠ ጸጋ መሆኑን መረዳትና ሌሎችን ከራስ ማስበለጥ ነው።",
    realLifeExample: "በትምህርትህ ወይም በሥራ ቦታህ የላቀ ውጤት ስታመጣ በትዕቢት ከመታበይ ይልቅ ለእግዚአብሔር ክብር ሰጥተህ የተቸገሩትን ባልንጀሮችህን ማገዝ።",
    practicalApplication: "1. በማንኛውም ውዳሴ ጊዜ ምስጋናውን ወደ እግዚአብሔር መልስ። 2. ዝቅተኛ የሚባሉ አገልግሎቶችን በደስታ ፈጽም። 3. ሌሎችን በትዕግሥት አድምጥ።",
    reflectionQuestion: "እኔ ሰዎችን የማገለግለው ለስሜ ዝና ነው ወይስ ለክርስቶስ ፍቅር?",
  },
  {
    id: "technology_social_media",
    name: "ቴክኖሎጂ እና ማኅበራዊ ሚዲያ",
    nameEnglish: "Technology & Social Media",
    category: "Society & Modern Life",
    biblicalPrinciple: "ሁሉ ተፈቅዶልኛል፥ ሁሉ ግን አይጠቅምም። ሁሉ ተፈቅዶልኛል፥ በእኔ ላይ ግን አንዳች አይሠለጥንብኝም። የሰማችሁትን ሁሉ ለሌሎች በጎ ለማነጽ ተጠቀሙበት።",
    biblicalPassage: "1 ቆሮንቶስ 6:12; ኤፌሶን 4:29",
    churchTeaching: "ቤተ ክርስቲያን ቴክኖሎጂን እንደ ፈጣሪ የጥበብ ስጦታ ትቀበላለች፤ ነገር ግን ማኅበራዊ ሚዲያ ለሐሜት፣ ለጥላቻ ንግግር፣ ለዝሙትና ለሱስ መሣሪያ ሲሆን ያወግዛል። የመረጃ ንጽሕና እንደ ሥጋ ንጽሕና አስፈላጊ ነው።",
    patristicSource: "የቅዱስ ሲኖዶስ መመሪያ እና የሃይማኖተ አበው ቀኖና",
    explanation: "ዲጂታል ዓለም የክርስቲያን ምስክርነት መስክ ነው። የምናጋራው ጽሑፍ፣ ቪዲዮና አስተያየት ሰላምን፣ እውነትንና ፍቅርን የሚያሰፍን መሆን ይገባዋል።",
    realLifeExample: "በማኅበራዊ ሚዲያ ላይ ያልተረጋገጠ መረጃ ወይም የሰውን ክብር የሚያጎድፍ ነገር ሲሰራጭ ሳያረጋግጡ ባለማጋራት (Share ባለማድረግ) እና በክርስቲያናዊ ጨዋነት መመለስ።",
    practicalApplication: "1. በማኅበራዊ ሚዲያ የምታጠፋውን ሰዓት ገድበህ ለጸሎትና ለመጽሐፍ ቅዱስ ንባብ ጊዜ ስጥ። 2. የስድብና የጥላቻ ገጾችን አትከተል። 3. እውነትንና ፍቅርን ብቻ አስፋፋ።",
    reflectionQuestion: "የእኔ የኦንላይን ገጽታ የክርስቶስን ቅድስናና ፍቅር ያንጸባርቃል?",
  },
  {
    id: "family_reconciliation",
    name: "የቤተሰብ ፍቅርና ሰላም",
    nameEnglish: "Family & Reconciliation",
    category: "Relationships & Family",
    biblicalPrinciple: "ፍቅር ይታገሣል፥ ቸርነትንም ያደርጋል፤ ፍቅር አይቀናም፤ ፍቅር አይመካም፥ አይታበይም፤ የማይገባውን አያደርግም፥ የራሱንም አይፈልግም፥ አይበሳጭም፥ በደልን አይቆጥርም።",
    biblicalPassage: "1 ቆሮንቶስ 13:4-5; ኤፌሶን 5:21-33",
    churchTeaching: "የክርስቲያን ቤተሰብ 'ትንሿ ቤተ ክርስቲያን' ናት። ባልና ሚስት፣ ወላጆችና ልጆች በመከባበር፣ በጸሎትና በጋራ መንፈሳዊ ጉዞ መተሳሰር አለባቸው።",
    patristicSource: "ቅዱስ ዮሐንስ አፈወቅ - በኤፌሶን መልእክት ማብራሪያ (ስለ ጋብቻ ክብር)",
    explanation: "በቤተሰብ ውስጥ የሚፈጠሩ አለመግባባቶች በጸሎት፣ በውይይትና በይቅርታ መፈታት አለባቸው እንጂ በቁጣና በግትርነት መታመስ የለባቸውም።",
    realLifeExample: "በትዳር ጓደኞች ወይም በወላጅና በልጅ መካከል ቅሬታ ሲፈጠር ፀሐይ ሳትጠልቅ ይቅርታ ተባብሎ በጋራ ጸሎት ማደር።",
    practicalApplication: "1. በየቀኑ በቤተሰብ የጋራ ጸሎት አድርጉ። 2. ወላጆች ልጆቻቸውን በቃለ እግዚአብሔር አሳድጉ። 3. በትዕግሥት ተደማመጡ።",
    reflectionQuestion: "በቤተሰቤ ውስጥ የክርስቶስ ሰላም እንዲነግሥ እኔ ዛሬ ምን መስዋዕትነት ልክፈል?",
  },
  {
    id: "work_integrity",
    name: "በሥራና በትምህርት ታማኝነት",
    nameEnglish: "Integrity in Work & Education",
    category: "Personal Integrity",
    biblicalPrinciple: "የምታደርጉትን ሁሉ ለሰው ሳይሆን ለጌታ እንደምታደርጉት በትጋት አድርጉት፤ ከጌታ የርስትን ብድራት እንድትቀበሉ ታውቃላችሁና፤ የምታገለግሉት ጌታ ክርስቶስን ነውና።",
    biblicalPassage: "ቆላስይስ 3:23-24",
    churchTeaching: "ሥራ እግዚአብሔር ለሰው ልጅ የሰጠው ክቡር ኃላፊነት ነው። ማጭበርበር፣ ጉቦ፣ ስርቆትና ማስታመም በኦርቶዶክሳዊ ቀኖና በጥብቅ የተወገዘ ኃጢአት ነው።",
    patristicSource: "ፍትሐ ነገሥት - አንቀጽ 24 (ስለ ፍትሕና ታማኝነት)",
    explanation: "ክርስቲያን በሥራውና በትምህርቱ ቦታ የሚያሳየው ጥራት፣ ታማኝነትና ትጋት የስብከቱ ዋና አካል ነው።",
    realLifeExample: "በፈተና ወቅት ኩረጃን ባለመጠቀም ወይም በሥራ ቦታ ጉቦና ማጭበርበርን በድፍረት እምቢ በማለት በንጽሕና መሥራት።",
    practicalApplication: "1. የሰዓት አጠቃቀምህን አክብር። 2. እጅህ ከጉቦና ከማጭበርበር የጸዳ ይሁን። 3. ጥራት ያለው ሥራ አበርክት።",
    reflectionQuestion: "እኔ በሥራዬና በትምህርቴ ክርስቶስን እያስመሰገንኩ ነው ወይስ እያሰደብኩ?",
  },
];

export const ChristianEthicsView: React.FC<ChristianEthicsViewProps> = () => {
  const [selectedTopic, setSelectedTopic] = useState<EthicsTopic>(ETHICS_TOPICS[0]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="bg-[#141110] border border-stone-800 rounded-2xl p-5 shadow-lg">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-[#d4af37]" />
          <h1 className="text-xl sm:text-2xl font-bold text-[#f5e7b2] font-serif-ethiopic">
            ክርስትናዊ አኗኗርና ሥነ-ምግባር (Christian Life & Ethics)
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-stone-300 mt-1">
          በስድስቱ ደረጃዎች የተዋቀረ ትምህርት፡ መጽሐፍ ቅዱሳዊ መርህ ➔ የቤተ ክርስቲያን ትምህርት ➔ ማብራሪያ ➔ የእውነተኛ ሕይወት ምሳሌ ➔ ተግባራዊ አተገባበር ➔ ማስተንተኛ ጥያቄ።
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Topic Selector List */}
        <div className="lg:col-span-4 space-y-2">
          <span className="text-xs font-semibold text-stone-400 block px-1">
            የትምህርት አርእስት ይምረጡ፡
          </span>
          {ETHICS_TOPICS.map((topic) => {
            const isSelected = selectedTopic.id === topic.id;
            return (
              <button
                key={topic.id}
                onClick={() => setSelectedTopic(topic)}
                className={`w-full text-left p-3.5 rounded-xl border transition flex items-center justify-between ${
                  isSelected
                    ? "bg-[#80182a] text-[#f5e7b2] border-[#d4af37] shadow-md"
                    : "bg-[#141110] text-stone-300 border-stone-800 hover:border-amber-900/60"
                }`}
              >
                <div>
                  <h3 className="text-sm font-bold font-serif-ethiopic">{topic.name}</h3>
                  <span className="text-[11px] text-stone-400 block mt-0.5">{topic.nameEnglish}</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-stone-900/60 border border-stone-700 text-stone-300">
                  {topic.category}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Detail 6-Step Breakdown */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-[#181312] border-2 border-[#d4af37]/40 rounded-2xl p-6 shadow-xl space-y-5">
            {/* Title */}
            <div className="flex items-center justify-between pb-3 border-b border-stone-800">
              <div>
                <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider block">
                  {selectedTopic.category}
                </span>
                <h2 className="text-2xl font-bold text-[#f5e7b2] font-serif-ethiopic mt-0.5">
                  {selectedTopic.name} ({selectedTopic.nameEnglish})
                </h2>
              </div>
              <span className="w-8 h-8 rounded-full bg-[#80182a] text-amber-200 flex items-center justify-center font-bold text-sm">
                ✝
              </span>
            </div>

            {/* STEP 1: BIBLICAL PRINCIPLE */}
            <div className="p-4 rounded-xl bg-stone-950/80 border border-stone-800">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-[#d4af37] font-serif-ethiopic uppercase tracking-wide">
                  ፩. መጽሐፍ ቅዱሳዊ መርህ (BIBLICAL PRINCIPLE)
                </span>
                <span className="text-[11px] text-amber-200/90 font-medium">
                  {selectedTopic.biblicalPassage}
                </span>
              </div>
              <blockquote className="text-sm font-serif-ethiopic text-stone-200 italic leading-relaxed pl-3 border-l-2 border-[#d4af37]">
                "{selectedTopic.biblicalPrinciple}"
              </blockquote>
            </div>

            {/* STEP 2: CHURCH TEACHING */}
            <div className="p-4 rounded-xl bg-[#210e13]/60 border border-[#80182a]/50">
              <span className="text-xs font-bold text-amber-300 font-serif-ethiopic uppercase tracking-wide block mb-1">
                ፪. የቤተ ክርስቲያንና የሊቃውንት ትምህርት (CHURCH TEACHING)
              </span>
              <p className="text-sm font-serif-ethiopic text-stone-200 leading-relaxed">
                {selectedTopic.churchTeaching}
              </p>
              <span className="text-[10px] text-stone-400 mt-2 block italic">
                ምንጭ፡ {selectedTopic.patristicSource}
              </span>
            </div>

            {/* STEP 3: EXPLANATION */}
            <div className="p-4 rounded-xl bg-stone-900/80 border border-stone-800">
              <span className="text-xs font-bold text-[#d4af37] font-serif-ethiopic uppercase tracking-wide block mb-1">
                ፫. ጥልቅ ማብራሪያ (EXPLANATION)
              </span>
              <p className="text-sm font-serif-ethiopic text-stone-200 leading-relaxed">
                {selectedTopic.explanation}
              </p>
            </div>

            {/* STEP 4: REAL-LIFE EXAMPLE */}
            <div className="p-4 rounded-xl bg-stone-900/80 border border-stone-800">
              <span className="text-xs font-bold text-emerald-400 font-serif-ethiopic uppercase tracking-wide block mb-1">
                ፬. የእውነተኛ ሕይወት ምሳሌ (REAL-LIFE EXAMPLE)
              </span>
              <p className="text-sm font-serif-ethiopic text-stone-300 leading-relaxed">
                {selectedTopic.realLifeExample}
              </p>
            </div>

            {/* STEP 5: PRACTICAL APPLICATION */}
            <div className="p-4 rounded-xl bg-[#1b1915] border border-amber-900/40">
              <span className="text-xs font-bold text-amber-200 font-serif-ethiopic uppercase tracking-wide block mb-1">
                ፭. ተግባራዊ አተገባበር (PRACTICAL APPLICATION)
              </span>
              <p className="text-sm font-serif-ethiopic text-stone-200 leading-relaxed">
                {selectedTopic.practicalApplication}
              </p>
            </div>

            {/* STEP 6: REFLECTION */}
            <div className="p-4 rounded-xl bg-[#271018] border border-[#d4af37]/40 shadow-inner">
              <span className="text-xs font-bold text-amber-300 font-serif-ethiopic uppercase tracking-wide flex items-center gap-1.5 mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>፮. መንፈሳዊ ማስተንተኛ (REFLECTION QUESTION)</span>
              </span>
              <p className="text-sm font-serif-ethiopic text-amber-100 font-medium leading-relaxed italic">
                "{selectedTopic.reflectionQuestion}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
