import React, { useState, useRef, useEffect } from "react";
import {
  BookOpen,
  GraduationCap,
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
  ChevronDown,
  Menu,
  X,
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

const PRIMARY_NAV = [
  { id: "teacher", label: "Classroom" },
  { id: "bible", label: "Scripture" },
  { id: "six_pillars", label: "Six Pillars" },
  { id: "mezmur_dawit", label: "Psalms (150)" },
];

const ALL_STUDIES = [
  { id: "teacher", am: "የቀጥታ ትምህርት አዳራሽ", en: "Live Classroom", icon: GraduationCap },
  { id: "six_pillars", am: "ስድስቱ መሠረተ-እምነቶች", en: "Six Pillars of Faith", icon: ShieldCheck },
  { id: "bible", am: "የመጽሐፍ ቅዱስ ጥናት", en: "81-Book Bible Study", icon: BookOpen },
  { id: "mezmur_dawit", am: "መዝሙረ ዳዊት (150)", en: "Psalms of David", icon: Scroll },
  { id: "synaxarium_hymns", am: "ስንክሳር፣ ያሬዳዊ ዜማና ፈተና", en: "Synaxarium, Zema & Exam", icon: Music },
  { id: "mysteries", am: "ሰባቱ ምሥጢራት", en: "Seven Mysteries", icon: Church },
  { id: "theology", am: "ተዋሕዶ ሥነ-መለኮትና ግዕዝ", en: "Tewahedo Theology & Ge'ez", icon: Layers },
  { id: "ethics", am: "ክርስትናዊ ሥነ-ምግባር", en: "Christian Ethics", icon: Compass },
  { id: "love_journey", am: "የክርስቶስ ፍቅርና የዘላለም ሕይወት", en: "Christ's Love & Eternal Life", icon: Heart },
  { id: "apologetics", am: "የንጽጽር ሥነ-መለኮት", en: "Comparative Theology", icon: Scale },
  { id: "history", am: "የቤተ ክርስቲያን ታሪክና ጉባኤያት", en: "Church History & Councils", icon: History },
  { id: "preacher", am: "የስብከት አጋዥ", en: "Preacher & Sermon Studio", icon: GraduationCap },
  { id: "sources", am: "የምንጮች ቤተ-መጻሕፍት", en: "Verified Source Library", icon: BookOpen },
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
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setDirectoryOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const isSecondaryActive = !PRIMARY_NAV.some((item) => item.id === currentTab);

  return (
    <header className="sticky top-0 z-50 bg-[#fffdf8]/95 backdrop-blur-md border-b border-[#b47614]/25 text-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Clean Single-Line Brand Wordmark */}
        <button
          onClick={() => {
            onSelectTab("teacher");
            setDirectoryOpen(false);
          }}
          title="ሊቁ ዮሐንስ አፈወርቅ | Liqu Yohannes Afework"
          className="text-lg sm:text-xl font-bold tracking-tight gold-gradient-text font-serif-ethiopic whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#80182a] rounded"
        >
          ሊቁ ዮሐንስ አፈወርቅ
        </button>

        {/* Zone 2: Concise Single-Line Navigation Links + Studies Directory */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-700" ref={menuRef}>
          {PRIMARY_NAV.map((item) => {
            const active = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  setDirectoryOpen(false);
                }}
                className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors border-b-2 ${
                  active
                    ? "text-[#80182a] border-[#80182a] font-semibold"
                    : "text-stone-600 border-transparent hover:text-[#80182a]"
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <div className="relative">
            <button
              onClick={() => setDirectoryOpen(!directoryOpen)}
              className={`flex items-center gap-1 py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors border-b-2 ${
                isSecondaryActive || directoryOpen
                  ? "text-[#80182a] border-[#80182a] font-semibold"
                  : "text-stone-600 border-transparent hover:text-[#80182a]"
              }`}
            >
              <span>All Studies</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${directoryOpen ? "rotate-180" : ""}`} />
            </button>

            {directoryOpen && (
              <div className="absolute left-0 mt-3 w-[560px] bg-white border border-[#b47614]/30 rounded-2xl shadow-xl p-4 grid grid-cols-2 gap-1.5 z-50">
                {ALL_STUDIES.map((study) => {
                  const Icon = study.icon;
                  const active = currentTab === study.id;
                  return (
                    <button
                      key={study.id}
                      onClick={() => {
                        onSelectTab(study.id);
                        setDirectoryOpen(false);
                      }}
                      className={`flex items-start gap-2.5 p-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-[#80182a] text-white"
                          : "hover:bg-amber-50/80 text-stone-800"
                      }`}
                    >
                      <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${active ? "text-amber-200" : "text-[#80182a]"}`} />
                      <div className="min-w-0">
                        <div className="text-xs font-bold font-serif-ethiopic truncate">{study.am}</div>
                        <div className={`text-[11px] truncate ${active ? "text-amber-100" : "text-stone-500"}`}>
                          {study.en}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Single Compact Control Group */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#faf5e9] border border-[#b47614]/25 text-xs">
            <Languages className="w-3.5 h-3.5 text-[#80182a] shrink-0" />
            <select
              aria-label="Language"
              value={language}
              onChange={(e) => onChangeLanguage(e.target.value as SupportedLanguage)}
              className="bg-transparent text-stone-800 text-xs font-medium focus:outline-none cursor-pointer font-serif-ethiopic"
            >
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>
                  {l === "Amharic" ? "አማርኛ" : l}
                </option>
              ))}
            </select>
          </div>

          <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#faf5e9] border border-[#b47614]/25 text-xs">
            <GraduationCap className="w-3.5 h-3.5 text-[#80182a] shrink-0" />
            <select
              aria-label="Learning level"
              value={learningLevel}
              onChange={(e) => onChangeLevel(e.target.value as LearningLevel)}
              className="bg-transparent text-stone-800 text-xs font-medium focus:outline-none cursor-pointer"
            >
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={onToggleMute}
            title={isMuted ? "Unmute Audio" : "Mute Audio"}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isMuted
                ? "bg-stone-200 text-stone-700 hover:bg-stone-300"
                : "bg-[#80182a] text-white hover:bg-[#691221]"
            }`}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span className="hidden md:inline">{isMuted ? "Muted" : "Voice On"}</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open study navigation"
            className="lg:hidden p-2 rounded-lg border border-[#b47614]/30 text-stone-700 hover:bg-amber-50 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#b47614]/20 bg-[#fffdf8] px-4 py-3 space-y-2 max-h-[75vh] overflow-y-auto">
          <div className="flex items-center gap-2 pb-2 border-b border-stone-200 sm:hidden">
            <select
              value={language}
              onChange={(e) => onChangeLanguage(e.target.value as SupportedLanguage)}
              className="flex-1 bg-[#faf5e9] border border-[#b47614]/25 rounded-lg px-2.5 py-2 text-xs text-stone-800"
            >
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>
                  {l === "Amharic" ? "አማርኛ (Amharic)" : l}
                </option>
              ))}
            </select>
            <select
              value={learningLevel}
              onChange={(e) => onChangeLevel(e.target.value as LearningLevel)}
              className="flex-1 bg-[#faf5e9] border border-[#b47614]/25 rounded-lg px-2.5 py-2 text-xs text-stone-800"
            >
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {ALL_STUDIES.map((study) => {
              const Icon = study.icon;
              const active = currentTab === study.id;
              return (
                <button
                  key={study.id}
                  onClick={() => {
                    onSelectTab(study.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs cursor-pointer ${
                    active ? "bg-[#80182a] text-white font-semibold" : "text-stone-800 hover:bg-amber-50"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="font-serif-ethiopic truncate">
                    {study.am} · {study.en}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
