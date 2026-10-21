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
import { Eye, X, Sparkles, Volume2, VolumeX, Sun, Feather } from "lucide-react";
import { celestialAudio } from "./utils/celestialAudio.ts";

export default function App() {
  const [currentTab, setCurrentTab] = useState("teacher");
  const [language, setLanguage] = useState<SupportedLanguage>("Amharic");
  const [learningLevel, setLearningLevel] = useState<LearningLevel>("Intermediate");
  const [isMuted, setIsMuted] = useState(false);
  const [showFullHeavenModal, setShowFullHeavenModal] = useState(false);
  const [paradiseMode, setParadiseMode] = useState<"vivid" | "balanced" | "parchment">("vivid");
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
    <div className="min-h-screen text-stone-900 flex flex-col font-sans selection:bg-[#80182a] selection:text-[#fffdfa] relative overflow-hidden bg-transparent">
      {/* ========================================================
          PARADISE & HEAVENLY GATES CELESTIAL BACKDROP ASSET
          (የመንግሥተ ሰማያት ደጅ፣ የወርቁ ጎዳና፣ መላእክቱና ክርስቶስ)
          ======================================================== */}
      {/* 1. Real Uploaded Golden Gates of Heaven & Angels Panorama Asset */}
      <div 
        className={`fixed inset-0 pointer-events-none z-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ${
          paradiseMode === "vivid"
            ? "opacity-75 scale-102"
            : paradiseMode === "balanced"
            ? "opacity-55 scale-100"
            : "opacity-35 scale-100"
        }`}
        style={{
          backgroundImage: "url('/assets/aistudio/image_e9209409.png')",
          filter: "saturate(1.3) contrast(1.08) brightness(1.05)",
        }}
      />

      {/* 2. Soft Luminous Sunlight & Celestial Mist Overlay */}
      <div 
        className={`fixed inset-0 pointer-events-none z-0 transition-opacity duration-700 ${
          paradiseMode === "vivid"
            ? "bg-gradient-to-b from-[#fefbf4]/60 via-[#fef9ee]/45 to-[#fdf7e8]/65"
            : "bg-gradient-to-b from-[#fefbf4]/80 via-[#fef9ee]/60 to-[#fdf7e8]/85"
        }`} 
      />

      {/* 3. Divine Sunbeams from Heaven (Streaming Warm Golden God Rays) */}
      <div className="fixed -top-32 left-1/2 -translate-x-1/2 w-[1200px] h-[580px] heavenly-sunbeam rounded-full rotate-12 pointer-events-none z-0 opacity-70" />
      <div className="fixed -top-40 right-10 w-[850px] h-[520px] heavenly-sunbeam-alt rounded-full -rotate-15 pointer-events-none z-0 opacity-60" />
      <div className="fixed top-1/4 -left-32 w-[650px] h-[650px] bg-amber-200/25 rounded-full blur-[130px] pointer-events-none z-0" />
      <div className="fixed bottom-10 right-10 w-[750px] h-[520px] bg-emerald-200/25 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* 4. Floating Golden Sparks & Sacred Stars */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
        <span className="absolute top-[8%] left-[10%] text-amber-500/70 text-sm dust-particle">✦</span>
        <span className="absolute top-[16%] right-[15%] text-amber-600/60 text-base dust-particle" style={{ animationDelay: "1.2s" }}>✧</span>
        <span className="absolute top-[32%] left-[5%] text-[#80182a]/55 text-sm dust-particle" style={{ animationDelay: "2.4s" }}>✞</span>
        <span className="absolute top-[48%] right-[7%] text-emerald-600/60 text-sm dust-particle" style={{ animationDelay: "3.6s" }}>✦</span>
        <span className="absolute top-[68%] left-[12%] text-amber-600/60 text-sm dust-particle" style={{ animationDelay: "1.8s" }}>✥</span>
        <span className="absolute top-[84%] right-[20%] text-amber-500/60 text-base dust-particle" style={{ animationDelay: "4.5s" }}>✧</span>
      </div>

      {/* Top Miracle Ambiance & Paradise Bar */}
      <div className="relative z-30 bg-gradient-to-r from-amber-100/95 via-white/95 to-amber-100/95 border-b border-[#c68a18]/40 px-3 py-1.5 backdrop-blur-md flex flex-wrap items-center justify-between gap-2 text-xs font-serif-ethiopic shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-[#80182a] text-sm animate-pulse font-bold">✝</span>
          <span className="font-bold text-stone-800 hidden sm:inline">
            መንግሥተ ሰማያትና ገነት (The Heavenly Kingdom & Paradise of Eden)
          </span>
          <span className="text-[11px] text-[#80182a] bg-amber-100/80 px-2 py-0.5 rounded-full border border-amber-300">
            ዮሐንስ 10:9 • "እኔ የበጎች በር ነኝ"
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Ambient Celestial Chimes Sound Toggle */}
          <button
            onClick={handleToggleCelestialChimes}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border transition cursor-pointer ${
              isCelestialAudioPlaying
                ? "bg-gradient-to-r from-[#80182a] to-[#a81c37] text-white border-amber-300 shadow-sm"
                : "bg-white/80 text-stone-700 border-amber-300 hover:bg-amber-50"
            }`}
            title="የሰማያዊ ቃጭልና ማኅሌት ድምፅ (Toggle Ambient Chimes & Harp)"
          >
            <Volume2 className={`w-3.5 h-3.5 ${isCelestialAudioPlaying ? "text-amber-200 animate-spin-slow" : "text-[#80182a]"}`} />
            <span>{isCelestialAudioPlaying ? "የሰማይ ቃጭል እየተሰማ ነው ♫" : "የሰማይ ቃጭል/ማኅሌት አጫውት"}</span>
          </button>

          {/* Paradise Radiance Mode Selector */}
          <div className="flex items-center gap-1 bg-white/80 p-0.5 rounded-full border border-amber-200 text-[10px]">
            <button
              onClick={() => setParadiseMode("vivid")}
              className={`px-2 py-0.5 rounded-full transition cursor-pointer font-bold ${
                paradiseMode === "vivid"
                  ? "bg-[#80182a] text-white shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
              title="ሙሉ የገነት ግርማ (Vivid Paradise with Angels & Golden Gates)"
            >
              ልዕለ-ተፈጥሯዊ ገነት
            </button>
            <button
              onClick={() => setParadiseMode("balanced")}
              className={`px-2 py-0.5 rounded-full transition cursor-pointer font-bold ${
                paradiseMode === "balanced"
                  ? "bg-[#80182a] text-white shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              የተመጠነ
            </button>
            <button
              onClick={() => setParadiseMode("parchment")}
              className={`px-2 py-0.5 rounded-full transition cursor-pointer font-bold ${
                paradiseMode === "parchment"
                  ? "bg-[#80182a] text-white shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              የብራና ጸሎት
            </button>
          </div>

          {/* View Full Artwork Modal Button */}
          <button
            onClick={() => setShowFullHeavenModal(true)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-500 to-[#c68a18] text-white text-[11px] font-bold shadow-sm hover:brightness-110 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden md:inline">የገነት ደጅ</span>
          </button>
        </div>
      </div>

      {/* Floating Golden Gates Quick View Button */}
      <div className="fixed bottom-5 right-5 z-40 hidden sm:block">
        <button
          onClick={() => setShowFullHeavenModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#80182a] to-[#c68a18] text-white text-xs font-bold font-serif-ethiopic shadow-2xl hover:brightness-110 border-2 border-amber-200 cursor-pointer transition transform hover:scale-105"
        >
          <Sparkles className="w-4 h-4 text-amber-200 animate-spin-slow" />
          <span>የመንግሥተ ሰማያት ደጅን ተመልከት (View Heavenly Gates)</span>
        </button>
      </div>

      {/* Full Paradise Panorama Modal */}
      {showFullHeavenModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
          <div className="relative max-w-4xl w-full bg-[#fdfbf6] rounded-3xl overflow-hidden border-3 border-[#c68a18] shadow-2xl flex flex-col">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 bg-gradient-to-r from-[#80182a] via-[#a81c37] to-[#80182a] text-white flex items-center justify-between border-b-2 border-[#c68a18]">
              <div className="flex items-center gap-2.5">
                <span className="text-xl">✝</span>
                <div>
                  <h3 className="text-base sm:text-lg font-bold font-serif-ethiopic">
                    የመንግሥተ ሰማያትና የገነት ደጅ (The Golden Gate of Heaven & Paradise)
                  </h3>
                  <span className="text-xs text-amber-200 font-serif-ethiopic">
                    "እኔ የበጎች በር ነኝ... በእኔ የሚገባ ቢኖር ይድናል" (ዮሐንስ 10:9)
                  </span>
                </div>
              </div>
              <button
                onClick={() => setShowFullHeavenModal(false)}
                className="p-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* High-Resolution Artwork View */}
            <div className="relative aspect-[4/3] sm:aspect-video w-full overflow-hidden bg-amber-50">
              <img
                src="/assets/aistudio/image_e9209409.png"
                alt="Heavenly Gates of Paradise"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white text-xs sm:text-sm font-serif-ethiopic drop-shadow-lg text-center bg-black/50 backdrop-blur-md p-3 rounded-2xl border border-white/20">
                የወርቁ ጎዳና፣ የኤደን ገነት አበቦች፣ ቅዱሳን መላእክትና በክብር የተከፈተው የመንግሥተ ሰማያት በር በጌታችን በኢየሱስ ክርስቶስ አቀባበል።
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Top Navigation */}
      <div className="relative z-20">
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
      </div>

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

        {currentTab === "love_journey" && (
          <ChristLoveEternalLifeView language={language} />
        )}

        {(currentTab === "theology" || currentTab === "geez") && (
          <OrthodoxTheologyView language={language} />
        )}

        {currentTab === "apologetics" && <ApologeticsView language={language} />}

        {currentTab === "history" && <ChurchHistoryView language={language} />}

        {currentTab === "preacher" && <PreacherAssistantView language={language} />}

        {currentTab === "mezmur_dawit" && <MezmureDawitView language={language} />}

        {currentTab === "six_pillars" && (
          <OrthodoxPillarsView language={language} />
        )}

        {currentTab === "synaxarium_hymns" && (
          <SynaxariumHymnsView language={language} />
        )}

        {currentTab === "sources" && <SourceLibraryView language={language} />}
      </main>

      {/* Reverent Ethiopian Christian Footer with Official Deacon Hailemichael Tesfaye Credit */}
      <footer className="relative z-10 bg-gradient-to-b from-[#fffdfa]/95 via-[#fbf7ed]/98 to-[#f4ecd8] border-t-2 border-[#c68a18]/60 text-stone-800 py-10 px-4 text-xs font-serif-ethiopic shadow-xl backdrop-blur-md">
        {/* Glowing Ambient Light Line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-[2px] bg-gradient-to-r from-transparent via-[#c68a18] to-transparent shadow-[0_0_10px_rgba(198,138,24,0.6)]" />

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#80182a] to-[#c68a18] flex items-center justify-center text-[#fffdfa] font-serif font-bold shadow-md">
                ✝
              </span>
              <span className="text-lg sm:text-xl font-bold gold-gradient-text tracking-wide">
                ሊቁ ዮሐንስ አፈወቅ (LIQU YOHANNES AFEWOK)
              </span>
              <span className="hidden sm:inline-block px-2.5 py-0.5 text-[10px] font-bold bg-[#80182a] text-[#fffdfa] rounded-full border border-[#c68a18]/60 shadow-sm">
                የኦርቶዶክስ ተዋሕዶ ዲጂታል መምህር
              </span>
            </div>
            <p className="text-stone-600 text-xs max-w-xl leading-relaxed">
              ሊቁ ዮሐንስ አፈወቅ — an evidence-grounded AI educational teacher for Christian and Ethiopian Orthodox Tewahedo studies. Grounded in the Gospel of Jesus Christ, Holy Scripture (81-book canon), the Seven Mysteries, Church Fathers, and Christian ethics.
            </p>
          </div>

          <div className="space-y-2.5 text-center md:text-right">
            {/* Prominent Author Attribution requested by user */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-50 via-white to-amber-50 border-2 border-[#c68a18] shadow-[0_4px_20px_rgba(198,138,24,0.2)]">
              <span className="text-[#80182a] text-base drop-shadow animate-pulse font-bold">✞</span>
              <span className="text-xs sm:text-sm font-bold text-[#80182a] font-serif-ethiopic">
                በዲያቆን ኃይለሚካኤል ተስፋዬ የተዘጋጀ (Built by Deacon Hailemichael Tesfaye)
              </span>
            </div>
            <p className="text-[11px] text-stone-600 font-serif-ethiopic">
              ይህ ሥርዓት በሃይማኖተ አበው፣ በፍትሐ ነገሥትና በቀኖናዊ መጻሕፍት ላይ የተመሠረተ ነው።
            </p>
            <p className="text-[10px] text-stone-500">
              © 2026 ሊቁ ዮሐንስ አፈወቅ • All Scripture, Patristic citations & Liturgical resources verified
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
