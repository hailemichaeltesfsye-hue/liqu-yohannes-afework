import React, { useState } from "react";
import { History, Award, BookOpen, Clock, Sparkles } from "lucide-react";
import { SupportedLanguage } from "../types";

interface ChurchHistoryViewProps {
  language: SupportedLanguage;
}

const HISTORICAL_ERAS = [
  {
    id: "councils",
    eraTitle: "ሦስቱ ዓለም አቀፍ ጉባኤያት (The Three Ecumenical Councils)",
    items: [
      {
        name: "የኒቅያ ጉባኤ (Council of Nicaea) - 325 ዓ.ም.",
        summary: "318ቱ ሊቃውንት አበው የተሰበሰቡበት፤ የአርዮስን ኑፋቄ በማውገዝ የወልድን ከባሕርይ አባቱ ከአብ ጋር አንድ መሆን (Homoousios) ያረጋገጠና የሃይማኖት ጸሎትን ያረቀቀ ጉባኤ።",
        keyFathers: "ቅዱስ አትናቴዎስ ሐዋርያዊ፣ ቅዱስ እለእስክንድሮስ",
      },
      {
        name: "የቍስጥንጥንያ ጉባኤ (Council of Constantinople) - 381 ዓ.ም.",
        summary: "150ው አበው የተሰበሰቡበት፤ የመቅዶንዮስን ክህደት አውግዞ የመንፈስ ቅዱስን አምላክነት ያጸናና የሃይማኖት ጸሎቱን ያጠናቀቀ ጉባኤ።",
        keyFathers: "ቅዱስ ጎርጎርዮስ ዘእንዚናንዙ፣ ቅዱስ ጎርጎርዮስ ዘኑሲስ",
      },
      {
        name: "የኤፌሶን ጉባኤ (Council of Ephesus) - 431 ዓ.ም.",
        summary: "200ው አበው የተሰበሰቡበት፤ የንስጥሮስን የሁለት ባሕርይ ክፍፍል በማውገዝ የክርስቶስን ተዋሕዶ እና የእመቤታችንን 'ወላዲተ አምላክ' (Theotokos) መሆን ያረጋገጠ ጉባኤ።",
        keyFathers: "ቅዱስ ቄርሎስ ዘእስክንድርያ (ዓምደ ሃይማኖት)",
      },
    ],
  },
  {
    id: "axumite",
    eraTitle: "የአክሱም ዘመንና የክርስትና መስፋፋት (Axumite Era & The Nine Saints)",
    items: [
      {
        name: "የኢትዮጵያዊው ጃንደረባ ጥምቀት (34 ዓ.ም.)",
        summary: "በሐዋርያት ሥራ 8:26-39 መሠረት በሐዋርያው ፊልጶስ እጅ ተጠምቆ ወንጌልን ወደ ሀገራችን ይዞ የገባው የንግሥት ህንደኬ የገንዘብ ሚኒስትር።",
        keyFathers: "ኢትዮጵያዊው ጃንደረባ ባኮስ (Bacos)",
      },
      {
        name: "አቡነ ሰላማ ከሣቴ ብርሃን (ፍሬምናጦስ) - 4ኛው መ.ክ.ዘ",
        summary: "በንጉሥ ኢዛና ዘመን ክርስትናን የሀገሪቱ ይፋዊ ሃይማኖት ያደረገ፤ በቅዱስ አትናቴዎስ እጅ የመጀመሪያው የኢትዮጵያ ጳጳስ ሆኖ የተሾመ አባት።",
        keyFathers: "አቡነ ሰላማ ከሣቴ ብርሃን፣ ንጉሥ ኢዛና",
      },
      {
        name: "ተስዓቱ ቅዱሳን (The Nine Saints) - 5ኛው መ.ክ.ዘ",
        summary: "ከሮም፣ ከሶርያና ከቀጰዶቅያ ወደ አክሱም የመጡ፤ መጽሐፍ ቅዱስን ወደ ግዕዝ ቋንቋ የተረጎሙና ገዳማዊ ሕይወትን በመላው ሀገሪቱ ያስፋፉ ቅዱሳን (አረጋዊ፣ ጰንጠሌዎን፣ ገሪማ፣ ሊቃኖስ ወዘተ)።",
        keyFathers: "አቡነ አረጋዊ፣ አባ ገሪማ፣ አባ ጰንጠሌዎን",
      },
      {
        name: "ቅዱስ ያሬድ ማኅሌታይ (6ኛው መ.ክ.ዘ)",
        summary: "የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የዜማና የማኅሌት አባት፤ ድጓ፣ ጾመ ድጓ፣ ዝማሬ፣ መዋሥዕትና ምዕራፍ የተባሉትን የዜማ መጻሕፍት በመንፈስ ቅዱስ ምሪት ያዘጋጀ ታላቅ ሊቅ።",
        keyFathers: "ቅዱስ ያሬድ",
      },
    ],
  },
  {
    id: "zagwe_medieval",
    eraTitle: "የዛግዌና የመካከለኛው ዘመን (Zagwe Era & Lalibela)",
    items: [
      {
        name: "ቅዱስ ላሊበላና ፍልፍል አብያተ ክርስቲያናት (12ኛው መ.ክ.ዘ)",
        summary: "በሮሃ ምድር ድንቅ የሆኑትን 11ቱን ከአንድ አለት የተፈለፈሉ አብያተ ክርስቲያናት በመላእክት ረዳትነት ያነጸ ታላቅ ጻድቅ ንጉሥ።",
        keyFathers: "ቅዱስ ላሊበላ",
      },
      {
        name: "አባ ጊዮርጊስ ዘጋሥጫ (14ኛው-15ኛው መ.ክ.ዘ)",
        summary: "የኢትዮጵያ የነገረ መለኮት አባት፤ 'መጽሐፈ ምሥጢር'፣ 'አርጋኖን' እና 'እንዚራ ስብሐት' የተባሉትን ድንቅ የክርስቶሎጂ መጻሕፍት ያዘጋጀ ታላቅ ፈላስፋና ሊቅ።",
        keyFathers: "አባ ጊዮርጊስ ዘጋሥጫ",
      },
    ],
  },
];

export const ChurchHistoryView: React.FC<ChurchHistoryViewProps> = () => {
  const [selectedEra, setSelectedEra] = useState(HISTORICAL_ERAS[0]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Banner */}
      <div className="bg-[#141110] border border-stone-800 rounded-2xl p-5 shadow-lg">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-[#d4af37]" />
          <h1 className="text-xl sm:text-2xl font-bold text-[#f5e7b2] font-serif-ethiopic">
            የቤተ ክርስቲያን ታሪክና ጉባኤያት (Church History & Holy Councils)
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-stone-300 mt-1">
          ከሐዋርያት ዘመን እስከ አክሱም፣ ዘጠኙ ቅዱሳን፣ ቅዱስ ያሬድ፣ ላሊበላና ዓለም አቀፍ ጉባኤያት ድረስ ያለው ያልተቋረጠ የኦርቶዶክስ ተዋሕዶ ታሪካዊ ቅርስ።
        </p>
      </div>

      {/* Eras Selector */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
        {HISTORICAL_ERAS.map((era) => {
          const isSelected = selectedEra.id === era.id;
          return (
            <button
              key={era.id}
              onClick={() => setSelectedEra(era)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-serif-ethiopic whitespace-nowrap border transition ${
                isSelected
                  ? "bg-[#80182a] text-[#f5e7b2] border-[#d4af37] shadow-md font-bold"
                  : "bg-stone-900/60 text-stone-300 border-stone-800 hover:border-amber-900/60"
              }`}
            >
              {era.eraTitle}
            </button>
          );
        })}
      </div>

      {/* Timeline Event Cards */}
      <div className="space-y-4">
        {selectedEra.items.map((item, idx) => (
          <div
            key={idx}
            className="bg-[#181312] border-2 border-stone-800 hover:border-[#d4af37]/50 rounded-2xl p-6 shadow-xl space-y-3 transition"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-stone-800">
              <h3 className="text-lg font-bold text-[#f5e7b2] font-serif-ethiopic">
                {item.name}
              </h3>
              <span className="text-xs px-2.5 py-0.5 rounded bg-stone-900 text-amber-300 border border-stone-700 font-serif-ethiopic">
                አበው፡ {item.keyFathers}
              </span>
            </div>
            <p className="text-sm font-serif-ethiopic text-stone-200 leading-relaxed">
              {item.summary}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
