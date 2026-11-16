import React, { useState } from "react";
import { Navbar } from "./components/Navbar.tsx";
import { LiveTeacherView } from "./views/LiveTeacherView.tsx";
import { BibleStudyView } from "./views/BibleStudyView.tsx";
import { ChristianEthicsView } from "./views/ChristianEthicsView.tsx";
import { SevenMysteriesView } from "./views/SevenMysteriesView.tsx";
import { ChristLoveEternalLifeView } from "./views/ChristLoveEternalLifeView.tsx";
import { OrthodoxTheologyView } from "./views/OrthodoxTheologyView.tsx";
import { ApologeticsView } from "./views/ApologeticsView.tsx";
import { ChurchHistoryView } from "./views/ChurchHistoryView.tsx";
import { PreacherAssistantView } from "./views/PreacherAssistantView.tsx";
import { SourceLibraryView } from "./views/SourceLibraryView.tsx";
import { SynaxariumHymnsView } from "./views/SynaxariumHymnsView.tsx";
import { MezmureDawitView } from "./views/MezmureDawitView.tsx";
import { OrthodoxPillarsView } from "./views/OrthodoxPillarsView.tsx";
import { SupportedLanguage, LearningLevel } from "./types";
import { Eye, X, Volume2 } from "lucide-react";
import { celestialAudio } from "./utils/celestialAudio.ts";

export default function App() {
  const [currentTab, setCurrentTab] = useState("teacher");
  const [language, setLanguage] = useState<SupportedLanguage>("Amharic");
  const [learningLevel, setLearningLevel] = useState<LearningLevel>("Intermediate");
  const [isMuted, setIsMuted] = useState(false);
  const [showFullHeavenModal, setShowFullHeavenModal] = useState(false);
  const [paradiseMode, setParadiseMode] = useState<"balanced" | "vivid" | "parchment">("balanced");
  const [isCelestialAudioPlaying, setIsCelestialAudioPlaying] = useState(false);

  const handleToggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleToggleCelestialChimes = () => {
    const playing = celestialAudio.toggleAmbientCelestialMusic((state) => {
      setIsCelestialAudioPlaying(state);
    });
    setIsCelestialAudioPlaying(playing);
  };

  return (
    <div className="min-h-screen text-stone-900 flex flex-col font-sans selection:bg-[#80182a] selection:text-[#fffdfa] relative overflow-x-hidden">
      {/* Subtle Atmospheric Heavenly Gates Backdrop */}
      <div
        className={`fixed inset-0 pointer-events-none z-0 bg-cover bg-center bg-no-repeat transition-opacity duration-700 ${
          paradiseMode === "vivid"
            ? "opacity-30"
            : paradiseMode === "balanced"
            ? "opacity-15"
            : "opacity-5"
        }`}
        style={{
          backgroundImage: "url('/assets/aistudio/image_e9209409.png')",
          filter: "saturate(1.1) brightness(1.04)",
        }}
      />
      <div className="fixed inset-0 pointer-events-none z-0 bg-gradient-to-b from-[#faf7f0]/80 via-[#faf7f0]/75 to-[#f5efe0]/85" />

      {/* Strict 3-Zone Header */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        language={language}
        onChangeLanguage={setLanguage}
        learningLevel={learningLevel}
        onChangeLevel={setLearningLevel}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      {/* Sanctuary Ambiance Workspace Strip (Below Header) */}
      <div className="relative z-10 border-b border-[#b47614]/15 bg-[#fffdf8]/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-stone-600 font-serif-ethiopic">
            <span className="text-[#80182a] font-bold">✝</span>
            <span>LIQU YOHANNES AFEWORK</span>
            <span aria-hidden="true">·</span>
            <span className="hidden sm:inline">ዮሐንስ 10:9 — "እኔ የበጎች በር ነኝ"</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleCelestialChimes}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                isCelestialAudioPlaying
                  ? "bg-[#80182a] text-white border-[#80182a]"
                  : "bg-white text-stone-700 border-[#b47614]/25 hover:bg-amber-50"
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span className="font-serif-ethiopic">
                {isCelestialAudioPlaying ? "የሰማይ ማኅሌት (Playing)" : "የሰማይ ቃጭል (Chimes)"}
              </span>
            </button>

            <div className="hidden sm:flex items-center gap-0.5 bg-[#faf5e9] p-0.5 rounded-lg border border-[#b47614]/25">
              {(
                [
                  { id: "balanced", label: "Balanced" },
                  { id: "vivid", label: "Sanctuary" },
                  { id: "parchment", label: "Parchment" },
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => setParadiseMode(mode.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                    paradiseMode === mode.id
                      ? "bg-white text-[#80182a] shadow-xs"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowFullHeavenModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-stone-700 border border-[#b47614]/25 hover:bg-amber-50 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <Eye className="w-3.5 h-3.5 text-[#80182a]" />
              <span className="font-serif-ethiopic">የገነት ደጅ</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sanctuary Artwork Modal */}
      {showFullHeavenModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
          <div className="relative max-w-4xl w-full bg-[#fffdf8] rounded-2xl overflow-hidden border border-[#b47614]/50 shadow-2xl flex flex-col">
            <div className="px-5 py-4 bg-[#80182a] text-white flex items-center justify-between">
              <div>
                <h3 className="text-base sm:text-lg font-bold font-serif-ethiopic">
                  የመንግሥተ ሰማያትና የገነት ደጅ (The Golden Gate of Heaven & Paradise)
                </h3>
                <p className="text-xs text-amber-200 font-serif-ethiopic">
                  "እኔ የበጎች በር ነኝ... በእኔ የሚገባ ቢኖር ይድናል" (ዮሐንስ 10:9)
                </p>
              </div>
              <button
                onClick={() => setShowFullHeavenModal(false)}
                className="p-2 rounded-lg bg-white/15 hover:bg-white/25 text-white transition cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-amber-50">
              <img
                src="/assets/aistudio/image_e9209409.png"
                alt="Heavenly Gates of Paradise"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
              <p className="absolute bottom-4 left-5 right-5 text-white text-xs sm:text-sm font-serif-ethiopic text-center">
                የወርቁ ጎዳና፣ የኤደን ገነት አበቦች፣ ቅዱሳን መላእክትና በክብር የተከፈተው የመንግሥተ ሰማያት በር።
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 pb-12 relative z-10">
        {currentTab === "teacher" && (
          <LiveTeacherView
            language={language}
            learningLevel={learningLevel}
            isMuted={isMuted}
            onExploreTopic={(topic) => {
              if (topic.includes("ምሥጢራት") || topic.includes("ምስጢር")) {
                setCurrentTab("mysteries");
              } else if (topic.includes("ማር ይስሐቅ") || topic.includes("ትሕትና")) {
                setCurrentTab("ethics");
              } else if (topic.includes("ዳዊት") || topic.includes("መዝሙር")) {
                setCurrentTab("mezmur_dawit");
              } else if (topic.includes("አምላክነት") || topic.includes("ሥላሴ") || topic.includes("ታቦት")) {
                setCurrentTab("six_pillars");
              }
            }}
          />
        )}
        {currentTab === "bible" && <BibleStudyView language={language} />}
        {currentTab === "ethics" && <ChristianEthicsView language={language} />}
        {currentTab === "mysteries" && <SevenMysteriesView language={language} />}
        {currentTab === "love_journey" && <ChristLoveEternalLifeView language={language} />}
        {(currentTab === "theology" || currentTab === "geez") && (
          <OrthodoxTheologyView language={language} />
        )}
        {currentTab === "apologetics" && <ApologeticsView language={language} />}
        {currentTab === "history" && <ChurchHistoryView language={language} />}
        {currentTab === "preacher" && <PreacherAssistantView language={language} />}
        {currentTab === "mezmur_dawit" && <MezmureDawitView language={language} />}
        {currentTab === "six_pillars" && <OrthodoxPillarsView language={language} />}
        {currentTab === "synaxarium_hymns" && <SynaxariumHymnsView language={language} />}
        {currentTab === "sources" && <SourceLibraryView language={language} />}
      </main>

      {/* Clean Editorial Footer */}
      <footer className="relative z-10 bg-[#fffdf8]/95 border-t border-[#b47614]/25 text-stone-700 py-8 px-4 sm:px-6 text-xs font-serif-ethiopic">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
          <div className="space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-[#80182a] font-bold">✝</span>
              <span className="text-base font-bold gold-gradient-text">
                ሊቁ ዮሐንስ አፈወርቅ · LIQU YOHANNES AFEWORK
              </span>
            </div>
            <p className="text-stone-600 max-w-xl leading-relaxed">
              Evidence-grounded Christian AI educational teacher rooted in the 81-book Ethiopian Orthodox Tewahedo Canon, Patristic theology, and Christian ethics.
            </p>
          </div>

          <div className="space-y-1 text-center md:text-right">
            <div className="text-xs sm:text-sm font-bold text-[#80182a]">
              ✞ በዲያቆን ኃይለሚካኤል ተስፋዬ የተዘጋጀ · Built by Deacon Hailemichael Tesfaye
            </div>
            <p className="text-[11px] text-stone-500">
              © 2026 ሊቁ ዮሐንስ አፈወርቅ · All Scripture & Patristic citations grounded in verified canonical sources
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
