import React, { useState, useEffect } from "react";
import {
  Mic,
  MicOff,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Sparkles,
  BookMarked,
  ShieldAlert,
  Flame,
  Bell,
  Hand,
  Eye,
} from "lucide-react";
import { TeacherState } from "../types";
import { celestialAudio } from "../utils/celestialAudio";

interface TeacherAvatarProps {
  state: TeacherState;
  isSpeaking: boolean;
  isListening: boolean;
  onToggleMic: () => void;
  onReplayAudio: () => void;
  topicTitle?: string;
  subtitleSnippet?: string;
  onMuteToggle?: () => void;
  isMuted?: boolean;
}

export const TeacherAvatar: React.FC<TeacherAvatarProps> = ({
  state,
  isSpeaking,
  isListening,
  onToggleMic,
  onReplayAudio,
  topicTitle,
  subtitleSnippet,
  onMuteToggle,
  isMuted = false,
}) => {
  const [isSigningCross, setIsSigningCross] = useState(false);
  const [crossPhase, setCrossPhase] = useState<string>("");
  const [isPlayingBell, setIsPlayingBell] = useState(false);
  const [useHeavenBg, setUseHeavenBg] = useState(true);
  const [activePoint, setActivePoint] = useState<"FOREHEAD" | "CHEST" | "LEFT" | "RIGHT" | "CENTER" | null>(null);

  // When teacher starts teaching, automatically bless with right hand and sign of cross
  useEffect(() => {
    if (state === "TEACHING") {
      triggerSignOfCross();
    }
  }, [state]);

  // Make the Sign of the Cross with Right Hand & AUTOMATIC SACRED VOICE + CELESTIAL CHORD
  // Step 1: Forehead (በስመ አብ) -> Step 2: Chest (ወወልድ) -> Step 3: Left Shoulder (ወመንፈስ) -> Step 4: Right Shoulder (ቅዱስ) -> Step 5: Amen (አሐዱ አምላክ አሜን!)
  const triggerSignOfCross = () => {
    if (isSigningCross) return;
    setIsSigningCross(true);
    setCrossPhase("፩. በስመ አብ (በቀኝ እጁ ወደ ግንባሩ)");
    setActivePoint("FOREHEAD");

    // Play Sacred Choral Chimes corresponding to each sacred point
    celestialAudio.playCrossBlessingChords();

    // AUTOMATIC SACRED CHANT VOICE: Speak the holy prayer aloud in Amharic
    speakSignOfCrossVoice();

    // Step 2: Chest (ወወልድ) at ~0.9s
    setTimeout(() => {
      setCrossPhase("፪. ወወልድ (ወደ ደረቱ)");
      setActivePoint("CHEST");
    }, 950);

    // Step 3: Left shoulder (ወመንፈስ) at ~1.8s
    setTimeout(() => {
      setCrossPhase("፫. ወመንፈስ (ወደ ግራ ትከሻው)");
      setActivePoint("LEFT");
    }, 1850);

    // Step 4: Right shoulder (ቅዱስ) at ~2.7s
    setTimeout(() => {
      setCrossPhase("፬. ቅዱስ (ወደ ቀኝ ትከሻው)");
      setActivePoint("RIGHT");
    }, 2750);

    // Step 5: Center blessing (አሐዱ አምላክ አሜን!) at ~3.4s
    setTimeout(() => {
      setCrossPhase("፭. አሐዱ አምላክ አሜን! ✝ (ይባርካል)");
      setActivePoint("CENTER");
    }, 3400);

    // Finish
    setTimeout(() => {
      setIsSigningCross(false);
      setCrossPhase("");
      setActivePoint(null);
    }, 4500);
  };

  // Automatic Audible Prayer Voice when signing cross
  const speakSignOfCrossVoice = () => {
    try {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const prayer = new SpeechSynthesisUtterance("በስመ አብ፣ ወወልድ፣ ወመንፈስ ቅዱስ፣ አሐዱ አምላክ፣ አሜን።");
        prayer.lang = "am-ET";
        prayer.rate = 0.82;
        prayer.pitch = 0.95;
        window.speechSynthesis.speak(prayer);
      }
    } catch (e) {
      console.error("Speech error during sign of the cross:", e);
    }
  };

  // Play single church bell / chime sound
  const ringChurchBell = () => {
    setIsPlayingBell(true);
    celestialAudio.playBell(523.25, 0.25, 3.0);
    setTimeout(() => setIsPlayingBell(false), 2000);
  };

  const getStatusAmharic = () => {
    switch (state) {
      case "LISTENING":
        return "በጥሞና እያዳመጥኩ ነው... (LISTENING)";
      case "UNDERSTANDING":
        return "የጥያቄውን መሠረት እየመረመርኩ ነው... (UNDERSTANDING)";
      case "SEARCHING SCRIPTURE":
        return "81ዱን መጻሕፍት እየፈለግኩ ነው... (SEARCHING SCRIPTURE)";
      case "CONSULTING SOURCES":
        return "የሊቃውንት ድርሳናትን እየተመለከትኩ ነው... (CONSULTING SOURCES)";
      case "VERIFYING":
        return "ቀኖናዊ ትክክለኛነቱን እያረጋገጥኩ ነው... (VERIFYING)";
      case "TEACHING":
        return "የክርስቶስን ወንጌል በማስተማር ላይ... (TEACHING)";
      default:
        return "ክፍለ-ትምህርቱን ለመጀመር ዝግጁ (READY TO TEACH)";
    }
  };

  const isWorking = state !== "IDLE";
  const shouldAnimateLips = isSpeaking || isSigningCross;

  return (
    <div className="relative overflow-hidden rounded-3xl sacred-card p-6 sm:p-8 text-center border-2 border-[#c68a18]/60 shadow-[0_16px_40px_rgba(180,83,9,0.14)] transition-all duration-500">
      {/* Decorative Traditional Ethiopian Manuscript Corner Ornaments */}
      <div className="absolute top-3 left-3 text-[#c68a18] text-sm select-none opacity-85">✥ ✥</div>
      <div className="absolute top-3 right-3 text-[#c68a18] text-sm select-none opacity-85">✥ ✥</div>
      <div className="absolute bottom-3 left-3 text-[#c68a18] text-sm select-none opacity-85">✥ ✥</div>
      <div className="absolute bottom-3 right-3 text-[#c68a18] text-sm select-none opacity-85">✥ ✥</div>

      {/* Heavenly Golden Light Rays behind the avatar */}
      <div className="absolute -top-16 left-1/4 w-64 h-64 bg-gradient-to-br from-amber-300/40 via-yellow-200/30 to-emerald-300/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 right-1/4 w-64 h-64 bg-gradient-to-tl from-amber-400/30 via-emerald-200/25 to-sky-200/30 rounded-full blur-3xl pointer-events-none" />

      {/* Top Banner with Candlelights, Status, and Heaven Backdrop Toggle */}
      <div className="flex items-center justify-between mb-3 px-2">
        {/* Left Censer Incense & Candle */}
        <div className="flex items-center gap-2 text-amber-600 candle-glow text-xs select-none">
          <div className="relative">
            <Flame className="w-4 h-4 fill-amber-500 text-amber-600" />
            <div className="absolute -top-4 left-1 w-1 h-3 bg-amber-400/50 rounded-full blur-[1px] incense-wisp pointer-events-none" />
          </div>
          <span className="hidden sm:inline text-xs text-stone-700 font-serif-ethiopic font-bold">
            የገነት ብርሃን
          </span>
        </div>

        {/* Central Dynamic Status Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide border shadow-sm transition-all duration-300 bg-amber-50/90 border-[#c68a18]/60 text-stone-800">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              isWorking ? "bg-amber-500 animate-ping" : "bg-emerald-600"
            }`}
          />
          <span className="font-serif-ethiopic text-[11px] sm:text-xs font-bold text-[#80182a]">
            {getStatusAmharic()}
          </span>
        </div>

        {/* Right Censer & Chime Bell Button & Heaven View Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setUseHeavenBg(!useHeavenBg)}
            title="የመንግሥተ ሰማያት ደጅ ጀርባ (Toggle Heavenly Gates Backdrop)"
            className={`p-1.5 rounded-lg border transition cursor-pointer text-xs flex items-center gap-1 ${
              useHeavenBg
                ? "bg-amber-100 text-[#80182a] border-[#c68a18]"
                : "bg-amber-50 text-stone-600 border-amber-200"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden md:inline font-serif-ethiopic text-[10px]">የገነት ደጅ</span>
          </button>

          <button
            onClick={ringChurchBell}
            title="የቤተ መቅደስ ቃጭል አሰማ (Play Sacred Church Bell)"
            className={`p-1.5 rounded-lg border transition cursor-pointer shadow-sm ${
              isPlayingBell
                ? "bg-[#c68a18] text-white border-amber-500 shadow-md"
                : "bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100"
            }`}
          >
            <Bell className={`w-3.5 h-3.5 ${isPlayingBell ? "animate-bounce text-amber-900" : ""}`} />
          </button>

          <div className="relative candle-glow">
            <Flame className="w-4 h-4 text-amber-600 fill-amber-500" />
            <div className="absolute -top-4 right-1 w-1 h-3 bg-amber-400/50 rounded-full blur-[1px] incense-wisp pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Sign of Cross Active Banner if animating */}
      {isSigningCross && (
        <div className="mb-2 py-1.5 px-5 rounded-full bg-gradient-to-r from-[#80182a] via-[#c68a18] to-[#80182a] text-white font-bold text-xs sm:text-sm font-serif-ethiopic shadow-lg animate-pulse inline-block">
          ✝ {crossPhase || "በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ አሜን"} (ድምፅና ቃጭል እየተሰማ ነው...)
        </div>
      )}

      {/* MIRACULOUS ANIMATED AVATAR: PRIESTLY WHITE TURBAN (ጥምጣም), FULL BEARD (ጽም), MOVING LIPS, AND RIGHT HAND CROSS SIGN */}
      <div className="relative mx-auto w-60 h-60 sm:w-68 sm:h-68 flex items-center justify-center my-2">
        {/* Outer Rotating Ge'ez Scripture Ring */}
        <div className="absolute inset-0 rounded-full border border-dashed border-[#c68a18]/60 animate-spin-slow pointer-events-none flex items-center justify-center">
          <span className="text-[8px] text-[#80182a] font-serif-ethiopic tracking-widest opacity-75">
            ቅዱስ ፡ እግዚአብሔር ፡ ቅዱስ ፡ ኃያል ፡ ቅዱስ ፡ ሕያው ፡ የማይሞተው ፡ ማረን ፡
          </span>
        </div>

        {/* Divine Multi-layered Radiant Celestial Halo */}
        <div
          className={`absolute inset-2 rounded-full transition-all duration-700 ${
            shouldAnimateLips
              ? "divine-halo border-2 border-[#c68a18] scale-105 animate-pulse"
              : isListening
              ? "shadow-[0_0_40px_rgba(220,38,38,0.45)] border-2 border-red-500 scale-105"
              : "border border-[#c68a18]/60 shadow-[0_0_35px_rgba(245,158,11,0.35)]"
          }`}
        />

        {/* Outer Circular Portrait Frame - Featuring the Heavenly Gates & Angels Asset */}
        <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full border-3 border-[#c68a18] flex flex-col items-center justify-center overflow-hidden shadow-2xl bg-amber-50">
          {/* Background: Heavenly Gate Image from user upload or warm gold gradient */}
          {useHeavenBg ? (
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url('/assets/aistudio/image_e9209409.png')",
                filter: "brightness(1.15) contrast(1.05) saturate(1.2)",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-amber-400/40 via-transparent to-amber-200/25" />
            </div>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-b from-[#fef3c7] via-[#fde68a] to-[#d97706]" />
          )}

          {/* Robe / Phelonion / Kaaba with Epitrachelion */}
          <div className="absolute bottom-0 w-44 sm:w-52 h-28 bg-gradient-to-t from-[#580c16] via-[#80182a] to-[#a81c37] rounded-t-full border-t-2 border-[#fef3c7] flex items-center justify-center shadow-lg z-10">
            {/* Golden Epitrachelion (ሞጣሕት / ካባ ወርቅ) */}
            <div className="w-10 h-24 bg-gradient-to-b from-[#fef08a] via-[#eab308] to-[#80182a] border-x border-[#fef9c3] flex flex-col items-center py-1 shadow-md">
              <span className="text-[#580c16] font-bold text-[10px]">†</span>
              <span className="text-[#580c16] font-bold text-[10px] mt-1">†</span>
              <span className="text-[#580c16] font-bold text-[10px] mt-1">†</span>
            </div>
          </div>

          {/* Teacher Head with Priestly White Turban & Beard */}
          <div className="relative w-22 h-26 sm:w-24 sm:h-28 bg-gradient-to-b from-[#fff1dc] via-[#f5d6b4] to-[#deb589] rounded-full border border-[#c68a18] flex flex-col items-center justify-center -mt-9 shadow-lg z-20">
            {/* TRADITIONAL ETHIOPIAN PRIESTLY WHITE TURBAN (የቀስ ጥምጣም) */}
            <div className="absolute -top-7 w-20 sm:w-22 h-12 flex flex-col items-center z-10">
              {/* Main Turban Crown Dome */}
              <div className="w-18 sm:w-20 h-9 bg-gradient-to-b from-[#ffffff] via-[#fcfbf9] to-[#eae5d8] rounded-t-2xl border-2 border-[#c68a18] shadow-md flex items-center justify-center relative">
                {/* Golden Center Cross on Turban */}
                <div className="w-4 h-4 rounded-sm bg-[#c68a18] border border-[#fef08a] flex items-center justify-center shadow-sm">
                  <span className="text-white font-bold text-[10px]">†</span>
                </div>
              </div>
              {/* Wrapped Turban Folds Trim (የጥምጣሙ መጠቅለያ) */}
              <div className="w-19 sm:w-21 h-3.5 bg-gradient-to-r from-[#ded8cc] via-[#ffffff] to-[#ded8cc] rounded-full border border-[#c68a18]/80 -mt-1 shadow flex items-center justify-center">
                <span className="text-[8px] text-[#80182a] font-bold">✥ ✥ ✥</span>
              </div>
            </div>

            {/* Glowing Cross Sparkles on the Face/Chest Points during Sign of Cross */}
            {activePoint === "FOREHEAD" && (
              <div className="absolute top-2 w-6 h-6 rounded-full bg-[#80182a] border-2 border-amber-300 flex items-center justify-center z-30 shadow-[0_0_20px_#f59e0b] animate-ping">
                <span className="text-white font-bold text-xs">✝</span>
              </div>
            )}
            {activePoint === "CHEST" && (
              <div className="absolute top-18 w-6 h-6 rounded-full bg-[#80182a] border-2 border-amber-300 flex items-center justify-center z-30 shadow-[0_0_20px_#f59e0b] animate-ping">
                <span className="text-white font-bold text-xs">✝</span>
              </div>
            )}

            {/* Realistic Blinking Gentle Eyes */}
            <div className="absolute top-8 flex items-center gap-4.5 blinking-eyes z-10">
              {/* Left Eye */}
              <div className="relative w-3.5 h-2 bg-stone-100 rounded-full border border-[#423024] flex items-center justify-center overflow-hidden">
                <div className="w-1.5 h-1.5 bg-[#26170d] rounded-full" />
              </div>
              {/* Right Eye */}
              <div className="relative w-3.5 h-2 bg-stone-100 rounded-full border border-[#423024] flex items-center justify-center overflow-hidden">
                <div className="w-1.5 h-1.5 bg-[#26170d] rounded-full" />
              </div>
            </div>

            {/* Nose */}
            <div className="absolute top-10 w-1.5 h-4 bg-[#b58359] rounded-b-sm z-10" />

            {/* REAL-TIME SPEAKING LIPS (አፉና ከንፈሩ ሲናገርና ሲያማትብ የሚንቀሳቀስ) */}
            <div className="absolute top-14 flex flex-col items-center justify-center z-10">
              {shouldAnimateLips ? (
                /* Animated Oscillating Lips during speech & chanted cross */
                <div className="speaking-mouth flex flex-col items-center">
                  {/* Upper Lip */}
                  <div className="w-4 h-1 bg-[#873a2d] rounded-t-full shadow-sm" />
                  {/* Mouth Opening (Phoneme cavity) */}
                  <div className="w-3.5 h-2.5 bg-[#52131b] rounded-sm border border-[#7a101d] flex items-center justify-center">
                    <div className="w-2 h-0.5 bg-stone-100/90 rounded-full -mt-0.5" />
                  </div>
                  {/* Lower Lip */}
                  <div className="w-4 h-1.5 bg-[#964335] rounded-b-full shadow-inner" />
                </div>
              ) : (
                /* Peaceful closed mouth at rest */
                <div className="flex flex-col items-center">
                  <div className="w-3.5 h-1 bg-[#873a2d] rounded-full" />
                </div>
              )}
            </div>

            {/* FULL DIGNIFIED PRIEST BEARD (የተከበረ ሙሉ ጽም) */}
            <div className="absolute bottom-0 w-20 h-13 bg-gradient-to-b from-stone-100 via-[#f5f2eb] to-[#e4ded2] rounded-b-3xl border-t-2 border-stone-300 opacity-98 flex flex-col items-center justify-center shadow-md">
              {/* Beard Texture Lines */}
              <div className="w-13 h-0.5 bg-stone-300/90 rounded-full -mt-2" />
              <div className="w-10 h-0.5 bg-stone-300/70 rounded-full mt-0.5" />
              <span className="text-[10px] text-stone-800 font-bold font-serif-ethiopic mt-0.5">
                ሊቁ
              </span>
            </div>
          </div>

          {/* Shoulder glow markers during Sign of Cross */}
          {activePoint === "LEFT" && (
            <div className="absolute top-16 left-5 w-6 h-6 rounded-full bg-[#80182a] border-2 border-amber-300 flex items-center justify-center z-30 shadow-[0_0_20px_#f59e0b] animate-ping">
              <span className="text-white font-bold text-xs">✝</span>
            </div>
          )}
          {activePoint === "RIGHT" && (
            <div className="absolute top-16 right-5 w-6 h-6 rounded-full bg-[#80182a] border-2 border-amber-300 flex items-center justify-center z-30 shadow-[0_0_20px_#f59e0b] animate-ping">
              <span className="text-white font-bold text-xs">✝</span>
            </div>
          )}
          {activePoint === "CENTER" && (
            <div className="absolute top-20 w-9 h-9 rounded-full bg-[#80182a] border-2 border-amber-200 flex items-center justify-center z-30 shadow-[0_0_30px_#f59e0b] animate-pulse">
              <span className="text-white font-bold text-base">✝</span>
            </div>
          )}

          {/* THE TEACHER'S RIGHT HAND (በቀኝ እጁ እያማተበ የሚባርክበት የእጅ መስቀል) */}
          <div
            className={`absolute bottom-2 right-4 sm:right-6 z-30 transition-all duration-300 ${
              isSigningCross ? "right-hand-signing scale-110" : ""
            }`}
          >
            {/* The Right Hand */}
            <div className="relative w-9 h-10 rounded-full bg-[#f0d5b8] border-2 border-[#c68a18] shadow-2xl flex items-center justify-center">
              {/* Golden Ethiopian Hand Cross in Right Hand (የቀኝ እጅ መስቀል) */}
              <div className="absolute -top-8 -left-1 flex flex-col items-center filter drop-shadow-[0_0_10px_rgba(234,179,8,1)]">
                {/* Ornate Cross Head */}
                <div className="w-6 h-8 rounded-sm border-2 border-[#fef08a] bg-gradient-to-tr from-[#b45309] via-[#eab308] to-[#fef08a] flex items-center justify-center shadow-xl">
                  <span className="text-[#580c16] font-bold text-sm">†</span>
                </div>
                {/* Cross Handle */}
                <div className="w-2 h-4 bg-[#80182a] border border-[#c68a18]" />
              </div>
            </div>
          </div>

          {/* Heavenly Golden Rays Header */}
          <div className="absolute top-1.5 text-center w-full z-10">
            <span className="text-[#580c16] text-xs font-bold tracking-widest opacity-90 drop-shadow-sm">
              ✦ ✞ ✦
            </span>
          </div>
        </div>
      </div>

      {/* Official Branding Typography */}
      <h2 className="text-2xl sm:text-3xl font-bold font-serif-ethiopic gold-gradient-text mt-1 tracking-wide">
        ሊቁ ዮሐንስ አፈወቅ
      </h2>
      <p className="text-xs text-stone-700 font-semibold tracking-wide mt-0.5">
        LIQU YOHANNES AFEWOK <span className="text-[#c68a18] font-bold">•</span> የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ዲጂታል መምህር
      </p>

      {/* Interactive Right-Hand Sign of the Cross with Automatic Voice Button */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        {/* Right-Hand Blessing Trigger Button with Audible Voice & Chimes */}
        <button
          onClick={triggerSignOfCross}
          disabled={isSigningCross}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#80182a] via-[#a81c37] to-[#80182a] hover:brightness-110 border-2 border-[#c68a18] text-xs sm:text-sm text-white font-serif-ethiopic font-bold shadow-lg cursor-pointer transition transform hover:scale-102 disabled:opacity-50"
        >
          <Hand className="w-4 h-4 text-amber-200" />
          <Volume2 className="w-4 h-4 text-amber-300" />
          <span>{isSigningCross ? "በድምፅና በቃጭል እያማተበ ነው... (በስመ አብ...)" : "በቀኝ እጅህ አማትበህ ባርከን (Bless With Right-Hand Cross)"}</span>
        </button>

        {topicTitle && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-[#c68a18]/60 text-xs text-stone-800 font-serif-ethiopic shadow-sm">
            <BookMarked className="w-3.5 h-3.5 text-[#80182a]" />
            <span>ጥናት፡ {topicTitle}</span>
          </div>
        )}
      </div>

      {/* Harag Pattern Separator */}
      <div className="harag-divider my-4" />

      {/* Dynamic 12-Bar Spectral Frequency Visualizer */}
      <div className="flex items-center justify-center gap-1 sm:gap-1.5 h-9 my-2">
        {[6, 12, 22, 32, 26, 18, 10, 24, 30, 16, 10, 20].map((_, i) => (
          <div
            key={i}
            className={`w-1 sm:w-1.5 rounded-full transition-all duration-300 ${
              shouldAnimateLips
                ? "bg-gradient-to-t from-[#80182a] to-[#c68a18] freq-bar"
                : isListening
                ? "bg-gradient-to-t from-red-600 to-amber-400 freq-bar"
                : "bg-amber-300/60 h-2"
            }`}
            style={{
              animationDuration: `${0.6 + (i % 5) * 0.18}s`,
            }}
          />
        ))}
      </div>

      {/* Dynamic Live Subtitle Caption Box */}
      <div className="min-h-[58px] p-3 rounded-2xl bg-gradient-to-b from-[#fffdfa] to-[#fef8ea] border-2 border-[#c68a18]/40 shadow-sm flex items-center justify-center my-1">
        <p className="text-xs sm:text-sm font-serif-ethiopic text-stone-900 leading-relaxed font-medium">
          {subtitleSnippet ? (
            <span>"{subtitleSnippet}"</span>
          ) : (
            <span className="text-stone-500 italic">
              "ጥያቄዎን ይጠይቁ ወይም ከታች ከተዘረዘሩት ርእሶች አንዱን ይምረጡ..."
            </span>
          )}
        </p>
      </div>

      {/* Microphone & Audio Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={onToggleMic}
          className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold font-serif-ethiopic flex items-center gap-2 transition shadow-md cursor-pointer ${
            isListening
              ? "bg-red-600 hover:bg-red-700 text-white animate-pulse"
              : "bg-gradient-to-r from-[#80182a] to-[#a81c37] hover:brightness-110 text-white border border-[#c68a18]"
          }`}
        >
          {isListening ? (
            <>
              <MicOff className="w-4 h-4 text-white" />
              <span>ማዳመጥ አቁም (Stop Listening)</span>
            </>
          ) : (
            <>
              <Mic className="w-4 h-4 text-amber-200" />
              <span>በድምፅ ጠይቅ (Ask with Voice)</span>
            </>
          )}
        </button>

        <button
          onClick={onReplayAudio}
          disabled={!subtitleSnippet}
          className="px-4 py-2.5 rounded-full bg-amber-50 hover:bg-amber-100 border border-[#c68a18]/60 text-xs text-stone-800 font-bold font-serif-ethiopic flex items-center gap-1.5 transition disabled:opacity-40 cursor-pointer shadow-sm"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#80182a]" />
          <span>ድምፅ ድገም (Replay Audio)</span>
        </button>

        {onMuteToggle && (
          <button
            onClick={onMuteToggle}
            className={`p-2.5 rounded-full border transition cursor-pointer shadow-sm ${
              isMuted
                ? "bg-red-50 text-red-700 border-red-300"
                : "bg-amber-50 text-[#80182a] border-[#c68a18]/60 hover:bg-amber-100"
            }`}
            title={isMuted ? "ድምፅ ክፈት (Unmute)" : "ድምፅ ዝጋ (Mute)"}
          >
            <Volume2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
