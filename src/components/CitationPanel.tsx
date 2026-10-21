import React from "react";
import { ShieldCheck, Sparkles, BookCheck, AlertCircle } from "lucide-react";
import { TeachingClaim, PatristicQuote, CriticReport, GeEzTermItem } from "../types";

interface CitationPanelProps {
  claims: TeachingClaim[];
  patristicQuotes: PatristicQuote[];
  criticEvaluation?: CriticReport;
  geezTerms: GeEzTermItem[];
}

export const CitationPanel: React.FC<CitationPanelProps> = ({
  claims,
  patristicQuotes,
  criticEvaluation,
  geezTerms,
}) => {
  return (
    <div className="space-y-4">
      {/* Critic Evaluation Badge */}
      {criticEvaluation && (
        <div className="bg-white/95 border-2 border-[#c68a18]/40 rounded-2xl p-4 shadow-md text-stone-900">
          <div className="flex items-center justify-between pb-2 border-b border-amber-900/10">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic">
                የዳኛና ገምጋሚ ወኪል ማረጋገጫ (Critic Verification)
              </h3>
            </div>
            <span
              className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold ${
                criticEvaluation.isApproved
                  ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                  : "bg-red-100 text-red-800 border border-red-300"
              }`}
            >
              {criticEvaluation.isApproved ? "የተረጋገጠ (VERIFIED)" : "ምርመራ ያስፈልገዋል"}
            </span>
          </div>

          <p className="text-xs text-stone-700 mt-2 font-serif-ethiopic leading-relaxed">
            {criticEvaluation.critiqueNotes}
          </p>

          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[10px]">
            <div className="p-2 rounded-xl bg-amber-50/80 border border-amber-200">
              <span className="text-stone-600 block">የእውነታ ትክክለኛነት</span>
              <span className="text-emerald-700 font-bold text-xs">
                {Math.round(criticEvaluation.factualAccuracy * 100)}%
              </span>
            </div>
            <div className="p-2 rounded-xl bg-amber-50/80 border border-amber-200">
              <span className="text-stone-600 block">የሥነ-መለኮት ስምምነት</span>
              <span className="text-emerald-700 font-bold text-xs">
                {Math.round(criticEvaluation.theologicalConsistency * 100)}%
              </span>
            </div>
            <div className="p-2 rounded-xl bg-amber-50/80 border border-amber-200">
              <span className="text-stone-600 block">የምንጭ ድጋፍ</span>
              <span className="text-emerald-700 font-bold text-xs">
                {Math.round(criticEvaluation.sourceSupport * 100)}%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Ge'ez Theological Terminology */}
      {geezTerms.length > 0 && (
        <div className="bg-white/95 border-2 border-[#c68a18]/40 rounded-2xl p-4 shadow-md text-stone-900">
          <div className="flex items-center gap-2 pb-2 border-b border-amber-900/10">
            <Sparkles className="w-4 h-4 text-[#80182a]" />
            <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic">
              የግዕዝ ሥነ-መለኮታዊ ቃላት (Ge'ez Lexicon)
            </h3>
          </div>
          <div className="mt-2.5 space-y-2">
            {geezTerms.map((g, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-amber-50/60 border border-amber-200/70">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold text-[#80182a] font-serif-ethiopic">
                    {g.term} ({g.geez})
                  </span>
                </div>
                <p className="text-[11px] text-stone-700 mt-1 leading-relaxed">
                  {g.meaning}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Patristic Quotes */}
      {patristicQuotes.length > 0 && (
        <div className="bg-white/95 border-2 border-[#c68a18]/40 rounded-2xl p-4 shadow-md text-stone-900">
          <div className="flex items-center gap-2 pb-2 border-b border-amber-900/10">
            <BookCheck className="w-4 h-4 text-[#80182a]" />
            <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic">
              የቅዱሳን አበው ትምህርት (Patristic Quotations)
            </h3>
          </div>
          <div className="mt-2.5 space-y-2.5">
            {patristicQuotes.map((pq, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/80">
                <span className="text-xs font-bold text-[#80182a] block">
                  {pq.father} • <span className="font-normal text-stone-600">{pq.work}</span>
                </span>
                <p className="text-xs text-stone-800 italic mt-1 leading-relaxed border-l-2 border-[#c68a18] pl-2 font-serif-ethiopic">
                  "{pq.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Grounded Claims with Verified Citations */}
      {claims.length > 0 && (
        <div className="bg-white/95 border-2 border-[#c68a18]/40 rounded-2xl p-4 shadow-md text-stone-900">
          <div className="flex items-center justify-between pb-2 border-b border-amber-900/10">
            <h3 className="text-xs font-bold text-[#80182a] font-serif-ethiopic">
              የተረጋገጡ ምንጮች (Source Grounding)
            </h3>
            <span className="text-[10px] text-stone-500">
              {claims.length} የተረጋገጡ ምንጮች
            </span>
          </div>

          <div className="mt-2 space-y-2">
            {claims.map((c, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-amber-50/60 border border-amber-200/70 text-xs">
                <p className="text-stone-800 font-serif-ethiopic line-clamp-2 leading-relaxed">
                  {c.claim}
                </p>
                <div className="mt-1 flex items-center justify-between text-[10px] text-stone-500">
                  <span className="font-semibold text-[#80182a] truncate">{c.citation}</span>
                  <span className="text-emerald-700 font-bold">
                    {Math.round(c.confidence * 100)}% ማስረጃ
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
