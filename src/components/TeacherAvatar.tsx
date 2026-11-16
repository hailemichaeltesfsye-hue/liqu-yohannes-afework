import React, { useState, useEffect } from "react";
import {
  Mic,
  MicOff,
  RotateCcw,
  Volume2,
  BookMarked,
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
  const [activePoint, setActivePoint] = useState<
    "FOREHEAD" | "CHEST" | "LEFT" | "RIGHT" | "CENTER" | null
  >(null);

  useEffect(() => {
    if (state === "TEACHING") {
      triggerSignOfCross();
    }
  }, [state]);

  const triggerSignOfCross = () => {
    if (isSigningCross) return;
    setIsSigningCross(true);
    setCrossPhase("፩. በስመ አብ (ወደ ግንባር)");
    setActivePoint("FOREHEAD");

    celestialAudio.playCrossBlessingChords();
    speakSignOfCrossVoice();

    setTimeout(() => {
      setCrossPhase("፪. ወወልድ (ወደ ደረት)");
      setActivePoint("CHEST");
    }, 950);

    setTimeout(() => {
      setCrossPhase("፫. ወመንፈስ (ወደ ግራ ትከሻ)");
      setActivePoint("LEFT");
    }, 1850);

    setTimeout(() => {
      setCrossPhase("፬. ቅዱስ (ወደ ቀኝ ትከሻ)");
      setActivePoint("RIGHT");
    }, 2750);

    setTimeout(() => {
      setCrossPhase("፭. አሐዱ አምላክ አሜን! ✝");
      setActivePoint("CENTER");
    }, 3400);

    setTimeout(() => {
      setIsSigningCross(false);
      setCrossPhase("");
      setActivePoint(null);
    }, 4500);
  };

  const speakSignOfCrossVoice = () => {
    try {
      if ("speechSynthesis" in window && !isMuted) {
        window.speechSynthesis.cancel();
        const prayer = new SpeechSynthesisUtterance(
          "በስመ አብ፣ ወወልድ፣ ወመንፈስ ቅዱስ፣ አሐዱ አምላክ፣ አሜን።"
        );
        prayer.lang = "am-ET";
        prayer.rate = 0.84;
        prayer.pitch = 0.96;
        window.speechSynthesis.speak(prayer);
      }
    } catch (e) {
      console.error("Speech error during sign of the cross:", e);
    }
  };

  const ringChurchBell = () => {
    setIsPlayingBell(true);
    celestialAudio.playBell(523.25, 0.25, 3.0);
    setTimeout(() => setIsPlayingBell(false), 1800);
  };

  const getStatusLabel = () => {
    switch (state) {
      case "LISTENING":
        return "በጥሞና እያዳመጠ ነው · Listening";
      case "UNDERSTANDING":
        return "ጥያቄውን እየመረመረ ነው · Routing Scholars";
      case "SEARCHING SCRIPTURE":
        return "81ዱን መጻሕፍት እየፈለገ ነው · Searching Scripture";
      case "CONSULTING SOURCES":
        return "የሊቃውንት ድርሳናት · Consulting Patristics";
      case "VERIFYING":
        return "ቀኖናዊ ማረጋገጫ · Critic Judge Verifying";
      case "TEACHING":
        return "በማስተማር ላይ · Teaching";
      default:
        return "ለማስተማር ዝግጁ · Ready to Teach";
    }
  };

  const shouldAnimateLips = isSpeaking || isSigningCross;

  return (
    <div className="relative overflow-hidden rounded-2xl sanctuary-card p-5 sm:p-6 text-center">
      {/* Top Toolbar inside Teacher Stage */}
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#b47614]/15">
        <div className="flex items-center gap-2 text-xs text-stone-600 font-serif-ethiopic">
          <Flame className="w-4 h-4 text-[#b47614] fill-amber-400 candle-glow shrink-0" />
          <span className="font-semibold text-[#80182a] truncate">{getStatusLabel()}</span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setUseHeavenBg(!useHeavenBg)}
            title="Toggle Heavenly Gates Backdrop"
            className={`px-2.5 py-1.5 rounded-lg border text-xs flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              useHeavenBg
                ? "bg-amber-50 text-[#80182a] border-[#b47614]/40 font-medium"
                : "bg-white text-stone-600 border-stone-200 hover:bg-stone-50"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline font-serif-ethiopic">የገነት ደጅ</span>
          </button>

          <button
            onClick={ringChurchBell}
            title="Ring Sanctuary Bell"
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
              isPlayingBell
                ? "bg-[#b47614] text-white border-[#b47614]"
                : "bg-white text-[#80182a] border-[#b47614]/30 hover:bg-amber-50"
            }`}
          >
            <Bell className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Sign of Cross Active Caption */}
      {isSigningCross && (
        <div className="mt-3 py-1 px-4 rounded-lg bg-[#80182a] text-white font-semibold text-xs font-serif-ethiopic inline-block">
          ✝ {crossPhase || "በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ አሜን"}
        </div>
      )}

      {/* Animated Orthodox Teacher Portrait */}
      <div className="relative mx-auto w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center my-3">
        <div className="absolute inset-0 rounded-full border border-dashed border-[#b47614]/45 animate-spin-slow pointer-events-none flex items-center justify-center">
          <span className="text-[8px] text-[#80182a]/70 font-serif-ethiopic tracking-widest">
            ቅዱስ ፡ እግዚአብሔር ፡ ቅዱስ ፡ ኃያል ፡ ቅዱስ ፡ ሕያው ፡ የማይሞተው ፡ ማረን ፡
          </span>
        </div>

        <div
          className={`absolute inset-2 rounded-full transition-all duration-500 ${
            shouldAnimateLips
              ? "divine-halo border-2 border-[#b47614] scale-[1.03]"
              : isListening
              ? "shadow-[0_0_30px_rgba(185,28,28,0.3)] border-2 border-red-600 scale-[1.02]"
              : "border border-[#b47614]/40"
          }`}
        />

        <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full border-2 border-[#b47614] flex flex-col items-center justify-center overflow-hidden shadow-lg bg-amber-50">
          {useHeavenBg ? (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url('/assets/aistudio/image_e9209409.png')",
                filter: "brightness(1.1) saturate(1.15)",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 via-transparent to-amber-100/25" />
            </div>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-b from-[#fef3c7] via-[#fde68a] to-[#d97706]" />
          )}

          {/* Robe & Golden Epitrachelion */}
          <div className="absolute bottom-0 w-42 sm:w-48 h-26 bg-gradient-to-t from-[#580c16] via-[#80182a] to-[#a81c37] rounded-t-full border-t-2 border-[#fef3c7] flex items-center justify-center shadow-md z-10">
            <div className="w-9 h-22 bg-gradient-to-b from-[#fef08a] via-[#d49b26] to-[#80182a] border-x border-[#fef9c3] flex flex-col items-center py-1">
              <span className="text-[#580c16] font-bold text-[10px]">†</span>
              <span className="text-[#580c16] font-bold text-[10px] mt-1">†</span>
              <span className="text-[#580c16] font-bold text-[10px] mt-1">†</span>
            </div>
          </div>

          {/* Head, Priestly White Turban & Beard */}
          <div className="relative w-22 h-26 sm:w-24 sm:h-28 bg-gradient-to-b from-[#fff1dc] via-[#f5d6b4] to-[#deb589] rounded-full border border-[#b47614] flex flex-col items-center justify-center -mt-9 shadow-md z-20">
            <div className="absolute -top-7 w-20 sm:w-22 h-12 flex flex-col items-center z-10">
              <div className="w-18 sm:w-20 h-9 bg-gradient-to-b from-[#ffffff] via-[#fcfbf9] to-[#eae5d8] rounded-t-2xl border-2 border-[#b47614] shadow-sm flex items-center justify-center relative">
                <div className="w-4 h-4 rounded-sm bg-[#b47614] border border-[#fef08a] flex items-center justify-center">
                  <span className="text-white font-bold text-[10px]">†</span>
                </div>
              </div>
              <div className="w-19 sm:w-21 h-3.5 bg-gradient-to-r from-[#ded8cc] via-[#ffffff] to-[#ded8cc] rounded-full border border-[#b47614]/70 -mt-1 flex items-center justify-center">
                <span className="text-[8px] text-[#80182a] font-bold">✥ ✥ ✥</span>
              </div>
            </div>

            {activePoint === "FOREHEAD" && (
              <div className="absolute top-2 w-5 h-5 rounded-full bg-[#80182a] border border-amber-300 flex items-center justify-center z-30">
                <span className="text-white font-bold text-[10px]">✝</span>
              </div>
            )}
            {activePoint === "CHEST" && (
              <div className="absolute top-18 w-5 h-5 rounded-full bg-[#80182a] border border-amber-300 flex items-center justify-center z-30">
                <span className="text-white font-bold text-[10px]">✝</span>
              </div>
            )}

            {/* Eyes */}
            <div className="absolute top-8 flex items-center gap-4.5 blinking-eyes z-10">
              <div className="relative w-3.5 h-2 bg-stone-100 rounded-full border border-[#423024] flex items-center justify-center overflow-hidden">
                <div className="w-1.5 h-1.5 bg-[#26170d] rounded-full" />
              </div>
              <div className="relative w-3.5 h-2 bg-stone-100 rounded-full border border-[#423024] flex items-center justify-center overflow-hidden">
                <div className="w-1.5 h-1.5 bg-[#26170d] rounded-full" />
              </div>
            </div>

            <div className="absolute top-10 w-1.5 h-4 bg-[#b58359] rounded-b-sm z-10" />

            {/* Lips */}
            <div className="absolute top-14 flex flex-col items-center justify-center z-10">
              {shouldAnimateLips ? (
                <div className="speaking-mouth flex flex-col items-center">
                  <div className="w-4 h-1 bg-[#873a2d] rounded-t-full" />
                  <div className="w-3.5 h-2.5 bg-[#52131b] rounded-sm border border-[#7a101d] flex items-center justify-center">
                    <div className="w-2 h-0.5 bg-stone-100/90 rounded-full -mt-0.5" />
                  </div>
                  <div className="w-4 h-1.5 bg-[#964335] rounded-b-full" />
                </div>
              ) : (
                <div className="w-3.5 h-1 bg-[#873a2d] rounded-full" />
              )}
            </div>

            {/* Beard */}
            <div className="absolute bottom-0 w-20 h-13 bg-gradient-to-b from-stone-100 via-[#f5f2eb] to-[#e4ded2] rounded-b-3xl border-t-2 border-stone-300 flex flex-col items-center justify-center">
              <div className="w-13 h-0.5 bg-stone-300/90 rounded-full -mt-2" />
              <div className="w-10 h-0.5 bg-stone-300/70 rounded-full mt-0.5" />
              <span className="text-[10px] text-stone-800 font-bold font-serif-ethiopic mt-0.5">
                ሊቁ
              </span>
            </div>
          </div>

          {activePoint === "LEFT" && (
            <div className="absolute top-16 left-5 w-5 h-5 rounded-full bg-[#80182a] border border-amber-300 flex items-center justify-center z-30">
              <span className="text-white font-bold text-[10px]">✝</span>
            </div>
          )}
          {activePoint === "RIGHT" && (
            <div className="absolute top-16 right-5 w-5 h-5 rounded-full bg-[#80182a] border border-amber-300 flex items-center justify-center z-30">
              <span className="text-white font-bold text-[10px]">✝</span>
            </div>
          )}
          {activePoint === "CENTER" && (
            <div className="absolute top-20 w-8 h-8 rounded-full bg-[#80182a] border-2 border-amber-200 flex items-center justify-center z-30">
              <span className="text-white font-bold text-sm">✝</span>
            </div>
          )}

          {/* Right Hand with Golden Cross */}
          <div
            className={`absolute bottom-2 right-4 sm:right-6 z-30 transition-transform duration-300 ${
              isSigningCross ? "right-hand-signing scale-110" : ""
            }`}
          >
            <div className="relative w-9 h-10 rounded-full bg-[#f0d5b8] border-2 border-[#b47614] shadow-lg flex items-center justify-center">
              <div className="absolute -top-8 -left-1 flex flex-col items-center">
                <div className="w-6 h-8 rounded-sm border-2 border-[#fef08a] bg-gradient-to-tr from-[#b45309] via-[#eab308] to-[#fef08a] flex items-center justify-center shadow">
                  <span className="text-[#580c16] font-bold text-sm">†</span>
                </div>
                <div className="w-2 h-4 bg-[#80182a] border border-[#b47614]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Official Teacher Identity */}
      <h2 className="text-2xl sm:text-3xl font-bold font-serif-ethiopic gold-gradient-text tracking-wide">
        ሊቁ ዮሐንስ አፈወርቅ
      </h2>
      <p className="text-xs text-stone-600 font-medium mt-0.5">
        LIQU YOHANNES AFEWORK <span aria-hidden="true">·</span> የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ዲጂታል መምህር
      </p>

      {topicTitle && (
        <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#80182a] font-serif-ethiopic">
          <BookMarked className="w-3.5 h-3.5" />
          <span>ርእስ፡ {topicTitle}</span>
        </div>
      )}

      {/* 12-Bar Audio Spectrum */}
      <div className="flex items-end justify-center gap-1.5 h-7 my-3">
        {[0.3, 0.5, 0.8, 1, 0.85, 0.6, 0.4, 0.75, 0.95, 0.55, 0.35, 0.65].map((h, i) => (
          <div
            key={i}
            className={`w-1.5 rounded-full transition-opacity duration-300 ${
              shouldAnimateLips
                ? "bg-gradient-to-t from-[#80182a] to-[#b47614] freq-bar h-6"
                : isListening
                ? "bg-red-600 freq-bar h-6"
                : "bg-amber-300/60 h-2"
            }`}
            style={{
              transform: !shouldAnimateLips && !isListening ? `scaleY(${h})` : undefined,
              animationDuration: `${0.65 + (i % 5) * 0.16}s`,
            }}
          />
        ))}
      </div>

      {/* Live Subtitle Ribbon */}
      <div className="min-h-[54px] px-4 py-3 rounded-xl sanctuary-subsurface flex items-center justify-center">
        <p className="text-xs sm:text-sm font-serif-ethiopic text-stone-800 leading-relaxed">
          {subtitleSnippet ? (
            <span>"{subtitleSnippet}"</span>
          ) : (
            <span className="text-stone-500">
              "ጥያቄዎን በጽሑፍ ወይም በድምፅ ይጠይቁ፤ ከ81ዱ መጻሕፍትና ከሃይማኖተ አበው እንማራለን።"
            </span>
          )}
        </p>
      </div>

      {/* Primary Action Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
        <button
          onClick={onToggleMic}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold font-serif-ethiopic flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
            isListening
              ? "bg-red-600 hover:bg-red-700 text-white"
              : "bg-[#80182a] hover:bg-[#691221] text-white"
          }`}
        >
          {isListening ? (
            <>
              <MicOff className="w-4 h-4" />
              <span>Stop Listening</span>
            </>
          ) : (
            <>
              <Mic className="w-4 h-4 text-amber-200" />
              <span>Ask with Voice</span>
            </>
          )}
        </button>

        <button
          onClick={triggerSignOfCross}
          disabled={isSigningCross}
          className="px-4 py-2.5 rounded-xl bg-[#faf5e9] hover:bg-amber-100 border border-[#b47614]/35 text-xs sm:text-sm text-[#80182a] font-semibold font-serif-ethiopic flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap"
        >
          <Hand className="w-4 h-4" />
          <span>{isSigningCross ? "በመባረክ ላይ..." : "Bless (አማትብ)"}</span>
        </button>

        <button
          onClick={onReplayAudio}
          disabled={!subtitleSnippet}
          className="px-4 py-2.5 rounded-xl bg-white hover:bg-stone-50 border border-stone-200 text-xs text-stone-700 font-medium flex items-center gap-1.5 transition-colors disabled:opacity-40 cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#80182a]" />
          <span>Replay</span>
        </button>

        {onMuteToggle && (
          <button
            onClick={onMuteToggle}
            className="p-2.5 rounded-xl bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 cursor-pointer"
            title={isMuted ? "Unmute" : "Mute"}
          >
            <Volume2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
