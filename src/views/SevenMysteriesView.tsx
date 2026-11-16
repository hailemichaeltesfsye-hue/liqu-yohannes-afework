import React, { useState } from "react";
import { Church, Droplets, Flame, Utensils, HeartHandshake, Crown, Sparkles } from "lucide-react";
import { SupportedLanguage } from "../types";

interface SevenMysteriesViewProps {
  language: SupportedLanguage;
}

interface MysteryData {
  id: string;
  order: number;
  nameAmharic: string;
  nameGeEz: string;
  nameEnglish: string;
  icon: any;
  meaning: string;
  biblicalFoundation: string;
  scriptureReferences: string[];
  theologicalMeaning: string;
  churchTeaching: string;
  liturgicalSignificance: string;
  spiritualPurpose: string;
  historicalBackground: string;
  practicalMeaning: string;
  relevantSources: string[];
}

const MYSTERIES: MysteryData[] = [
  {
    id: "baptism",
    order: 1,
    nameAmharic: "ምሥጢረ ጥምቀት",
    nameGeEz: "ጥምቀት (Temqet)",
    nameEnglish: "Holy Baptism",
    icon: Droplets,
    meaning: "መነከር፣ መጥለቅ፣ በውኃና በመንፈስ ቅዱስ ዳግመኛ መወለድ (Being born again of water and the Holy Spirit).",
    biblicalFoundation:
      "ጌታችን ኢየሱስ ክርስቶስ፡ 'እውነት እውነት እልሃለሁ፥ ሰው ከውኃና ከመንፈስ ካልተወለደ በቀር ወደ እግዚአብሔር መንግሥት ሊገባ አይችልም' (ዮሐ 3:5)፤ እንዲሁም ሐዋርያትን 'ሂዱና አሕዛብን ሁሉ በአብ በወልድና በመንፈስ ቅዱስ ስም እያጠመቃችኋቸው ደቀ መዛሙርት አድርጓቸው' (ማቴ 28:19) ብሎ አዟል።",
    scriptureReferences: ["ዮሐንስ 3:3-7", "ማቴዎስ 28:19", "ሮሜ 6:3-5", "ገላትያ 3:27"],
    theologicalMeaning:
      "ጥምቀት ከክርስቶስ ሞትና ትንሣኤ ጋር አንድ የምንሆንበት ምሥጢር ነው። በውኃ ውስጥ ሦስት ጊዜ በመጥለቅ የቀደመው የአዳም የኃጢአት ባሕርይ ይሞታል፤ ከውኃው በመውጣት አዲሱ የክርስቶስ ሕይወት ይበራል።",
    churchTeaching:
      "የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ሕፃናት ወንዶች በ40 ቀናቸው፣ ሴቶች በ80 ቀናቸው እንዲጠመቁ ታዛለች። ጥምቀት አንዲት ናት፤ አትደገምም (ኤፌ 4:5)።",
    liturgicalSignificance:
      "በጥምቀት ጸሎት ካህኑ ውኃውን በቅዱስ መስቀል ይባርካል፣ መንፈስ ቅዱስ ይወርድበታል፣ ሦስት ጊዜ በአብ በወልድ በመንፈስ ቅዱስ ስም ይጠመቃሉ።",
    spiritualPurpose: "የውርስና የግል ኃጢአት ሥርየት ማግኘት፣ የእግዚአብሔር ልጅነትን መጎናጸፍና ወደ ክርስቶስ አካል መቀላቀል።",
    historicalBackground:
      "ከዮርዳኖስ ጥምቀት ጀምሮ በሐዋርያት ዘመን በኢትዮጵያዊው ጃንደረባ ጥምቀት (የሐዋ 8:36-39) አማካኝነት ወደ ሀገራችን በይፋ ገብቷል።",
    practicalMeaning: "እንደ አዲስ ሰው በቅድስና፣ በእውነትና በመንፈሳዊ ፍሬ መመላለስ።",
    relevantSources: ["መጽሐፈ ክርስትና", "ፍትሐ ነገሥት አንቀጽ 3", "ሃይማኖተ አበው"],
  },
  {
    id: "chrismation",
    order: 2,
    nameAmharic: "ምሥጢረ ሜሮን",
    nameGeEz: "ሜሮን (Meyron)",
    nameEnglish: "Holy Chrismation (Confirmation)",
    icon: Flame,
    meaning: "ቅብዐ ቅዱስ፣ የመንፈስ ቅዱስ ሀብት ማኅተም መቀበያ (The Seal of the Gift of the Holy Spirit).",
    biblicalFoundation:
      "ቅዱስ ዮሐንስ በመልእክቱ፡ 'እናንተስ ከቅዱሱ ቅባት ተቀብላችኋል፥ ሁሉንም ታውቃላችሁ' (1 ዮሐ 2:20)፤ ሐዋርያትም በእጃቸው አንብሮት መንፈስ ቅዱስን ይሰጡ ነበር (የሐዋ 8:17)።",
    scriptureReferences: ["1 ዮሐንስ 2:20, 27", "የሐዋርያት ሥራ 8:14-17", "2 ቆሮንቶስ 1:21-22"],
    theologicalMeaning:
      "በጥምቀት የተወለደው አዲሱ መንፈሳዊ ሰው በመንፈስ ቅዱስ ጸጋና ኃይል ይታተማል፤ ለክርስቲያናዊ ተጋድሎ ብርታትን ይቀበላል።",
    churchTeaching: "ጥምቀት እንደተፈጸመ ወዲያውኑ 36ቱ የሰውነት ሕዋሳት በቅዱስ ሜሮን ይታተማሉ።",
    liturgicalSignificance: "ሜሮን በፓትርያርኩና በጳጳሳት በልዩ ጸሎት ተቀድሶ ለሁሉም አድባራትና ገዳማት የሚታደል ክቡር ቅባት ነው።",
    spiritualPurpose: "የመንፈስ ቅዱስን ሰባቱን ሀብታት (ጥበብ፣ ማስተዋል፣ ምክር፣ ኃይል፣ ዕውቀት፣ እግዚአብሔርን መፍራት፣ እውነተኛ አምልኮ) ማግኘት።",
    historicalBackground: "በሐዋርያት ዘመን በእጅ መጫን ይደረግ የነበረ ሲሆን፣ አማኞች በበዙ ጊዜ በሐዋርያዊ ውሳኔ በቅዱስ ቅባት እንዲተካ ተደረገ።",
    practicalMeaning: "የእግዚአብሔር ቤተ መቅደስ መሆናችንን አውቀን ሰውነታችንን ከርኵሰት መጠበቅ።",
    relevantSources: ["መጽሐፈ ሜሮን", "ፍትሐ ነገሥት አንቀጽ 4"],
  },
  {
    id: "eucharist",
    order: 3,
    nameAmharic: "ምሥጢረ ቍርባን",
    nameGeEz: "ቍርባን (Qurban)",
    nameEnglish: "Holy Eucharist",
    icon: Utensils,
    meaning: "መሥዋዕት፣ ስጦታ፣ የክርስቶስ አማናዊ ሥጋና ደም (The true Body and Blood of Christ).",
    biblicalFoundation:
      "ጌታችን በማዕደ ምሥጢር ኅብስቱን አንሥቶ 'እንካችሁ ብሉ፤ ይህ ሥጋዬ ነው' ጽዋውንም አንሥቶ 'ይህ ስለ እናንተ የሚፈስ የሐዲስ ኪዳን ደሜ ነው' (ማቴ 26:26-28)፤ 'ሥጋዬን የሚበላ ደሜንም የሚጠጣ የዘላለም ሕይወት አለው' (ዮሐ 6:54)።",
    scriptureReferences: ["ማቴዎስ 26:26-29", "ዮሐንስ 6:51-58", "1 ቆሮንቶስ 11:23-29"],
    theologicalMeaning:
      "ቍርባን ምሳሌ ሳይሆን እውነተኛውና ሕያው የሆነው የጌታችን የኢየሱስ ክርስቶስ ሥጋና ደም ነው። አማኞች ከክርስቶስ ጋር ፍጹም አንድ የሚሆኑበት የመለኮታዊ ፍቅር ጫፍ ነው።",
    churchTeaching:
      "በቅዳሴ ጊዜ በመንፈስ ቅዱስ ምልጃ (ኤፒክሌሲስ) ኅብስቱ ወደ እውነተኛው የክርስቶስ ሥጋ፣ ወይኑም ወደ እውነተኛው የክርስቶስ ደም ይለወጣል።",
    liturgicalSignificance: "በ14ቱ ቅዳሴያት (አናፎራ) ይፈጸማል፤ ምእመናን በንስሐና በጾም ተዘጋጅተው ይቀበሉታል።",
    spiritualPurpose: "የኃጢአት ሥርየት፣ ከክርስቶስ ጋር ዘላለማዊ ኅብረትና የትንሣኤ ሕይወት ዋስትና።",
    historicalBackground: "ከሐሙስ ምሽት ማዕደ ምሥጢር ጀምሮ እስከ ዛሬ ድረስ ሳይቋረጥ በየቀኑ በኢትዮጵያ አብያተ ክርስቲያናት የሚፈጸም ሕያው መሥዋዕት ነው።",
    practicalMeaning: "የክርስቶስን መስዋዕትነት እያሰቡ በፍቅር፣ በይቅርታና በቅድስና መኖር።",
    relevantSources: ["መጽሐፈ ቅዳሴ (14ቱ አናፎራዎች)", "ዮሐንስ አፈወርቅ ድርሳናት", "ፍትሐ ነገሥት አንቀጽ 12"],
  },
  {
    id: "penance",
    order: 4,
    nameAmharic: "ምሥጢረ ንስሐ",
    nameGeEz: "ንስሐ (Nessuha)",
    nameEnglish: "Holy Penance & Confession",
    icon: HeartHandshake,
    meaning: "ጸጸት፣ መመለስ፣ ወደ እግዚአብሔር መቅረብ (Repentance and reconciliation).",
    biblicalFoundation:
      "ጌታችን ለሐዋርያት፡ 'ኃጢአታቸውን ይቅር ያላችኋቸው ሁሉ ይቀርላቸዋል፤ የያዛችሁባቸው ተይዞባቸዋል' (ዮሐ 20:23)፤ 'ንስሐ ግቡ፥ መንግሥተ ሰማያት ቀርባለችና' (ማቴ 4:17)።",
    scriptureReferences: ["ዮሐንስ 20:22-23", "ማቴዎስ 18:18", "1 ዮሐንስ 1:9", "ያዕቆብ 5:16"],
    theologicalMeaning:
      "ንስሐ ከጥምቀት በኋላ ለሚሠሩ ኃጢአቶች ሁለተኛ ጥምቀት (ዳግም ልደት) ነው። በእግዚአብሔር ምሕረት ላይ በመደገፍ ኃጢአትን ለንስሐ አባት መናዘዝና ይቅርታ ማግኘት ነው።",
    churchTeaching: "እያንዳንዱ ክርስቲያን የንስሐ አባት (መንፈሳዊ አባት) ሊኖረውና በየጊዜው ኃጢአቱን ያለ ኀፍረት ተናዝዞ ቀኖና መቀበል አለበት።",
    liturgicalSignificance: "ካህኑ በፍትሐት ጸሎት አማካኝነት የእግዚአብሔርን ይቅርታና ሥርየት ያውጃል።",
    spiritualPurpose: "የህሊና ሰላም፣ ከእግዚአብሔርና ከማኅበረ ምእመናን ጋር መታረቅና ለቅዱስ ቍርባን ብቁ መሆን።",
    historicalBackground: "በሐዋርያት ዘመን በይፋ ከሚደረግ ኑዛዜ ጀምሮ እስከ ዛሬው ምሥጢራዊ የንስሐ አባት ሥርዓት ድረስ የጸና ነው።",
    practicalMeaning: "ኃጢአትን ደግሞ ላለመሥራት ጽኑ ቃል ኪዳን መግባትና የተበደሉትን ካሳ መክፈል።",
    relevantSources: ["ፍትሐ ነገሥት አንቀጽ 6", "ሃይማኖተ አበው", "የንስሐ ቀኖና መጻሕፍት"],
  },
  {
    id: "priesthood",
    order: 5,
    nameAmharic: "ምሥጢረ ክህነት",
    nameGeEz: "ክህነት (Kihnet)",
    nameEnglish: "Holy Orders (Priesthood)",
    icon: Crown,
    meaning: "አገልግሎት፣ መንፈሳዊ ሥልጣን፣ ሐዋርያዊ ውክልና (Apostolic authority and ministry).",
    biblicalFoundation:
      "ጌታችን ለሐዋርያት፡ 'አብ እንደ ላከኝ እኔ ደግሞ እልካችኋለሁ' (ዮሐ 20:21)፤ ሐዋርያትም ሽማግሌዎችንና ዲያቆናትን በእጅ መጫን ሾሙ (የሐዋ 6:6፣ 14:23)።",
    scriptureReferences: ["ዕብራውያን 5:1-4", "1 ጢሞቴዎስ 4:14", "2 ጢሞቴዎስ 1:6", "ቲቶ 1:5"],
    theologicalMeaning: "ክርስቶስ የዘላለም ሊቀ ካህናት ነው። ካህናት በክርስቶስ አካል ሆነው ምሥጢራትን ይፈጽማሉ፣ ቃሉን ያስተምራሉ፣ መንጋውን ይጠብቃሉ።",
    churchTeaching: "ሦስት ዐበይት ማዕረጋት አሉ፡ ዲቁና፣ ቅስና፣ ጵጵስና (ኤጲስ ቆጶስ)። የሚሰጠውም በጳጳስ አንብሮተ እድ ብቻ ነው።",
    liturgicalSignificance: "ምሥጢራተ ቤተ ክርስቲያንን ያለ ካህን ማከናወን አይቻልም። ካህኑ በምሥጢራት አገልጋይ ነው።",
    spiritualPurpose: "የእግዚአብሔርን ሕዝብ በቅድስና መምራት፣ ማስተማርና የጸጋ መተላለፊያ መሆን።",
    historicalBackground: "ከጌታችንና ከሐዋርያት ጀምሮ እስከ አቡነ ሰላማ ከሣቴ ብርሃንና እስከ ዛሬው ፓትርያርክ ድረስ ሐዋርያዊ ሰንሰለቱ (Apostolic Succession) ያልተቋረጠ ነው።",
    practicalMeaning: "ካህናትን ማክበር፣ በጸሎታቸው መታመንና የተሰጣቸውን መመሪያ መከተል።",
    relevantSources: ["መጽሐፈ ክህነት", "ፍትሐ ነገሥት አንቀጽ 5", "ዲድስቅልያ"],
  },
  {
    id: "matrimony",
    order: 6,
    nameAmharic: "ምሥጢረ ተክሊል",
    nameGeEz: "ተክሊል (Teklil)",
    nameEnglish: "Holy Matrimony",
    icon: HeartHandshake,
    meaning: "አክሊል፣ የተቀደሰ ጋብቻ፣ የአንድነት ቃል ኪዳን (Holy Matrimony and Crowning).",
    biblicalFoundation:
      "'ስለዚህ ሰው አባቱንና እናቱን ይተዋል፥ ከሚስቱም ጋር ይተባበራል፥ ሁለቱም አንድ ሥጋ ይሆናሉ... እንግዲህ እግዚአብሔር ያጣመረውን ሰው አይለየው' (ማቴ 19:5-6)፤ ቅዱስ ጳውሎስ ጋብቻን የክርስቶስና የቤተ ክርስቲያን ምሳሌ ብሎታል (ኤፌ 5:32)።",
    scriptureReferences: ["ማቴዎስ 19:4-6", "ኤፌሶን 5:22-33", "ዕብራውያን 13:4", "ዘፍጥረት 2:24"],
    theologicalMeaning: "ጋብቻ የሁለት ነፍሳትና ሥጋዎች በክርስቶስ አንድ የመሆን ታላቅ ምሥጢር ነው። ዘላለማዊ፣ የማይፈታና በቅድስና የታተመ ነው።",
    churchTeaching: "የተክሊል ጋብቻ በካህኑ ቡራኬ፣ በአክሊል መቀዳጀትና በቅዱስ ቍርባን ተፈጽሞ የማይፈርስ አንድነት ይፈጥራል።",
    liturgicalSignificance: "ሙሽሮቹ የንጽሕናና የሰማዕትነት አክሊል ይቀዳጃሉ፤ ካህኑ በጸሎተ ተክሊል አንድ ያደርጋቸዋል።",
    spiritualPurpose: "የዘር መተካት፣ እርስ በርስ በመረዳዳት ወደ መንግሥተ ሰማያት መጓዝ፣ እና ከዝሙት መጠበቅ።",
    historicalBackground: "በቃና ዘገሊላ ጌታችን በሠርግ ቤት ተገኝቶ ውኃውን ወደ ወይን በመለወጥ ጋብቻን ቀድሶታል።",
    practicalMeaning: "በትዳር ውስጥ መከባበር፣ መተማመን፣ መዋደድና የጋራ ጸሎት ማድረግ።",
    relevantSources: ["መጽሐፈ ተክሊል", "ፍትሐ ነገሥት አንቀጽ 24"],
  },
  {
    id: "unction",
    order: 7,
    nameAmharic: "ምሥጢረ ቀንዲል",
    nameGeEz: "ቀንዲል (Qendil)",
    nameEnglish: "Unction of the Sick",
    icon: Sparkles,
    meaning: "መብራት፣ መፈወሻ ዘይት፣ የታመሙትን መጸለይና መቀባት (Anointing of the sick).",
    biblicalFoundation:
      "ሐዋርያው ያዕቆብ፡ 'ከእናንተ የታመመ ማንም ቢኖር የቤተ ክርስቲያንን ሽማግሌዎች ወደ እርሱ ይጥራ፤ በጌታም ስም እርሱን ዘይት ቀብተው ይጸልዩለት። የእምነትም ጸሎት ድውዩን ያድናል፥ ጌታም ያስነሣዋል፤ ኃጢአትንም ሠርቶ እንደ ሆነ ይሰረይለታል' (ያዕ 5:14-15)።",
    scriptureReferences: ["ያዕቆብ 5:14-16", "ማርቆስ 6:13", "ሉቃስ 10:34"],
    theologicalMeaning: "ክርስቶስ የነፍስና የሥጋ ሐኪም ነው። ይህ ምሥጢር የሥጋን ሕመም ብቻ ሳይሆን የነፍስን ኃጢአት የሚፈውስ መለኮታዊ ጸጋን ይሰጣል።",
    churchTeaching: "በካህናት ጸሎትና በቅዱስ ዘይት መቀባት የታመሙ ምእመናን ይፈወሳሉ፤ ወደ እግዚአብሔር ሰላም ይመለሳሉ።",
    liturgicalSignificance: "ሰባት ሻማዎች (ቀንዲሎች) ይበራሉ፣ ሰባት የቅዱሳት መጻሕፍት ንባባት ይነበባሉ፣ ዘይቱ ተባርኮ በታካሚው ላይ ይቀባል።",
    spiritualPurpose: "የሥጋ ፈውስ፣ የኃጢአት ሥርየት፣ እና በእግዚአብሔር ፈቃድ ላይ የመጽናት ብርታት።",
    historicalBackground: "ሐዋርያት የታመሙትን በዘይት ቀብተው ይፈውሱ ከነበረበት ጀምሮ ሳይቋረጥ የቆየ ነው።",
    practicalMeaning: "በሕመም ጊዜ ወደ እግዚአብሔር መጸለይና የካህናትን ቡራኬ መፈለግ።",
    relevantSources: ["መጽሐፈ ቀንዲል", "ፍትሐ ነገሥት አንቀጽ 14"],
  },
];

export const SevenMysteriesView: React.FC<SevenMysteriesViewProps> = () => {
  const [selectedMystery, setSelectedMystery] = useState<MysteryData>(MYSTERIES[0]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Sanctuary Header */}
      <div className="sanctuary-card rounded-2xl p-6">
        <div className="flex items-center gap-2.5">
          <Church className="w-5 h-5 text-[#80182a]" />
          <h1 className="text-xl sm:text-2xl font-bold text-[#80182a] font-serif-ethiopic">
            ሰባቱ ምሥጢራተ ቤተ ክርስቲያን (The Seven Mysteries of the Church)
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-stone-600 mt-1 font-serif-ethiopic">
          በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ እምነት የማይታየው መለኮታዊ ጸጋ በሚታይ ማቴሪያል በካህኑ ጸሎት አማካኝነት የሚሰጥባቸው ሰባቱ ሐዋርያዊ ምሥጢራት።
        </p>
      </div>

      {/* 7 Mysteries Tab Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
        {MYSTERIES.map((m) => {
          const Icon = m.icon;
          const isSelected = selectedMystery.id === m.id;
          return (
            <button
              key={m.id}
              onClick={() => setSelectedMystery(m)}
              className={`p-3 rounded-xl border text-center transition flex flex-col items-center justify-between cursor-pointer ${
                isSelected
                  ? "bg-[#80182a] text-white border-[#80182a] shadow-sm font-bold"
                  : "bg-white/95 text-stone-800 border-[#b47614]/25 hover:border-[#80182a]/40 hover:bg-[#faf7f0]"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center mb-1.5 ${
                  isSelected ? "bg-white text-[#80182a]" : "bg-[#faf7f0] text-[#80182a] border border-[#b47614]/25"
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-xs font-serif-ethiopic block truncate w-full">
                {m.nameAmharic}
              </span>
              <span
                className={`text-[10px] block mt-0.5 truncate w-full ${
                  isSelected ? "text-amber-100" : "text-stone-500"
                }`}
              >
                {m.nameEnglish}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mystery In-Depth Detail Card */}
      <div className="sanctuary-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#b47614]/20 gap-3">
          <div>
            <div className="flex items-center gap-2.5 tabular-nums">
              <span className="text-xs font-bold text-[#80182a] uppercase tracking-wide">
                ምሥጢር {selectedMystery.order}
              </span>
              <span className="text-stone-300">·</span>
              <span className="text-xs text-[#b47614] font-serif-ethiopic font-semibold">
                ግዕዝ፡ {selectedMystery.nameGeEz}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#80182a] font-serif-ethiopic mt-1">
              {selectedMystery.nameAmharic} ({selectedMystery.nameEnglish})
            </h2>
          </div>
          <div className="sanctuary-subsurface px-3.5 py-2 rounded-xl text-xs text-stone-700 font-serif-ethiopic max-w-md">
            <span className="font-bold text-[#80182a]">ፍቺ፡ </span>
            {selectedMystery.meaning}
          </div>
        </div>

        {/* 4 Labeled Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* SCRIPTURAL FOUNDATION */}
          <div className="sanctuary-subsurface p-4 rounded-xl space-y-2.5">
            <span className="text-xs font-bold text-[#80182a] uppercase tracking-wider block font-serif-ethiopic">
              ፩. የመጽሐፍ ቅዱስ መሠረት (Scriptural Foundation)
            </span>
            <p className="text-xs sm:text-sm text-stone-800 font-serif-ethiopic leading-relaxed">
              {selectedMystery.biblicalFoundation}
            </p>
            <div className="pt-2 border-t border-[#b47614]/15 text-[11px] text-[#b47614] font-serif-ethiopic font-medium">
              ጥቅሶች፡ {selectedMystery.scriptureReferences.join(" · ")}
            </div>
          </div>

          {/* CHURCH TRADITION */}
          <div className="p-4 rounded-xl bg-[#fff8ef] border border-[#80182a]/20 space-y-2.5">
            <span className="text-xs font-bold text-[#80182a] uppercase tracking-wider block font-serif-ethiopic">
              ፪. የቤተ ክርስቲያን ትውፊትና ሥርዓት (Church Tradition)
            </span>
            <p className="text-xs sm:text-sm text-stone-800 font-serif-ethiopic leading-relaxed">
              {selectedMystery.churchTeaching}
            </p>
            <div className="text-[11px] text-stone-600 pt-2 border-t border-[#80182a]/15">
              <span className="text-[#80182a] font-semibold">ሥርዓተ አፈጻጸም፡ </span>
              {selectedMystery.liturgicalSignificance}
            </div>
          </div>

          {/* THEOLOGICAL INTERPRETATION */}
          <div className="sanctuary-subsurface p-4 rounded-xl space-y-2.5">
            <span className="text-xs font-bold text-[#b47614] uppercase tracking-wider block font-serif-ethiopic">
              ፫. የሥነ-መለኮት ትርጓሜና መንፈሳዊ ዓላማ (Theological Interpretation)
            </span>
            <p className="text-xs sm:text-sm text-stone-800 font-serif-ethiopic leading-relaxed">
              {selectedMystery.theologicalMeaning}
            </p>
            <div className="text-[11px] text-emerald-800 pt-1">
              <span className="font-semibold">መንፈሳዊ ጥቅም፡ </span>
              {selectedMystery.spiritualPurpose}
            </div>
          </div>

          {/* HISTORICAL INFORMATION */}
          <div className="sanctuary-subsurface p-4 rounded-xl space-y-2.5">
            <span className="text-xs font-bold text-[#80182a] uppercase tracking-wider block font-serif-ethiopic">
              ፬. ታሪካዊ መረጃና ምንጮች (Historical Information)
            </span>
            <p className="text-xs sm:text-sm text-stone-700 font-serif-ethiopic leading-relaxed">
              {selectedMystery.historicalBackground}
            </p>
            <div className="pt-2 border-t border-[#b47614]/15 text-[11px] text-stone-600 font-serif-ethiopic">
              <span className="font-semibold text-[#b47614]">ቀኖናዊ ምንጮች፡ </span>
              {selectedMystery.relevantSources.join(" · ")}
            </div>
          </div>
        </div>

        {/* Practical Meaning Banner */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-[#fff8ec] via-white to-[#fff6f4] border border-[#b47614]/35 flex items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#80182a] uppercase tracking-wide block font-serif-ethiopic">
              ለክርስቲያኑ ዕለታዊ ሕይወት ያለው ተግባራዊ ትርጉም፡
            </span>
            <p className="text-sm font-serif-ethiopic text-stone-800 mt-0.5">
              {selectedMystery.practicalMeaning}
            </p>
          </div>
          <span className="text-2xl text-[#b47614] font-serif shrink-0">✞</span>
        </div>
      </div>
    </div>
  );
};
