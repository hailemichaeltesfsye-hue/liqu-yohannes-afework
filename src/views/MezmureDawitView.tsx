import React, { useState } from "react";
import {
  BookOpen,
  Volume2,
  Calendar,
  Sparkles,
  Search,
  ExternalLink,
  Play,
  Pause,
  Copy,
  Check,
  Video,
} from "lucide-react";
import { DAILY_PSALM_DIVISIONS, SAMPLE_PSALMS, PsalmEntry } from "../../server/data/psalmsData.ts";
import { SupportedLanguage } from "../types";

interface MezmureDawitViewProps {
  language: SupportedLanguage;
}

export const MezmureDawitView: React.FC<MezmureDawitViewProps> = () => {
  const [selectedDay, setSelectedDay] = useState<string>("ሰኞ");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPsalm, setSelectedPsalm] = useState<PsalmEntry>(SAMPLE_PSALMS[0]);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  const activeDivision =
    DAILY_PSALM_DIVISIONS.find((d) => d.day === selectedDay) || DAILY_PSALM_DIVISIONS[0];

  const psalmsForDay = SAMPLE_PSALMS.filter((p) => p.day === selectedDay);

  const speakGeez = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.85;
      u.onend = () => setIsPlayingAudio(false);
      setIsPlayingAudio(true);
      window.speechSynthesis.speak(u);
    }
  };

  const handleCopyPsalm = () => {
    const textToCopy = `${selectedPsalm.titleGeez}\n${selectedPsalm.titleAmharic}\n\nግዕዝ፡\n${selectedPsalm.keyVerseGeez}\n\nአማርኛ፡\n${selectedPsalm.keyVerseAmharic}\n\nጭብጥ፡ ${selectedPsalm.theme}\nትንቢት፡ ${selectedPsalm.messianicSignificance}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 text-stone-900">
      {/* Top Banner (Luminous Paradise Style) */}
      <div className="bg-white/95 border-2 border-[#c68a18]/45 rounded-2xl p-5 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[#80182a] text-xl font-serif">✝</span>
            <h1 className="text-xl sm:text-2xl font-bold text-[#80182a] font-serif-ethiopic">
              መዝሙረ ዳዊት በግዕዝና በአማርኛ (150 Psalms of David)
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-stone-700 mt-1 font-serif-ethiopic">
            በሰባቱ ዕለታት የተከፋፈለ የዳዊት መዝሙር (ሰኞ እስከ እሑድ) • ትንቢተ መሲሕና ምስጢራተ ቤተ ክርስቲያን
          </p>
        </div>

        {/* Video Chanting Stream Button */}
        <button
          onClick={() => setShowVideoModal(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#80182a] to-[#a81c37] hover:brightness-105 text-white border border-[#c68a18] text-xs sm:text-sm font-serif-ethiopic flex items-center gap-2 shadow-md cursor-pointer transition whitespace-nowrap font-bold"
        >
          <Video className="w-4 h-4 text-amber-200" />
          <span>መዝሙረ ዳዊት በዜማ (Live Chanting Video)</span>
        </button>
      </div>

      {/* Video Modal if active */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border-2 border-[#c68a18] rounded-2xl p-4 sm:p-6 max-w-4xl w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-amber-900/10">
              <div className="flex items-center gap-2">
                <Video className="w-5 h-5 text-[#80182a]" />
                <h3 className="text-base font-bold text-[#80182a] font-serif-ethiopic">
                  መዝሙረ ዳዊት ሙሉው በዜማ (Mezmure Dawit Chanting)
                </h3>
              </div>
              <button
                onClick={() => setShowVideoModal(false)}
                className="text-stone-600 hover:text-[#80182a] text-sm px-2.5 py-1 rounded-lg bg-stone-100 border border-stone-200 cursor-pointer font-bold"
              >
                ✕ ዝጋ (Close)
              </button>
            </div>

            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black shadow-inner">
              <iframe
                src="https://www.youtube-nocookie.com/embed/trXC__1BSUc?autoplay=1"
                title="መዝሙረ ዳዊት በዜማ"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <p className="text-xs text-stone-600 font-serif-ethiopic text-center">
              የ150ው የዳዊት መዝሙር ንባብና ያሬዳዊ ዜማ ማዳመጫ • ጸሎታችሁ በእግዚአብሔር ፊት ያርግልን።
            </p>
          </div>
        </div>
      )}

      {/* 7 Days Canonical Division Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {DAILY_PSALM_DIVISIONS.map((div) => {
          const isSelected = selectedDay === div.day;
          return (
            <button
              key={div.day}
              onClick={() => setSelectedDay(div.day as any)}
              className={`p-3 rounded-xl border text-center transition flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? "bg-gradient-to-r from-[#80182a] to-[#a81c37] text-white border-[#c68a18] shadow-md font-bold"
                  : "bg-white/90 text-stone-800 border-amber-200/80 hover:border-[#c68a18] shadow-sm"
              }`}
            >
              <div className="flex items-center justify-center gap-1 mb-1">
                <Calendar className={`w-3.5 h-3.5 ${isSelected ? "text-amber-200" : "text-[#80182a]"}`} />
                <span className="text-xs font-serif-ethiopic font-bold">{div.day}</span>
              </div>
              <span className={`text-[11px] font-bold block truncate ${isSelected ? "text-amber-100" : "text-[#80182a]"}`}>
                {div.range.split(" ")[0]} {div.range.split(" ")[1]}
              </span>
              <span className={`text-[10px] block mt-0.5 truncate ${isSelected ? "text-amber-200/80" : "text-stone-500"}`}>
                {div.psalmsCount} መዝሙራት
              </span>
            </button>
          );
        })}
      </div>

      {/* Daily Overview Info Card */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-amber-50/90 via-white to-amber-50/90 border border-[#c68a18]/40 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs font-serif-ethiopic shadow-sm">
        <div>
          <span className="text-[#80182a] font-bold block text-sm">
            የ{activeDivision.day} ጸሎት ክፍለ-ጊዜ፡ {activeDivision.range}
          </span>
          <p className="text-stone-700 mt-0.5 leading-relaxed">
            {activeDivision.spiritualFocus}
          </p>
        </div>
        <div className="p-2.5 rounded-lg bg-amber-100/70 border border-amber-200 text-stone-800 italic">
          {activeDivision.highlight}
        </div>
      </div>

      {/* Psalms List & Reading Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column - Psalm selector (4 cols) */}
        <div className="lg:col-span-4 space-y-2.5">
          <span className="text-xs font-bold text-stone-700 block px-1 font-serif-ethiopic">
            የ{selectedDay} መዝሙራት ዝርዝር፡
          </span>

          {psalmsForDay.length > 0 ? (
            psalmsForDay.map((p) => {
              const isSelected = selectedPsalm.number === p.number;
              return (
                <button
                  key={p.number}
                  onClick={() => setSelectedPsalm(p)}
                  className={`w-full text-left p-3.5 rounded-xl border transition flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? "bg-gradient-to-r from-[#80182a] to-[#a81c37] text-white border-[#c68a18] shadow-md font-bold"
                      : "bg-white/95 text-stone-800 border-amber-200 hover:border-[#c68a18] shadow-sm"
                  }`}
                >
                  <div>
                    <h3 className="text-xs sm:text-sm font-serif-ethiopic">
                      {p.titleAmharic}
                    </h3>
                    <span className={`text-[10px] block mt-0.5 ${isSelected ? "text-amber-200" : "text-stone-500"}`}>
                      {p.titleGeez}
                    </span>
                  </div>
                  <span className={`text-xs font-serif ${isSelected ? "text-amber-200" : "text-[#80182a]"}`}>✞</span>
                </button>
              );
            })
          ) : (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-stone-700 font-serif-ethiopic">
              የ{selectedDay} ሙሉ የንባብ ክፍሎች በቅርጫፍ ተዘጋጅተዋል፤ መዝሙር 1፣ 2፣ 23፣ 45፣ 51፣ 68፣ 110፣ 132 እና 150 ንዑሳን ናሙናዎች ከታች ተካተዋል።
            </div>
          )}

          {/* Quick links to all famous psalms */}
          <div className="pt-2">
            <span className="text-[11px] font-bold text-[#80182a] block mb-1.5 font-serif-ethiopic">
              ዐበይት የዳዊት መዝሙራት (Famous Psalms):
            </span>
            <div className="flex flex-wrap gap-1.5">
              {SAMPLE_PSALMS.map((s) => (
                <button
                  key={s.number}
                  onClick={() => {
                    setSelectedDay(s.day);
                    setSelectedPsalm(s);
                  }}
                  className={`text-[11px] px-2.5 py-1 rounded-lg border font-serif-ethiopic transition cursor-pointer ${
                    selectedPsalm.number === s.number
                      ? "bg-[#80182a] text-white font-bold border-[#c68a18]"
                      : "bg-white text-stone-800 border-amber-200 hover:border-[#c68a18]"
                  }`}
                >
                  መዝ {s.number}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Selected Psalm Detailed Reading (8 cols) */}
        <div className="lg:col-span-8">
          <div className="bg-white/95 border-2 border-[#c68a18]/45 rounded-2xl p-6 sm:p-8 shadow-lg space-y-6">
            {/* Header with Title and Speech button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-amber-900/10 gap-3">
              <div>
                <span className="text-xs text-[#80182a] uppercase tracking-wider font-bold block font-serif-ethiopic">
                  የዕለቱ ጸሎተ ዳዊት ({selectedPsalm.day})
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#80182a] font-serif-ethiopic mt-0.5">
                  {selectedPsalm.titleAmharic}
                </h2>
                <span className="text-xs text-stone-600 font-serif-ethiopic">
                  ግዕዝ፡ {selectedPsalm.titleGeez}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => speakGeez(selectedPsalm.keyVerseGeez)}
                  className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#80182a] to-[#a81c37] text-white text-xs font-serif-ethiopic border border-[#c68a18] flex items-center gap-1.5 transition shadow cursor-pointer font-bold"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{isPlayingAudio ? "እያነበበ ነው..." : "በግዕዝ አድምጥ"}</span>
                </button>
                <button
                  onClick={handleCopyPsalm}
                  className="p-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-stone-700 text-xs border border-amber-200 transition cursor-pointer"
                  title="መዝሙሩን ገልብጥ (Copy)"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Ge'ez Original Text Card */}
            <div className="p-5 rounded-xl bg-amber-50/80 border-2 border-[#c68a18]/50 space-y-2 shadow-sm">
              <span className="text-xs font-bold text-[#80182a] font-serif-ethiopic uppercase tracking-wider block">
                ቀዳሚው የግዕዝ ንባብ (Ge'ez Original Psalm)
              </span>
              <p className="text-base sm:text-lg font-serif-ethiopic text-stone-900 leading-relaxed italic border-l-4 border-[#c68a18] pl-4">
                "{selectedPsalm.keyVerseGeez}"
              </p>
            </div>

            {/* Amharic Translation Card */}
            <div className="p-5 rounded-xl bg-white border border-amber-200/90 space-y-2 shadow-sm">
              <span className="text-xs font-bold text-[#80182a] font-serif-ethiopic uppercase tracking-wider block">
                የአማርኛ ትርጉም (Amharic Translation)
              </span>
              <p className="text-sm sm:text-base font-serif-ethiopic text-stone-900 leading-relaxed">
                "{selectedPsalm.keyVerseAmharic}"
              </p>
            </div>

            {/* Spiritual Theme & Messianic Prophecy */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-serif-ethiopic">
              <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 space-y-1.5">
                <span className="text-xs font-bold text-[#80182a] uppercase block">
                  የመዝሙሩ መንፈሳዊ ጭብጥ (Spiritual Theme)
                </span>
                <p className="text-stone-700 leading-relaxed">
                  {selectedPsalm.theme}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-1.5">
                <span className="text-xs font-bold text-emerald-800 uppercase block">
                  ትንቢተ መሲሕ (Messianic Significance)
                </span>
                <p className="text-stone-700 leading-relaxed">
                  {selectedPsalm.messianicSignificance}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
