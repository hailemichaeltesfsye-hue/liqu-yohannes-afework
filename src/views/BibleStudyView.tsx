import React, { useState } from "react";
import { BookOpen, Search, Sparkles, Compass, CheckCircle2, Copy } from "lucide-react";
import { SupportedLanguage } from "../types";

interface BibleStudyViewProps {
  language: SupportedLanguage;
}

const THEMATIC_CONNECTIONS = [
  { id: "messiah", name: "መሲሕ (Messiah)", ot: "ዘፍ 3:15, ኢሳ 7:14, 53", nt: "ማቴ 1, ዮሐ 1:41" },
  { id: "covenant", name: "ኪዳን (Covenant)", ot: "ዘፍ 9, 15, 17, ኤር 31:31", nt: "ዕብ 8:6-13, ሉቃ 22:20" },
  { id: "sacrifice", name: "መሥዋዕት (Sacrifice)", ot: "ዘሌ 1-7, ዘፍ 22", nt: "ዕብ 9:11-14, 10:1-14" },
  { id: "passover", name: "ፋሲካ (Passover)", ot: "ዘፀ 12:1-28", nt: "1 ቆሮ 5:7, ዮሐ 19:36" },
  { id: "priesthood", name: "ክህነት (Priesthood)", ot: "ዘጸ 28, መዝ 110:4", nt: "ዕብ 5:1-10, 7:1-28" },
  { id: "temple", name: "ቤተ መቅደስ (Temple)", ot: "1 ነገ 6-8, ዘፀ 25", nt: "ዮሐ 2:19-21, 1 ቆሮ 3:16" },
  { id: "kingdom", name: "መንግሥተ ሰማያት (Kingdom)", ot: "ዳን 2:44, 7:13-14", nt: "ማቴ 5:3, ማር 1:15" },
  { id: "wisdom", name: "ጥበብ (Wisdom)", ot: "ምሳ 8, ሲራክ 24, ጥበብ 7", nt: "1 ቆሮ 1:24, 30, ቆላ 2:3" },
  { id: "salvation", name: "ድኅነት (Salvation)", ot: "ኢሳ 12:2, መዝ 27:1", nt: "ሮሜ 10:9-10, ኤፌ 2:8-9" },
  { id: "resurrection", name: "ትንሣኤ (Resurrection)", ot: "ኢዮ 19:25, ሕዝ 37", nt: "1 ቆሮ 15, ዮሐ 11:25" },
  { id: "eternal_life", name: "የዘላለም ሕይወት (Eternal Life)", ot: "ዳን 12:2", nt: "ዮሐ 3:16, 17:3, 1 ዮሐ 5:11" },
  { id: "love", name: "ፍቅር (Love)", ot: "ዘዳ 6:5, ዘሌ 19:18", nt: "1 ዮሐ 4:8, 16, 1 ቆሮ 13" },
  { id: "repentance", name: "ንስሐ (Repentance)", ot: "ኢዩ 2:12-13, መዝ 51", nt: "ማቴ 4:17, ሉቃ 15:7" },
];

export const BibleStudyView: React.FC<BibleStudyViewProps> = () => {
  const [searchQuery, setSearchQuery] = useState("ዮሐንስ 3:16");
  const [selectedTheme, setSelectedTheme] = useState(THEMATIC_CONNECTIONS[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [studyResult, setStudyResult] = useState<any>({
    passage: "የዮሐንስ ወንጌል ምዕራፍ 3:16",
    scriptureText:
      "በእርሱ የሚያምን ሁሉ የዘላለም ሕይወት እንዲኖረው እንጂ እንዳይጠፋ እግዚአብሔር አንድያ ልጁን እስኪሰጥ ድረስ ዓለሙን እንዲሁ ወድዷልና።",
    geezText:
      "እስመ ከመዝ አፍቀሮ እግዚአብሔር ለዓለም እስከነ ወልዶ ዋሕደ ወሀበ ከመ ኩሉ ዘየአምን ቦቱ ኢይትሐጐል አላ ይርከብ ሕይወተ ዘለዓለም።",
    context:
      "ጌታችን መድኃኒታችን ኢየሱስ ክርስቶስ በሌሊት ወደ እርሱ ከመጣው ከአይሁድ አለቃ ከኒቆዲሞስ ጋር ስለ ዳግም ልደትና ስለ መንግሥተ እግዚአብሔር ባደረገው ጥልቅ ውይይት ውስጥ የተነገረ ነው።",
    meaning:
      "የእግዚአብሔር አብ ወሰን የሌለው ፍቅር በልጁ መሥዋዕትነት መገለጡን፣ የሰው ልጅ መዳን በእምነትና በክርስቶስ ሕይወት ማግኘት እንደሆነ ያረጋግጣል።",
    relatedPassages: [
      "ሮሜ 5:8 - 'ነገር ግን ገና ኃጢአተኞች ሳለን ክርስቶስ ስለ እኛ ሞቶአልና እግዚአብሔር ለእኛ ያለውን የራሱን ፍቅር ያስረዳል'",
      "1 ዮሐንስ 4:9 - 'እግዚአብሔር አንድያ ልጁን ወደ ዓለም ላከ'",
      "ዘፍጥረት 22:2 - 'አብርሃም የሚወደውን ልጁን ይስሐቅን ለመሠዋት ያቀረበው ጥላና ምሳሌ'",
    ],
    orthodoxPerspective:
      "በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ትምህርት ይህ ጥቅስ የሥላሴን አዳኝነት ያሳያል፤ አብ በፈቃዱ ልጁን ላከ፣ ወልድ በፈቃዱ ሰው ሆነ ሥጋንም ተዋሐደ በመስቀልም ተሰቀለ፣ መንፈስ ቅዱስም በምሥጢራት ጸጋውን ያድላል።",
    practicalApplication:
      "የእግዚአብሔርን ፍቅር ያወቀ ሰው ባልንጀራውን ያለ አድልዎ ይወዳል፣ የበደሉትን ይቅር ይላል፣ እምነቱንም በሥራና በምሕረት ይገልጻል።",
  });

  const handleStudySearch = async (queryToSearch: string) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/teacher/teach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `መጽሐፍ ቅዱሳዊ ጥናት፡ ${queryToSearch}። Context, Meaning, Related Passages, Ethiopian Orthodox Tewahedo Perspective, and Practical Application አስረዳ።`,
          language: "Amharic",
          learningLevel: "Intermediate",
        }),
      });
      const data = await res.json();
      setStudyResult({
        passage: queryToSearch,
        scriptureText: data.scriptureReferences?.[0]?.text || queryToSearch,
        geezText: "ቅዱሳት መጻሕፍት ዘኦርቶዶክስ ተዋሕዶ (81 Books)",
        context: "የክፍሉ መጽሐፍ ቅዱሳዊና ታሪካዊ መነሻ (Biblical & Historical Context)",
        meaning: data.answer.split("\n\n")[0] || data.answer,
        relatedPassages: data.claimsWithCitations.map((c: any) => `${c.source}: ${c.claim}`),
        orthodoxPerspective:
          "በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ሊቃውንት አስተምህሮ መሠረት ይህ ክፍል ከሐዋርያዊ ትውፊትና ከሃይማኖተ አበው ጋር የተስማማ ነው።",
        practicalApplication:
          "ለዕለታዊ ክርስቲያናዊ ሕይወት ተግባራዊ ተዛምዶ፡ በፍቅር፣ በጸሎትና በትሕትና መመላለስ።",
      });
    } catch {
      // keep current
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 text-stone-900">
      {/* Title Header (Luminous Paradise Style) */}
      <div className="bg-white/95 border-2 border-[#c68a18]/45 rounded-2xl p-5 shadow-md">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#80182a]" />
          <h1 className="text-xl sm:text-2xl font-bold text-[#80182a] font-serif-ethiopic">
            የመጽሐፍ ቅዱስ ጥናት ሞተር (Bible Study Engine - 81 Books Canon)
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-stone-700 mt-1 font-serif-ethiopic">
          በ81ዱ መጻሕፍት ቀኖና መሠረት ጥቅሶችን፣ ምዕራፎችን፣ የነቢያትን ትንቢትና የሐዋርያትን ወንጌል በጥልቀት ያጥኑ።
        </p>

        {/* Search bar */}
        <div className="mt-4 flex gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ጥቅስ ወይም ርእስ ይፈልጉ (ምሳሌ፡ ዮሐንስ 1፣ ኢሳይያስ 53፣ መዝሙር 23፣ ፍቅር፣ ንስሐ)..."
            className="flex-1 bg-amber-50/50 border-2 border-amber-200 rounded-xl px-4 py-2.5 text-sm text-stone-900 font-serif-ethiopic focus:outline-none focus:border-[#c68a18]"
          />
          <button
            onClick={() => handleStudySearch(searchQuery)}
            disabled={isLoading}
            className="px-5 py-2.5 bg-gradient-to-r from-[#80182a] to-[#a81c37] hover:brightness-105 text-white rounded-xl text-sm font-bold border border-[#c68a18] flex items-center gap-2 cursor-pointer transition shadow-md"
          >
            <Search className="w-4 h-4 text-amber-200" />
            <span>{isLoading ? "እየፈለገ..." : "አጥና (Study)"}</span>
          </button>
        </div>
      </div>

      {/* 13 Thematic Connections Strip */}
      <div className="bg-white/95 border-2 border-[#c68a18]/45 rounded-2xl p-4 shadow-md">
        <span className="text-xs font-bold text-[#80182a] block mb-2 font-serif-ethiopic">
          ዐበይት መጽሐፍ ቅዱሳዊ ጭብጦች (Thematic Biblical Connections):
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2">
          {THEMATIC_CONNECTIONS.map((theme) => {
            const isSelected = selectedTheme.id === theme.id;
            return (
              <button
                key={theme.id}
                onClick={() => {
                  setSelectedTheme(theme);
                  setSearchQuery(theme.name);
                  handleStudySearch(theme.name);
                }}
                className={`p-2 rounded-xl text-left border transition text-xs cursor-pointer ${
                  isSelected
                    ? "bg-[#80182a] text-white border-[#c68a18] font-bold shadow-sm"
                    : "bg-amber-50/70 text-stone-800 border-amber-200 hover:border-[#c68a18]"
                }`}
              >
                <span className="font-bold block font-serif-ethiopic truncate">
                  {theme.name.split(" ")[0]}
                </span>
                <span className={`text-[10px] block truncate mt-0.5 ${isSelected ? "text-amber-200" : "text-stone-500"}`}>
                  {theme.ot}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Study Analysis Output */}
      {studyResult && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Verse & Meaning (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            {/* Passage Display */}
            <div className="bg-white/95 border-2 border-[#c68a18]/45 rounded-2xl p-5 shadow-lg">
              <div className="flex items-center justify-between pb-3 border-b border-amber-900/10">
                <span className="text-lg font-bold text-[#80182a] font-serif-ethiopic">
                  {studyResult.passage}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#80182a] text-white font-bold">
                  ቅዱስ ቃል
                </span>
              </div>

              <blockquote className="my-3 text-base sm:text-lg font-serif-ethiopic text-stone-900 leading-relaxed italic bg-[#faf7f0] p-4 rounded-xl border border-[#b47614]/25">
                “{studyResult.scriptureText}”
              </blockquote>

              {studyResult.geezText && (
                <div className="mt-2 text-xs font-serif-ethiopic text-stone-700 italic bg-amber-50/80 p-2.5 rounded-lg border border-amber-200">
                  <span className="text-[#80182a] font-bold block not-italic">ግዕዝ፡ </span>
                  {studyResult.geezText}
                </div>
              )}
            </div>

            {/* Context & Meaning */}
            <div className="bg-white/95 border-2 border-[#c68a18]/45 rounded-2xl p-5 shadow-lg space-y-4">
              <div>
                <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic mb-1">
                  ፩. ታሪካዊና መጽሐፋዊ ዳራ (Context)
                </h3>
                <p className="text-xs sm:text-sm text-stone-700 font-serif-ethiopic leading-relaxed">
                  {studyResult.context}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic mb-1">
                  ፪. ጥልቅ ሥነ-መለኮታዊ ትርጓሜ (Theological Meaning)
                </h3>
                <p className="text-xs sm:text-sm text-stone-700 font-serif-ethiopic leading-relaxed">
                  {studyResult.meaning}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic mb-1">
                  ፫. የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ እይታ (Orthodox Tewahedo Perspective)
                </h3>
                <p className="text-xs sm:text-sm text-stone-800 font-serif-ethiopic leading-relaxed bg-amber-50/80 p-3.5 rounded-xl border border-amber-200">
                  {studyResult.orthodoxPerspective}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic mb-1">
                  ፬. ለሕይወት ተግባራዊ ተዛምዶ (Practical Application)
                </h3>
                <p className="text-xs sm:text-sm text-stone-700 font-serif-ethiopic leading-relaxed">
                  {studyResult.practicalApplication}
                </p>
              </div>
            </div>
          </div>

          {/* Related Passages & Thematic OT/NT Links (1 Col) */}
          <div className="space-y-4">
            <div className="bg-white/95 border-2 border-[#c68a18]/45 rounded-2xl p-4 shadow-md">
              <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic pb-2 border-b border-amber-900/10">
                ተዛማጅ የመጽሐፍ ቅዱስ ክፍሎች (Related Passages)
              </h3>
              <div className="mt-3 space-y-2.5">
                {studyResult.relatedPassages?.map((rel: string, idx: number) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs">
                    <p className="text-stone-800 font-serif-ethiopic leading-relaxed">{rel}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/95 border-2 border-[#c68a18]/45 rounded-2xl p-4 shadow-md">
              <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic pb-2 border-b border-amber-900/10">
                የ81ዱ መጻሕፍት ቀኖና መዋቅር (81 Books Structure)
              </h3>
              <div className="mt-3 text-xs text-stone-700 space-y-2 font-serif-ethiopic">
                <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200">
                  <span className="text-[#80182a] font-bold block">ብሉይ ኪዳን (46 መጻሕፍት)</span>
                  <span className="text-[11px] text-stone-600">
                    ኦሪት፣ ነቢያት፣ መዛሙርት፣ ሲራክ፣ ሄኖክ፣ ኩፋሌ፣ ጦቢት፣ ዮዲት፣ መቃብያን
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200">
                  <span className="text-[#80182a] font-bold block">ሐዲስ ኪዳን (35 መጻሕፍት)</span>
                  <span className="text-[11px] text-stone-600">
                    አራቱ ወንጌላት፣ ሐዋርያት ሥራ፣ 14 የጳውሎስ መልእክታት፣ 7 የሐዋርያት መልእክታት፣ ራእይ፣ 8ቱ የቀኖና መጻሕፍት (ሲኖዶስ፣ ዲድስቅልያ)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
