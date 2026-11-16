import React, { useState } from "react";
import {
  ShieldCheck,
  Sparkles,
  BookOpen,
  Church,
  Cross,
  Heart,
  HelpCircle,
  Copy,
  Check,
} from "lucide-react";
import { ORTHODOX_SIX_PILLARS, OrthodoxPillar } from "../../server/data/orthodoxPillarsData.ts";
import { SupportedLanguage } from "../types";

interface OrthodoxPillarsViewProps {
  language: SupportedLanguage;
}

export const OrthodoxPillarsView: React.FC<OrthodoxPillarsViewProps> = () => {
  const [selectedPillar, setSelectedPillar] = useState<OrthodoxPillar>(ORTHODOX_SIX_PILLARS[0]);
  const [copied, setCopied] = useState(false);

  const handleCopyText = () => {
    const proofs = selectedPillar.scripturalProofs
      .map((p) => `${p.reference}\n"${p.text}"\nትርጓሜ፡ ${p.explanation}`)
      .join("\n\n");
    const fathers = selectedPillar.patristicWritings
      .map((f) => `${f.father} (${f.work})\n"${f.quote}"`)
      .join("\n\n");
    const full = `${selectedPillar.titleAmharic} (${selectedPillar.titleEnglish})\n${selectedPillar.geezHeading}\n\nሥነ-መለኮታዊ መሠረት፡\n${selectedPillar.theologicalCore}\n\nየመጽሐፍ ቅዱስ ማስረጃዎች፡\n${proofs}\n\nየቅዱሳን አበው ትምህርት፡\n${fathers}\n\nጸሎት፡\n${selectedPillar.prayerOrHymn}`;

    navigator.clipboard.writeText(full);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 text-stone-900">
      {/* Banner (Luminous Paradise Style) */}
      <div className="bg-white/95 border-2 border-[#c68a18]/45 rounded-2xl p-5 shadow-md">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#80182a]" />
          <h1 className="text-xl sm:text-2xl font-bold text-[#80182a] font-serif-ethiopic">
            ስድስቱ መሠረተ-እምነቶች (The 6 Pillars of Orthodox Tewahedo Faith)
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-stone-700 mt-1 font-serif-ethiopic">
          ስለ ክርስቶስ አምላክነት፣ ስለ ቅድስት ሥላሴ፣ ስለ ድንግል ማርያም አማላጅነት፣ ስለ ቅዱሳን መላእክት፣ ስለ ጻድቃን ክብርና ስለ ቅዱስ ታቦት ጥልቅ መጽሐፍ ቅዱሳዊና ቀኖናዊ ማብራሪያ።
        </p>
      </div>

      {/* 6 Pillars Selector Ribbons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {ORTHODOX_SIX_PILLARS.map((pillar) => {
          const isSelected = selectedPillar.id === pillar.id;
          return (
            <button
              key={pillar.id}
              onClick={() => setSelectedPillar(pillar)}
              className={`p-3 rounded-xl border text-center transition flex flex-col items-center justify-between cursor-pointer ${
                isSelected
                  ? "bg-gradient-to-r from-[#80182a] to-[#a81c37] text-white border-[#c68a18] shadow-md font-bold"
                  : "bg-white/90 text-stone-800 border-amber-200/80 hover:border-[#c68a18] shadow-sm"
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center mb-1.5 text-xs font-bold ${
                  isSelected ? "bg-white text-[#80182a]" : "bg-amber-100 text-[#80182a]"
                }`}
              >
                {pillar.order}
              </div>
              <span className="text-xs font-serif-ethiopic font-bold block truncate w-full">
                {pillar.titleAmharic.replace("ስለ ", "")}
              </span>
              <span className={`text-[10px] block mt-0.5 truncate w-full ${isSelected ? "text-amber-100" : "text-stone-500"}`}>
                {pillar.titleEnglish.split(" ")[0]} {pillar.titleEnglish.split(" ")[1] || ""}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Pillar Detailed Explanations */}
      <div className="bg-white/95 border-2 border-[#c68a18]/45 rounded-2xl p-6 sm:p-8 shadow-lg space-y-6">
        {/* Title Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-amber-900/10 gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#80182a] text-white font-bold">
                መሠረተ-እምነት {selectedPillar.order}
              </span>
              <span className="text-xs text-stone-600 font-serif-ethiopic">
                ግዕዝ፡ {selectedPillar.geezHeading}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#80182a] font-serif-ethiopic mt-1">
              {selectedPillar.titleAmharic}
            </h2>
            <span className="text-xs text-stone-500">{selectedPillar.titleEnglish}</span>
          </div>

          <button
            onClick={handleCopyText}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-stone-800 text-xs border border-amber-200 transition self-start sm:self-auto cursor-pointer shadow-sm font-semibold"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "ተገልብጧል" : "ማብራሪያውን ገልብጥ"}</span>
          </button>
        </div>

        {/* Core Doctrine Definition */}
        <div className="p-5 rounded-xl bg-amber-50/80 border-2 border-[#c68a18]/40 space-y-2 shadow-sm">
          <span className="text-xs font-bold text-[#80182a] font-serif-ethiopic uppercase tracking-wider block">
            ፩. ሥነ-መለኮታዊ መሠረት (Theological Core Doctrine)
          </span>
          <p className="text-sm sm:text-base font-serif-ethiopic text-stone-900 leading-relaxed">
            {selectedPillar.theologicalCore}
          </p>
        </div>

        {/* Scriptural Proofs Grid */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-[#80182a] font-serif-ethiopic uppercase tracking-wider block">
            ፪. የመጽሐፍ ቅዱስ ማስረጃዎች (Scriptural Proofs & Exegesis)
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {selectedPillar.scripturalProofs.map((sp, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-white border border-amber-200/90 space-y-2 shadow-sm">
                <span className="text-xs font-bold text-[#80182a] font-serif-ethiopic block">
                  {sp.reference}
                </span>
                <p className="text-xs text-stone-800 font-serif-ethiopic italic leading-relaxed bg-[#faf7f0] p-2.5 rounded-lg border border-[#b47614]/20">
                  “{sp.text}”
                </p>
                <p className="text-xs text-stone-700 font-serif-ethiopic leading-relaxed">
                  {sp.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Patristic Writings */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-[#80182a] font-serif-ethiopic uppercase tracking-wider block">
            ፫. የቅዱሳን አበው ምስክርነት (Patristic Quotations & Writings)
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {selectedPillar.patristicWritings.map((pw, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 space-y-1.5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#80182a] font-serif-ethiopic">
                    {pw.father}
                  </span>
                  <span className="text-[10px] text-stone-500 font-serif-ethiopic">
                    {pw.work}
                  </span>
                </div>
                <p className="text-xs font-serif-ethiopic text-stone-800 italic leading-relaxed">
                  "{pw.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Counter Arguments Answered */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-emerald-800 font-serif-ethiopic uppercase tracking-wider block">
            ፬. ለተለመዱ ጥያቄዎችና ተቃውሞዎች የተሰጠ መጽሐፍ ቅዱሳዊ ምላሽ (Objections Answered)
          </span>
          {selectedPillar.counterArgumentsAnswered.map((ca, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-white border border-amber-200/90 space-y-2 text-xs font-serif-ethiopic shadow-sm">
              <div className="flex items-start gap-2 text-[#80182a]">
                <HelpCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="font-bold">{ca.misconception}</span>
              </div>
              <p className="text-stone-800 leading-relaxed bg-emerald-50/50 p-3 rounded-lg border border-emerald-700/15">
                {ca.orthodoxBiblicalResponse}
              </p>
            </div>
          ))}
        </div>

        {/* Liturgical Significance & Prayer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-serif-ethiopic">
          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1.5">
            <span className="text-xs font-bold text-[#80182a] uppercase block">
              በቅዳሴና በዕለታዊ ክርስቲያናዊ ሕይወት ያለው ቦታ
            </span>
            <p className="text-stone-700 leading-relaxed">
              {selectedPillar.liturgicalAndPracticalLife}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-50 to-amber-100/70 border border-[#c68a18]/40 space-y-1.5">
            <span className="text-xs font-bold text-[#80182a] uppercase block">
              የዕለቱ ጸሎትና ያሬዳዊ ምስጋና
            </span>
            <p className="text-stone-800 italic leading-relaxed">
              "{selectedPillar.prayerOrHymn}"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
