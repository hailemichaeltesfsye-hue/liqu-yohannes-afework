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
      {/* Critic Evaluation Card */}
      {criticEvaluation && (
        <div className="sanctuary-card rounded-2xl p-5 text-stone-900">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#b47614]/15">
            <div className="flex items-center gap-2">
              {criticEvaluation.isApproved ? (
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
              ) : (
                <AlertCircle className="w-4 h-4 text-amber-700" />
              )}
              <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic">
                የዳኛና ገምጋሚ ወኪል ማረጋገጫ (Critic Judge)
              </h3>
            </div>
            <span
              className={`text-xs font-semibold ${
                criticEvaluation.isApproved ? "text-emerald-700" : "text-amber-700"
              }`}
            >
              {criticEvaluation.isApproved ? "Verified" : "Review"}
              {criticEvaluation.verifierProvider ? ` · ${criticEvaluation.verifierProvider}` : ""}
            </span>
          </div>

          <p className="text-xs text-stone-700 mt-3 font-serif-ethiopic leading-relaxed">
            {criticEvaluation.critiqueNotes}
          </p>

          <div className="mt-4 grid grid-cols-3 gap-3 pt-3 border-t border-[#b47614]/15 text-center tabular-nums">
            <div>
              <span className="text-[11px] text-stone-500 block">Factual Accuracy</span>
              <span className="text-emerald-700 font-bold text-sm">
                {Math.round(criticEvaluation.factualAccuracy * 100)}%
              </span>
            </div>
            <div>
              <span className="text-[11px] text-stone-500 block">Doctrinal Fit</span>
              <span className="text-emerald-700 font-bold text-sm">
                {Math.round(criticEvaluation.theologicalConsistency * 100)}%
              </span>
            </div>
            <div>
              <span className="text-[11px] text-stone-500 block">Source Support</span>
              <span className="text-emerald-700 font-bold text-sm">
                {Math.round(criticEvaluation.sourceSupport * 100)}%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Ge'ez Theological Terminology */}
      {geezTerms.length > 0 && (
        <div className="sanctuary-card rounded-2xl p-5 text-stone-900">
          <div className="flex items-center gap-2 pb-3 border-b border-[#b47614]/15">
            <Sparkles className="w-4 h-4 text-[#80182a]" />
            <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic">
              የግዕዝ ሥነ-መለኮታዊ ቃላት (Ge'ez Lexicon)
            </h3>
          </div>
          <div className="mt-3 divide-y divide-[#b47614]/15">
            {geezTerms.map((g, idx) => (
              <div key={idx} className="py-2.5 first:pt-0 last:pb-0">
                <span className="text-xs font-bold text-[#80182a] font-serif-ethiopic">
                  {g.term} · {g.geez}
                </span>
                <p className="text-xs text-stone-700 mt-1 leading-relaxed">{g.meaning}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Patristic Quotes */}
      {patristicQuotes.length > 0 && (
        <div className="sanctuary-card rounded-2xl p-5 text-stone-900">
          <div className="flex items-center gap-2 pb-3 border-b border-[#b47614]/15">
            <BookCheck className="w-4 h-4 text-[#80182a]" />
            <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic">
              የቅዱሳን አበው ትምህርት (Patristic Quotations)
            </h3>
          </div>
          <div className="mt-3 divide-y divide-[#b47614]/15">
            {patristicQuotes.map((pq, idx) => (
              <div key={idx} className="py-3 first:pt-0 last:pb-0">
                <span className="text-xs font-bold text-[#80182a] block">
                  {pq.father} <span className="font-normal text-stone-500">· {pq.work}</span>
                </span>
                <p className="text-xs text-stone-800 italic mt-1 leading-relaxed font-serif-ethiopic">
                  "{pq.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Grounded Claims */}
      {claims.length > 0 && (
        <div className="sanctuary-card rounded-2xl p-5 text-stone-900">
          <div className="flex items-center justify-between pb-3 border-b border-[#b47614]/15">
            <h3 className="text-xs font-bold text-[#80182a] font-serif-ethiopic">
              የተረጋገጡ ምንጮች (Source Grounding)
            </h3>
            <span className="text-xs text-stone-500 tabular-nums">{claims.length} verified</span>
          </div>

          <div className="mt-3 divide-y divide-[#b47614]/15">
            {claims.map((c, idx) => (
              <div key={idx} className="py-2.5 first:pt-0 last:pb-0 text-xs">
                <p className="text-stone-800 font-serif-ethiopic line-clamp-2 leading-relaxed">
                  {c.claim}
                </p>
                <div className="mt-1 flex items-center justify-between text-[11px] text-stone-500 tabular-nums">
                  <span className="font-semibold text-[#80182a] truncate">{c.citation}</span>
                  <span className="text-emerald-700 font-semibold">
                    {Math.round(c.confidence * 100)}% match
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
