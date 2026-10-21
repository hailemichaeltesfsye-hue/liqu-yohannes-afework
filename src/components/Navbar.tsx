import React from "react";
import {
  BookOpen,
  GraduationCap,
  Sparkles,
  Volume2,
  VolumeX,
  Compass,
  Scroll,
  Church,
  Scale,
  History,
  Layers,
  Heart,
  ShieldCheck,
  Languages,
  Music,
} from "lucide-react";
import { SupportedLanguage, LearningLevel } from "../types";

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  language: SupportedLanguage;
  onChangeLanguage: (lang: SupportedLanguage) => void;
  learningLevel: LearningLevel;
  onChangeLevel: (level: LearningLevel) => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

const LANGUAGES: SupportedLanguage[] = [
  "Amharic",
  "English",
  "Tigrinya",
  "Afaan Oromo",
  "Ge'ez",
  "Arabic",
  "French",
  "Swahili",
  "Greek",
  "Chinese",
  "Hindi",
];

const LEVELS: LearningLevel[] = [
  "Beginner",
  "Intermediate",
  "Advanced",
  "Theological Student",
  "Teacher / Preacher",
];

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  language,
  onChangeLanguage,
  learningLevel,
  onChangeLevel,
  isMuted,
  onToggleMute,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-[#c68a18]/35 text-stone-900 shadow-md">
      {/* Top Banner with Strict Branding & Ornate Cross Crest */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 sm:py-3 flex items-center justify-between border-b border-amber-900/10">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onSelectTab("teacher")}>
          {/* Imperial Ethiopian Cross Crest */}
          <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#80182a] via-[#a81c37] to-[#dfb13c] p-0.5 shadow-md">
            <div className="w-full h-full rounded-[14px] bg-[#fffdfa] flex items-center justify-center border border-[#dfb13c]/60">
              <span className="text-xl font-bold text-[#80182a] font-serif drop-shadow-sm">
                ✝
              </span>
            </div>
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping opacity-75" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl md:text-2xl font-bold tracking-tight gold-gradient-text font-serif-ethiopic">
                ሊቁ ዮሐንስ አፈወቅ
              </span>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 text-[10px] font-bold bg-[#80182a] text-[#fffdf8] rounded-full border border-[#dfb13c]/60 shadow-sm font-serif-ethiopic">
                ኦርቶዶክሳዊ ዲጂታል መምህር
              </span>
            </div>
            <p className="text-[11px] text-stone-600 font-medium tracking-wide">
              LIQU YOHANNES AFEWOK <span className="text-[#c68a18] font-bold">•</span> Christian AI Teacher & Theological Engine
            </p>
          </div>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Selector */}
          <div className="flex items-center gap-1.5 bg-amber-50/80 px-2.5 py-1.5 rounded-xl border border-[#c68a18]/40 hover:border-[#c68a18] text-xs transition shadow-sm">
            <Languages className="w-3.5 h-3.5 text-[#80182a]" />
            <select
              value={language}
              onChange={(e) => onChangeLanguage(e.target.value as SupportedLanguage)}
              className="bg-transparent text-stone-800 text-xs focus:outline-none cursor-pointer font-serif-ethiopic font-semibold"
            >
              {LANGUAGES.map((l) => (
                <option key={l} value={l} className="bg-white text-stone-900">
                  {l === "Amharic" ? "አማርኛ (Amharic)" : l}
                </option>
              ))}
            </select>
          </div>

          {/* Learning Level */}
          <div className="hidden lg:flex items-center gap-1.5 bg-amber-50/80 px-2.5 py-1.5 rounded-xl border border-[#c68a18]/40 hover:border-[#c68a18] text-xs transition shadow-sm">
            <GraduationCap className="w-3.5 h-3.5 text-[#80182a]" />
            <select
              value={learningLevel}
              onChange={(e) => onChangeLevel(e.target.value as LearningLevel)}
              className="bg-transparent text-stone-800 text-xs focus:outline-none cursor-pointer font-semibold"
            >
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl} className="bg-white text-stone-900">
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          {/* Sound Mute Toggle */}
          <button
            onClick={onToggleMute}
            title={isMuted ? "ድምፅ ክፈት (Unmute Audio)" : "ድምፅ ዝጋ (Mute Audio)"}
            className={`p-2 rounded-xl border transition cursor-pointer shadow-sm ${
              isMuted
                ? "bg-stone-200 text-stone-500 border-stone-300"
                : "bg-gradient-to-r from-[#80182a] to-[#a81c37] text-[#fffdf8] border-[#dfb13c]/60 shadow-[0_2px_8px_rgba(128,24,42,0.25)]"
            }`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Navigation Tabs Bar with Illuminated Manuscript Aesthetic */}
      <nav className="max-w-7xl mx-auto px-4 overflow-x-auto scrollbar-none">
        <div className="flex items-center space-x-1.5 py-2 min-w-max text-xs sm:text-sm font-medium">
          {[
            { id: "teacher", label: "ክፍለ-ትምህርት (Live Teacher)", icon: Sparkles },
            { id: "six_pillars", label: "ስድስቱ መሠረተ-እምነቶች", icon: ShieldCheck },
            { id: "mezmur_dawit", label: "መዝሙረ ዳዊት (150)", icon: Scroll },
            { id: "synaxarium_hymns", label: "ስንክሳር፣ ያሬዳዊ ዜማና ፈተና", icon: Music },
            { id: "bible", label: "የመጽሐፍ ቅዱስ ጥናት", icon: BookOpen },
            { id: "ethics", label: "ክርስትናዊ ሥነ-ምግባር", icon: Compass },
            { id: "mysteries", label: "ሰባቱ ምሥጢራት", icon: Church },
            { id: "love_journey", label: "የክርስቶስ ፍቅርና የዘላለም ሕይወት", icon: Heart },
            { id: "theology", label: "ተዋሕዶ ሥነ-መለኮት", icon: Layers },
            { id: "apologetics", label: "የንጽጽር ሥነ-መለኮት", icon: Scale },
            { id: "history", label: "የቤተ ክርስቲያን ታሪክና ጉባኤያት", icon: History },
            { id: "preacher", label: "የስብከት አጋዥ", icon: GraduationCap },
            { id: "sources", label: "የምንጮች ቤተ-መጻሕፍት", icon: BookOpen },
          ].map((item) => {
            const Icon = item.icon;
            const active = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? "bg-gradient-to-r from-[#80182a] to-[#a81c37] text-[#fffdf8] border border-[#c68a18] shadow-[0_2px_10px_rgba(128,24,42,0.3)] font-bold font-serif-ethiopic scale-[1.02]"
                    : "text-stone-700 hover:text-[#80182a] hover:bg-amber-100/60 border border-transparent font-serif-ethiopic"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? "text-amber-200" : "text-stone-500"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Thin Gold & Crimson Harag Line at the Base of the Header */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-[#c68a18] to-transparent opacity-75" />
    </header>
  );
};
