import React, { useState, useEffect } from "react";
import { ShieldCheck, Search, BookOpen, Filter, Database, CheckCircle, AlertTriangle } from "lucide-react";
import { SourceDocument, SupportedLanguage } from "../types";

interface SourceLibraryViewProps {
  language: SupportedLanguage;
}

export const SourceLibraryView: React.FC<SourceLibraryViewProps> = () => {
  const [sources, setSources] = useState<SourceDocument[]>([]);
  const [filterType, setFilterType] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSource, setSelectedSource] = useState<SourceDocument | null>(null);

  useEffect(() => {
    fetch("/api/sources")
      .then((res) => res.json())
      .then((data) => {
        if (data.sources) {
          setSources(data.sources);
          setSelectedSource(data.sources[0]);
        }
      })
      .catch((e) => console.error(e));
  }, []);

  const filtered = sources.filter((s) => {
    const matchesType = filterType === "All" || s.sourceType.toLowerCase() === filterType.toLowerCase();
    const matchesSearch =
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.titleAmharic.includes(searchQuery) ||
      s.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.citation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Banner */}
      <div className="bg-[#141110] border border-stone-800 rounded-2xl p-5 shadow-lg">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#d4af37]" />
          <h1 className="text-xl sm:text-2xl font-bold text-[#f5e7b2] font-serif-ethiopic">
            የተረጋገጡ ምንጮች ቤተ-መጻሕፍት (Verified Source Library & RAG Inspector)
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-stone-300 mt-1">
          በስርዓቱ ውስጥ የተካተቱ 81ዱ መጻሕፍት፣ የሃይማኖተ አበው ድርሳናት፣ የቅዳሴ መጻሕፍት፣ ፍትሐ ነገሥትና ገዳማዊ ጽሑፎች።
        </p>

        {/* Controls */}
        <div className="mt-4 flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-3 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="በደራሲ፣ በርእስ፣ በጥቅስ ወይም በይዘት ፈልግ..."
              className="w-full bg-stone-950 border border-stone-700 rounded-xl pl-9 pr-3 py-2 text-xs text-stone-100 font-serif-ethiopic focus:outline-none focus:border-[#d4af37]"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-200 cursor-pointer focus:outline-none"
          >
            <option value="All">ሁሉም ምንጮች (All Categories)</option>
            <option value="Scripture">ቅዱሳት መጻሕፍት (Scripture)</option>
            <option value="Patristic">የሊቃውንት ድርሳናት (Patristic)</option>
            <option value="Dogmatic">ዶግማና ቀኖና (Dogmatic)</option>
            <option value="Liturgical">ሥርዓተ ቅዳሴ (Liturgical)</option>
            <option value="Monastic">ገዳማዊ ሥነ-ጽሑፍ (Monastic)</option>
            <option value="Historical">ታሪካዊ ሰነዶች (Historical)</option>
          </select>
        </div>
      </div>

      {/* Grid of Sources & Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Source List (5 Cols) */}
        <div className="lg:col-span-5 space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
          <div className="flex items-center justify-between text-xs text-stone-400 px-1">
            <span>የተገኙ ሰነዶች፡ {filtered.length}</span>
            <span className="text-emerald-400 font-medium">100% ቀኖናዊ እውነታ</span>
          </div>

          {filtered.map((doc) => {
            const isSelected = selectedSource?.id === doc.id;
            return (
              <button
                key={doc.id}
                onClick={() => setSelectedSource(doc)}
                className={`w-full text-left p-3.5 rounded-xl border transition flex flex-col justify-between ${
                  isSelected
                    ? "bg-[#80182a] text-[#f5e7b2] border-[#d4af37] shadow-md"
                    : "bg-stone-900/60 text-stone-300 border-stone-800 hover:border-amber-900/60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-stone-950/70 border border-stone-700 text-amber-200">
                    {doc.sourceType}
                  </span>
                  <span className="text-[10px] text-stone-400 font-medium">
                    {Math.round(doc.confidenceScore * 100)}% Confidence
                  </span>
                </div>

                <h3 className="text-xs sm:text-sm font-bold font-serif-ethiopic mt-1.5">
                  {doc.titleAmharic}
                </h3>
                <span className="text-[11px] text-stone-400 block mt-0.5">
                  ደራሲ፡ {doc.authorAmharic || doc.author}
                </span>

                <div className="mt-2 pt-2 border-t border-stone-800/80 flex items-center justify-between text-[10px] text-stone-400">
                  <span className="truncate max-w-[180px]">{doc.citation}</span>
                  <span className="text-[#d4af37]">{doc.language}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Document Detailed Inspection (7 Cols) */}
        <div className="lg:col-span-7">
          {selectedSource ? (
            <div className="bg-[#181312] border-2 border-[#d4af37]/40 rounded-2xl p-6 shadow-2xl space-y-4">
              <div className="pb-3 border-b border-stone-800 flex items-start justify-between">
                <div>
                  <span className="text-xs text-amber-400 uppercase tracking-wider font-semibold block">
                    {selectedSource.tradition} • {selectedSource.sourceType}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#f5e7b2] font-serif-ethiopic mt-1">
                    {selectedSource.titleAmharic}
                  </h2>
                  <span className="text-xs text-stone-400">{selectedSource.title}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 font-semibold block">
                    የተረጋገጠ ምንጭ
                  </span>
                  <span className="text-[10px] text-stone-400 mt-1 block">
                    ID: {selectedSource.id}
                  </span>
                </div>
              </div>

              {/* Author & Citation */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800">
                  <span className="text-stone-400 block">ደራሲ / ሊቅ፡</span>
                  <span className="font-semibold text-stone-200 font-serif-ethiopic">
                    {selectedSource.authorAmharic} ({selectedSource.author})
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800">
                  <span className="text-stone-400 block">ቀኖናዊ ጥቀስ (Citation):</span>
                  <span className="font-semibold text-amber-200">
                    {selectedSource.citation}
                  </span>
                </div>
              </div>

              {/* Content Passage */}
              <div className="p-4 rounded-xl bg-stone-950/80 border border-stone-800 space-y-2">
                <span className="text-xs font-bold text-[#d4af37] uppercase tracking-wide block font-serif-ethiopic">
                  የተመዘገበ የጽሑፍ ክፍል (Source Content Chunk)
                </span>
                <p className="text-xs sm:text-sm font-serif-ethiopic text-stone-200 leading-relaxed whitespace-pre-line">
                  {selectedSource.content}
                </p>
              </div>

              {/* Ge'ez Original if available */}
              {selectedSource.geezText && (
                <div className="p-4 rounded-xl bg-[#230f14] border border-[#80182a]/60 space-y-1.5">
                  <span className="text-xs font-bold text-amber-300 uppercase tracking-wide block font-serif-ethiopic">
                    የግዕዝ ቀዳሚ ጽሑፍ (Original Ge'ez)
                  </span>
                  <p className="text-xs sm:text-sm font-serif-ethiopic text-amber-100 leading-relaxed italic">
                    "{selectedSource.geezText}"
                  </p>
                </div>
              )}

              {/* Topics Tags */}
              <div className="pt-2 flex flex-wrap gap-1.5 items-center">
                <span className="text-xs text-stone-400 font-medium">ርእሰ-ጉዳዮች፡</span>
                {selectedSource.topic.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] px-2.5 py-0.5 rounded-md bg-stone-900 text-stone-300 border border-stone-800 font-serif-ethiopic"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-[#141110] border border-stone-800 rounded-2xl p-6 text-center text-stone-400">
              ሰነድ ይምረጡ
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
