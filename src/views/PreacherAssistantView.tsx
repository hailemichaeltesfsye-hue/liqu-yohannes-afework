import React, { useState } from "react";
import { GraduationCap, Sparkles, Copy, Check, Printer } from "lucide-react";
import { SupportedLanguage } from "../types";

interface PreacherAssistantViewProps {
  language: SupportedLanguage;
}

const AUDIENCES = [
  "General Congregation (ምእመናን)",
  "Youth & University Students (ወጣቶች)",
  "Sunday School Children (ሕፃናት)",
  "Deacons & Seminary (ዲያቆናትና ተማሪዎች)",
];

export const PreacherAssistantView: React.FC<PreacherAssistantViewProps> = () => {
  const [themeInput, setThemeInput] = useState("የመስቀሉ ፍቅርና ይቅርታ");
  const [readingInput, setReadingInput] = useState("ሉቃስ 23:34; ሮሜ 5:8");
  const [audienceInput, setAudienceInput] = useState(AUDIENCES[0]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [outline, setOutline] = useState<any>({
    theme: "የመስቀሉ ፍቅርና ይቅርታ",
    scriptureReading: "ሉቃስ 23:34; ሮሜ 5:8",
    audience: AUDIENCES[0],
    sections: [
      {
        title: "፩. መግቢያና የበዓሉ መንፈሳዊ ጠቀሜታ (Introduction)",
        content:
          "የክርስቶስ የመስቀል ፍቅር የክርስትና መሠረት መሆኑን ማስታወስ፤ በሰውኛ በቀል በተሞላ ዓለም ውስጥ መለኮታዊ ይቅርታን መግለጥ።",
      },
      {
        title: "፪. የቅዳሴ ንባባት ተዛምዶ (Liturgical Readings)",
        content:
          "• ጳውሎስ መልእክት፡ ሮሜ 5:8 ('ገና ኃጢአተኞች ሳለን ክርስቶስ ስለ እኛ ሞቷል')\n• ካቶሊካዊ መልእክት፡ 1 ጴጥ 2:21-24 ('በደልን በበደል ሳይመልስ')\n• የሐዋርያት ሥራ፡ የሐዋ 7:60 (የቅዱስ እስጢፋኖስ ይቅርታ)\n• ምስባክ፡ መዝሙር 21:16\n• ወንጌል፡ ሉቃስ 23:34 ('አባት ሆይ የሚያደርጉትን አያውቁምና ይቅር በላቸው')",
      },
      {
        title: "፫. የሊቃውንት አስተምህሮ (Patristic Exegesis)",
        content:
          "ቅዱስ ዮሐንስ አፈወርቅ በስብከቱ ላይ እንዳለው፡ 'ጌታችን በመስቀል ላይ ሆኖ ለጠላቶቹ የጸለየው በምድር ላይ ያለን እኛ ጠላቶቻችንን እንድንወድና እንድንጸልይላቸው አርአያ ሊሆነን ነው'።",
      },
      {
        title: "፬. ለምእመናን የሚተገበር ሥነ-ምግባር (Practical Moral Application)",
        content:
          "1. በቤተሰብና በባልንጀራ መካከል ያለን ቂም በንስሐ መፍታት።\n2. በሥራ ቦታና በማኅበረሰብ ውስጥ ሰላምን ማውረድ።\n3. ከቅዱስ ቍርባን በፊት ከሁሉም ጋር መታረቅ።",
      },
      {
        title: "፭. ማጠቃለያና ቡራኬ (Conclusion & Prayer)",
        content:
          "የእግዚአብሔር አብ ፍቅር፣ የጌታችን የኢየሱስ ክርስቶስ ጸጋ፣ የመንፈስ ቅዱስም አንድነት ከሁላችን ጋር ይሁን። አሜን።",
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
            audience: audienceInput,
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Unified Brana Sanctuary Header */}
      <div className="sanctuary-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <GraduationCap className="w-5 h-5 text-[#80182a]" />
          <h1 className="text-xl sm:text-2xl font-bold text-[#80182a] font-serif-ethiopic">
            የስብከትና የሰንበት ትምህርት አጋዥ (Preacher & Sunday School Studio)
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-stone-600 font-serif-ethiopic">
          ለሰባክያነ ወንጌል፣ ለዲያቆናትና ለሰንበት ትምህርት ቤት መምህራን የተዘጋጀ ቀኖናዊ የስብከት ማዋቀሪያ ሞተር።
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2">
          <div className="md:col-span-4">
            <label className="text-xs font-semibold text-stone-700 block mb-1 font-serif-ethiopic">
              የስብከቱ ርእስ ወይም የበዓሉ ስም
            </label>
            <input
              type="text"
              value={themeInput}
              onChange={(e) => setThemeInput(e.target.value)}
              className="w-full bg-[#faf7f0] border border-[#b47614]/30 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 font-serif-ethiopic focus:outline-none focus:border-[#80182a]"
            />
          </div>

          <div className="md:col-span-3">
            <label className="text-xs font-semibold text-stone-700 block mb-1 font-serif-ethiopic">
              የቅዱሳት መጻሕፍት ንባባት
            </label>
            <input
              type="text"
              value={readingInput}
              onChange={(e) => setReadingInput(e.target.value)}
              className="w-full bg-[#faf7f0] border border-[#b47614]/30 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 font-serif-ethiopic focus:outline-none focus:border-[#80182a]"
            />
          </div>

          <div className="md:col-span-3">
            <label className="text-xs font-semibold text-stone-700 block mb-1 font-serif-ethiopic">
              ተደራሲ (Audience)
            </label>
            <select
              value={audienceInput}
              onChange={(e) => setAudienceInput(e.target.value)}
              className="w-full bg-[#faf7f0] border border-[#b47614]/30 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 font-serif-ethiopic focus:outline-none focus:border-[#80182a]"
            >
              {AUDIENCES.map((aud) => (
                <option key={aud} value={aud}>
                  {aud}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 flex items-end">
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-2.5 px-4 bg-[#80182a] hover:bg-[#691221] text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors disabled:opacity-50 whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              <span>{loading ? "Preparing..." : "Generate"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Generated Sermon Outline Card */}
      {outline && (
        <div className="sanctuary-card rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#b47614]/15">
            <div>
              <p className="text-xs text-stone-500">
                Canonical Homily Outline · {outline.audience || audienceInput} · {outline.scriptureReading}
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#80182a] font-serif-ethiopic mt-0.5">
                {outline.theme}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleCopyOutline}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#faf5e9] hover:bg-amber-100 text-stone-800 text-xs font-medium border border-[#b47614]/25 transition cursor-pointer whitespace-nowrap"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5 text-[#80182a]" />}
                <span>{copied ? "Copied" : "Copy Outline"}</span>
              </button>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-50 text-stone-700 text-xs font-medium border border-stone-200 transition cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5 text-[#80182a]" />
                <span>Print</span>
              </button>
            </div>
          </div>

          <div className="divide-y divide-[#b47614]/15">
            {outline.sections?.map((sec: any, idx: number) => (
              <div key={idx} className="py-4 first:pt-1 last:pb-1">
                <h3 className="text-sm sm:text-base font-bold text-[#80182a] font-serif-ethiopic mb-1.5">
                  {sec.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-800 font-serif-ethiopic whitespace-pre-line leading-relaxed">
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
