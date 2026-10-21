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
      <div className="bg-white/95 border-2 border-[#c68a18]/40 rounded-2xl p-5 text-center shadow-sm">
        <BookOpen className="w-8 h-8 text-[#80182a]/60 mx-auto mb-2" />
        <p className="text-xs text-stone-600 font-serif-ethiopic">
          በዚህ ትምህርት ውስጥ የተጠቀሱ የቅዱሳት መጻሕፍት ጥቅሶች እዚህ ይዘረዘራሉ።
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white/95 border-2 border-[#c68a18]/45 rounded-2xl p-5 shadow-md">
      <div className="flex items-center justify-between pb-3 border-b border-amber-900/10">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#80182a]" />
          <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic">
            የተጠቀሱ ቅዱሳት መጻሕፍት (Scripture References)
          </h3>
        </div>
        <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-amber-100 text-[#80182a] border border-[#c68a18]/40 font-bold">
          81ዱ መጻሕፍት ቀኖና
        </span>
      </div>

      <div className="mt-3 space-y-3">
        {references.map((ref, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200/80 hover:border-[#c68a18]/60 transition shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#80182a] font-serif-ethiopic">
                {ref.passage}
              </span>
              <button
                onClick={() => handleCopy(`${ref.passage}: ${ref.text}`, idx)}
                className="text-stone-500 hover:text-[#80182a] text-xs p-1 rounded transition cursor-pointer"
                title="ጥቅሱን ገልብጥ (Copy verse)"
              >
                {copiedIndex === idx ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <p className="mt-1.5 text-xs text-stone-800 font-serif-ethiopic italic leading-relaxed border-l-2 border-[#c68a18] pl-2.5">
              "{ref.text}"
            </p>

            {ref.context && (
              <span className="mt-1 block text-[10px] text-stone-500">
                ምንጭ፡ {ref.context}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
