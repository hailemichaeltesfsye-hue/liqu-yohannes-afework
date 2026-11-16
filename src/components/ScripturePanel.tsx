import React from "react";
import { BookOpen, Copy, Check } from "lucide-react";
import { ScriptureRef } from "../types";

interface ScripturePanelProps {
  references: ScriptureRef[];
}

export const ScripturePanel: React.FC<ScripturePanelProps> = ({ references }) => {
  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  if (!references || references.length === 0) {
    return (
      <div className="sanctuary-card rounded-2xl p-6 text-center">
        <BookOpen className="w-7 h-7 text-[#80182a]/60 mx-auto mb-2" />
        <p className="text-xs text-stone-600 font-serif-ethiopic">
          በዚህ ትምህርት ውስጥ የተጠቀሱ የ81ዱ መጻሕፍት ጥቅሶች እዚህ ይዘረዘራሉ።
        </p>
      </div>
    );
  }

  return (
    <div className="sanctuary-card rounded-2xl p-5">
      <div className="flex items-center justify-between pb-3 border-b border-[#b47614]/15">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#80182a]" />
          <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic">
            የተጠቀሱ ቅዱሳት መጻሕፍት (Scripture References)
          </h3>
        </div>
        <span className="text-xs text-stone-500 tabular-nums">
          81-Book Canon · {references.length} passages
        </span>
      </div>

      <div className="mt-3 divide-y divide-[#b47614]/15">
        {references.map((ref, idx) => (
          <div key={idx} className="py-3.5 first:pt-1 last:pb-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#80182a] font-serif-ethiopic">
                {ref.passage}
              </span>
              <button
                onClick={() => handleCopy(`${ref.passage}: ${ref.text}`, idx)}
                className="text-stone-500 hover:text-[#80182a] text-xs px-2 py-1 rounded-lg hover:bg-amber-50 transition cursor-pointer flex items-center gap-1"
                title="Copy verse"
              >
                {copiedIndex === idx ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <p className="mt-1.5 text-xs sm:text-sm text-stone-800 font-serif-ethiopic italic leading-relaxed">
              "{ref.text}"
            </p>

            {ref.context && (
              <span className="mt-1 block text-[11px] text-stone-500">
                ምንጭ · {ref.context}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
