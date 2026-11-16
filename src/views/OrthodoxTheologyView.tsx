import React, { useState, useEffect } from "react";
import { Layers, Scroll, Volume2, Search } from "lucide-react";
import { GeEzLexiconEntry, SupportedLanguage } from "../types";

interface OrthodoxTheologyViewProps {
  language: SupportedLanguage;
}

export const OrthodoxTheologyView: React.FC<OrthodoxTheologyViewProps> = () => {
  const [lexicon, setLexicon] = useState<GeEzLexiconEntry[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTerm, setSelectedTerm] = useState<GeEzLexiconEntry | null>(null);
  const [activeDogmaTab, setActiveDogmaTab] = useState<
    "trinity" | "incarnation" | "theotokos" | "tradition"
  >("incarnation");

  useEffect(() => {
    fetch("/api/geez/lexicon")
      .then((res) => res.json())
      .then((data) => {
        if (data.terms) {
          setLexicon(data.terms);
          setSelectedTerm(data.terms[0]);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const filteredLexicon = lexicon.filter(
    (t) =>
      t.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.geez.includes(searchTerm) ||
      t.rootMeaning.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const speakTerm = (text: string) => {
    if ("speechSynthesis" in window) {
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Sanctuary Header */}
      <div className="sanctuary-card rounded-2xl p-6">
        <div className="flex items-center gap-2.5">
          <Layers className="w-5 h-5 text-[#80182a]" />
          <h1 className="text-xl sm:text-2xl font-bold text-[#80182a] font-serif-ethiopic">
            ተዋሕዶ ሥነ-መለኮትና የግዕዝ ቃላት ሞተር (Orthodox Theology &amp; Ge&apos;ez Engine)
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-stone-600 mt-1 font-serif-ethiopic">
          የቅድስት ሥላሴ፣ የተዋሕዶ ክርስቶሎጂ፣ የድንግል ማርያም ወላዲተ አምላክነትና የቀደሙት አበው ትምህርት በጥልቅ የግዕዝ ሥነ-መለኮታዊ ቃላት ትንታኔ።
        </p>
      </div>

      {/* Dogmatic Core Tabs */}
      <div className="sanctuary-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "incarnation", label: "ምሥጢረ ሥጋዌና ተዋሕዶ (Tewahedo Incarnation)" },
            { id: "trinity", label: "ምሥጢረ ሥላሴ (Holy Trinity)" },
            { id: "theotokos", label: "ወላዲተ አምላክ (Theotokos / Virgin Mary)" },
            { id: "tradition", label: "ሐዋርያዊ ትውፊትና ቀኖና (Holy Tradition & Canon)" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveDogmaTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-serif-ethiopic whitespace-nowrap transition cursor-pointer border ${
                activeDogmaTab === tab.id
                  ? "bg-[#80182a] text-white border-[#80182a] font-bold shadow-sm"
                  : "bg-[#faf7f0] text-stone-700 border-[#b47614]/25 hover:border-[#80182a]/40"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dogma Explanations */}
        <div className="sanctuary-subsurface p-5 rounded-xl">
          {activeDogmaTab === "incarnation" && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#80182a] font-serif-ethiopic">
                የተዋሕዶ ምሥጢር (The Mystery of Tewahedo / Mia Physis)
              </h3>
              <p className="text-sm font-serif-ethiopic text-stone-700 leading-relaxed">
                የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የክርስቶስን ሰው መሆን &apos;ተዋሕዶ&apos; (Tewahedo) ብላ ታስተምራለች። ቃል እግዚአብሔር ያለመለወጥ፣ ያለመቀላቀል፣ ያለመለያየትና ያለመከፋፈል ፍጹም ሰው ሆነ። እርሱ ከሁለት ባሕርያት አንድ ባሕርይ፣ ከሁለት አካላት አንድ አካል ሆነ (አሐዱ ባሕርይ ዘቃል ሥጉው - Mia Physis tou Theou Logou Sesarkomene)።
              </p>
              <div className="text-xs text-stone-700 bg-[#fff8ec] p-3 rounded-lg border border-[#b47614]/25">
                <span className="font-bold text-[#80182a] font-serif-ethiopic">ቀኖናዊ ምንጭ፡ </span>
                ቅዱስ ቄርሎስ ዘእስክንድርያ (መልእክት ወደ ሱክሴሱስ)፤ ሃይማኖተ አበው ምዕራፍ 71፤ የኤፌሶን ዓለም አቀፍ ጉባኤ (431 ዓ.ም.)።
              </div>
            </div>
          )}

          {activeDogmaTab === "trinity" && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#80182a] font-serif-ethiopic">
                ምሥጢረ ሥላሴ (The Mystery of the Holy Trinity)
              </h3>
              <p className="text-sm font-serif-ethiopic text-stone-700 leading-relaxed">
                እግዚአብሔር በስም፣ በአካል፣ በግብር ሦስት ሲሆን፤ በመለኮት፣ በባሕርይ፣ በፈቃድ፣ በሥልጣንና በመንግሥት አንድ አምላክ ነው። አብ ወላጅ፣ ወልድ ተወላጅ፣ መንፈስ ቅዱስ ሠራፂ (ከአብ የሚወጣ) ነው። ሦስቱ አካላት ያለመቅደም፣ ያለመበላለጥ በዘላለማዊ አንድነት ይኖራሉ።
              </p>
              <div className="text-xs text-stone-700 bg-[#fff8ec] p-3 rounded-lg border border-[#b47614]/25">
                <span className="font-bold text-[#80182a] font-serif-ethiopic">ቀኖናዊ ምንጭ፡ </span>
                ማቴዎስ 28:19፤ የኒቅያ የሃይማኖት ጸሎት (325 ዓ.ም.)፤ ቅዱስ አትናቴዎስ ሐዋርያዊ።
              </div>
            </div>
          )}

          {activeDogmaTab === "theotokos" && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#80182a] font-serif-ethiopic">
                ወላዲተ አምላክ (Theotokos - Mother of God)
              </h3>
              <p className="text-sm font-serif-ethiopic text-stone-700 leading-relaxed">
                እመቤታችን ቅድስት ድንግል ማርያም የወለደችው ፍጹም አምላክ ፍጹም ሰው የሆነውን ኢየሱስ ክርስቶስን በመሆኑ &apos;ወላዲተ አምላክ&apos; (Theotokos) ተብላ ትከብራለች። በድንግልና ፀነሰች፣ በድንግልና ወለደች፣ ከወሊድም በኋላ ዘላለማዊ ድንግል ሆና ኖራለች።
              </p>
              <div className="text-xs text-stone-700 bg-[#fff8ec] p-3 rounded-lg border border-[#b47614]/25">
                <span className="font-bold text-[#80182a] font-serif-ethiopic">ቀኖናዊ ምንጭ፡ </span>
                ሉቃስ 1:43 (&apos;የጌታዬ እናት&apos;)፤ የኤፌሶን ጉባኤ (431 ዓ.ም.)፤ ውዳሴ ማርያም።
              </div>
            </div>
          )}

          {activeDogmaTab === "tradition" && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#80182a] font-serif-ethiopic">
                ሐዋርያዊ ትውፊት (Apostolic Holy Tradition)
              </h3>
              <p className="text-sm font-serif-ethiopic text-stone-700 leading-relaxed">
                ትውፊት ማለት ከሐዋርያት የተላለፈ ሕያው የቤተ ክርስቲያን ሕይወት ነው። ቅዱስ ጳውሎስ &apos;በቃላችንም ቢሆን ወይም በመልእክታችን የተማራችሁትን ወግ (ትውፊት) ያዙ&apos; (2 ተሰ 2:15) እንዳለ፤ መጽሐፍ ቅዱስ ራሱ በትውፊት ተጠብቆና ቀኖናው ተረጋግጦ የተላለፈ ነው።
              </p>
              <div className="text-xs text-stone-700 bg-[#fff8ec] p-3 rounded-lg border border-[#b47614]/25">
                <span className="font-bold text-[#80182a] font-serif-ethiopic">ቀኖናዊ ምንጭ፡ </span>
                2 ተሰሎንቄ 2:15፤ 1 ቆሮንቶስ 11:2፤ ፍትሐ ነገሥት አንቀጽ 1።
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Ge'ez Lexicon Engine */}
      <div className="sanctuary-card rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[#b47614]/20">
          <div className="flex items-center gap-2.5">
            <Scroll className="w-5 h-5 text-[#80182a]" />
            <h2 className="text-lg font-bold text-[#80182a] font-serif-ethiopic">
              የግዕዝ ሥነ-መለኮት መዝገበ ቃላት (Ge&apos;ez Theological Lexicon)
            </h2>
          </div>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-stone-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ግዕዝ ቃል ፈልግ (ተዋሕዶ፣ አካል፣ ባሕርይ)..."
              className="bg-[#faf7f0] border border-[#b47614]/30 rounded-xl pl-9 pr-3 py-2 text-xs text-stone-900 font-serif-ethiopic focus:outline-none focus:border-[#80182a] w-full sm:w-72"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Term List */}
          <div className="md:col-span-5 space-y-2 max-h-[420px] overflow-y-auto pr-1">
            {filteredLexicon.map((entry) => {
              const isSelected = selectedTerm?.term === entry.term;
              return (
                <button
                  key={entry.term}
                  onClick={() => setSelectedTerm(entry)}
                  className={`w-full text-left p-3 rounded-xl border transition flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? "bg-[#80182a] text-white border-[#80182a] shadow-sm"
                      : "bg-[#faf7f0] text-stone-800 border-[#b47614]/20 hover:border-[#80182a]/40"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-base font-bold font-serif-ethiopic ${
                        isSelected ? "text-amber-100" : "text-[#80182a]"
                      }`}
                    >
                      {entry.geez}
                    </span>
                    <span className={`text-xs ${isSelected ? "text-amber-200/90" : "text-stone-500"}`}>
                      ({entry.transliteration})
                    </span>
                  </div>
                  <span
                    className={`text-[11px] truncate max-w-[120px] ${
                      isSelected ? "text-amber-100" : "text-stone-500"
                    }`}
                  >
                    {entry.rootMeaning}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Term Detail Card */}
          {selectedTerm && (
            <div className="md:col-span-7 sanctuary-subsurface rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#b47614]/20">
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-[#80182a] font-serif-ethiopic">
                    {selectedTerm.geez}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-stone-900">
                      {selectedTerm.transliteration} ({selectedTerm.term})
                    </h3>
                    <span className="text-xs text-[#b47614] font-medium">
                      ሥረወ-ቃል፡ {selectedTerm.rootMeaning}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => speakTerm(selectedTerm.geez)}
                  title="ቃሉን በድምፅ አድምጥ"
                  className="p-2 rounded-lg bg-white hover:bg-amber-50 text-[#80182a] border border-[#b47614]/30 cursor-pointer transition"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <span className="text-xs font-bold text-[#80182a] uppercase tracking-wide block font-serif-ethiopic mb-1">
                  ሥነ-መለኮታዊ ፍቺ (Theological Definition)
                </span>
                <p className="text-xs sm:text-sm text-stone-800 font-serif-ethiopic leading-relaxed">
                  {selectedTerm.theologicalDefinition}
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-white border border-[#b47614]/20 text-xs">
                <span className="font-bold text-[#b47614] block mb-1">
                  ኦርቶዶክሳዊ አውድ (Orthodox Context):
                </span>
                <p className="text-stone-700 font-serif-ethiopic leading-relaxed">
                  {selectedTerm.orthodoxContext}
                </p>
              </div>

              <div className="text-[11px] text-stone-600 pt-2 border-t border-[#b47614]/15">
                <span className="font-bold text-[#80182a]">የመጽሐፍ ቅዱስና የአበው ማስረጃ፡ </span>
                {selectedTerm.scriptureOrPatristicCitation}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
