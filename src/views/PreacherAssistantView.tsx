import React, { useState } from "react";
import { GraduationCap, Sparkles, BookOpen, Send, Copy, Check } from "lucide-react";
import { SupportedLanguage } from "../types";

interface PreacherAssistantViewProps {
  language: SupportedLanguage;
}

export const PreacherAssistantView: React.FC<PreacherAssistantViewProps> = () => {
  const [themeInput, setThemeInput] = useState("የመስቀሉ ፍቅርና ይቅርታ");
  const [readingInput, setReadingInput] = useState("ሉቃስ 23:34; ሮሜ 5:8");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [outline, setOutline] = useState<any>({
    theme: "የመስቀሉ ፍቅርና ይቅርታ",
    scriptureReading: "ሉቃስ 23:34; ሮሜ 5:8",
    sections: [
      {
        title: "፩. መግቢያና የበዓሉ መንፈሳዊ ጠቀሜታ (Introduction)",
        content: "የክርስቶስ የመስቀል ፍቅር የክርስትና መሠረት መሆኑን ማስታወስ፤ በሰውኛ በቀል በተሞላ ዓለም ውስጥ መለኮታዊ ይቅርታን መግለጥ።",
      },
      {
        title: "፪. የቅዳሴ ንባባት ተዛምዶ (Liturgical Readings)",
        content: "• ጳውሎስ መልእክት፡ ሮሜ 5:8 ('ገና ኃጢአተኞች ሳለን ክርስቶስ ስለ እኛ ሞቷል')\n• ካቶሊካዊ መልእክት፡ 1 ጴጥ 2:21-24 ('በደልን በበደል ሳይመልስ')\n• የሐዋርያት ሥራ፡ የሐዋ 7:60 (የቅዱስ እስጢፋኖስ ይቅርታ)\n• ምስባክ፡ መዝሙር 21:16\n• ወንጌል፡ ሉቃስ 23:34 ('አባት ሆይ የሚያደርጉትን አያውቁምና ይቅር በላቸው')",
      },
      {
        title: "፫. የሊቃውንት አስተምህሮ (Patristic Exegesis)",
        content: "ቅዱስ ዮሐንስ አፈወቅ በስብከቱ ላይ እንዳለው፡ 'ጌታችን በመስቀል ላይ ሆኖ ለጠላቶቹ የጸለየው በምድር ላይ ያለን እኛ ጠላቶቻችንን እንድንወድና እንድንጸልይላቸው አርአያ ሊሆነን ነው'።",
      },
      {
        title: "፬. ለምእመናን የሚተገበር ሥነ-ምግባር (Practical Moral Application)",
        content: "1. በቤተሰብና በባልንጀራ መካከል ያለን ቂም በንስሐ መፍታት።\n2. በሥራ ቦታና በማኅበረሰብ ውስጥ ሰላምን ማውረድ።\n3. ከቅዱስ ቍርባን በፊት ከሁሉም ጋር መታረቅ።",
      },
      {
        title: "፭. ማጠቃለያና ቡራኬ (Conclusion & Prayer)",
        content: "የእግዚአብሔር አብ ፍቅር፣ የጌታችን የኢየሱስ ክርስቶስ ጸጋ፣ የመንፈስ ቅዱስም አንድነት ከሁላችን ጋር ይሁን። አሜን።",
      },
    ],
  });

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/mcp/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolName: "generate_sermon_outline",
          args: {
            liturgicalFeastOrTheme: themeInput,
            scriptureReading: readingInput,
          },
        }),
      });
      const data = await res.json();
      if (data.sections) {
        setOutline(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyOutline = () => {
    const text = outline.sections
      .map((s: any) => `${s.title}\n${s.content}`)
      .join("\n\n");
    navigator.clipboard.writeText(`${outline.theme}\n\n${text}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Banner */}
      <div className="bg-[#141110] border border-stone-800 rounded-2xl p-5 shadow-lg">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-[#d4af37]" />
          <h1 className="text-xl sm:text-2xl font-bold text-[#f5e7b2] font-serif-ethiopic">
            የስብከትና የሰንበት ትምህርት አጋዥ (Preacher & Sunday School Assistant)
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-stone-300 mt-1">
          ለሰባክያነ ወንጌል፣ ለዲያቆናትና ለሰንበት ትምህርት ቤት መምህራን የተዘጋጀ የቀኖናዊ ስብከት ማዋቀሪያ ሞተር።
        </p>

        {/* Input Bar */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-2">
          <div className="md:col-span-6">
            <label className="text-[11px] font-semibold text-stone-400 block mb-1">
              የስብከቱ ርእስ ወይም የበዓሉ ስም፡
            </label>
            <input
              type="text"
              value={themeInput}
              onChange={(e) => setThemeInput(e.target.value)}
              className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 font-serif-ethiopic focus:outline-none focus:border-[#d4af37]"
            />
          </div>
          <div className="md:col-span-4">
            <label className="text-[11px] font-semibold text-stone-400 block mb-1">
              የቅዱሳት መጻሕፍት ንባባት፡
            </label>
            <input
              type="text"
              value={readingInput}
              onChange={(e) => setReadingInput(e.target.value)}
              className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 font-serif-ethiopic focus:outline-none focus:border-[#d4af37]"
            />
          </div>
          <div className="md:col-span-2 flex items-end">
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-2 bg-[#80182a] hover:bg-[#991d33] text-amber-100 rounded-xl text-xs font-medium border border-[#d4af37]/40 flex items-center justify-center gap-1.5 cursor-pointer transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{loading ? "በማዘጋጀት ላይ..." : "አዋቅር (Generate)"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Generated Sermon Outline Card */}
      {outline && (
        <div className="bg-[#181312] border-2 border-[#d4af37]/40 rounded-2xl p-6 shadow-xl space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-stone-800">
            <div>
              <span className="text-xs text-amber-400 uppercase tracking-wider font-semibold block">
                የተዘጋጀ የስብከት መዋቅር (Canonical Homily Outline)
              </span>
              <h2 className="text-xl font-bold text-[#f5e7b2] font-serif-ethiopic mt-0.5">
                {outline.theme}
              </h2>
            </div>
            <button
              onClick={handleCopyOutline}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-300 text-xs border border-stone-700 transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "ተገልብጧል" : "መዋቅሩን ገልብጥ"}</span>
            </button>
          </div>

          <div className="space-y-4">
            {outline.sections?.map((sec: any, idx: number) => (
              <div key={idx} className="p-4 rounded-xl bg-stone-950/80 border border-stone-800">
                <h3 className="text-sm font-bold text-[#d4af37] font-serif-ethiopic mb-1">
                  {sec.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-200 font-serif-ethiopic whitespace-pre-line leading-relaxed">
                  {sec.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
