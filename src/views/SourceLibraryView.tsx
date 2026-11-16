import React, { useState, useEffect } from "react";
import { ShieldCheck, Search, Sparkles } from "lucide-react";
import { SourceDocument, SupportedLanguage } from "../types";

interface SourceLibraryViewProps {
  language: SupportedLanguage;
}

export const SourceLibraryView: React.FC<SourceLibraryViewProps> = () => {
  const [sources, setSources] = useState<SourceDocument[]>([]);
  const [filterType, setFilterType] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSource, setSelectedSource] = useState<SourceDocument | null>(null);
  const [ragModeLabel, setRagModeLabel] = useState<string>("");
  const [isSearchingRag, setIsSearchingRag] = useState(false);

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

  const handleHybridRagSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearchingRag(true);
    try {
      const res = await fetch("/api/rag/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: searchQuery,
          sourceType: filterType === "All" ? undefined : filterType,
        }),
      });
      const data = await res.json();
      setRagModeLabel(
        `${data.retrievalMode || "local-bm25"} · ${data.matchedSources?.length || 0} ranked matches`
      );
      if (data.matchedSources?.[0]?.source) {
        setSelectedSource(data.matchedSources[0].source);
      }
    } catch {
      // ignore
    } finally {
      setIsSearchingRag(false);
    }
  };

  const filtered = sources.filter((s) => {
    const matchesType =
      filterType === "All" || s.sourceType.toLowerCase() === filterType.toLowerCase();
    const matchesSearch =
      !searchQuery.trim() ||
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.titleAmharic.includes(searchQuery) ||
      s.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.citation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="sanctuary-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#80182a]" />
            <h1 className="text-xl sm:text-2xl font-bold text-[#80182a] font-serif-ethiopic">
              የተረጋገጡ ምንጮች ቤተ-መጻሕፍት (Verified Source Library & Hybrid RAG)
            </h1>
          </div>
          {ragModeLabel && (
            <span className="text-xs text-emerald-700 font-medium tabular-nums">
              {ragModeLabel}
            </span>
          )}
        </div>
        <p className="text-xs sm:text-sm text-stone-600 font-serif-ethiopic">
          በስርዓቱ ውስጥ የተካተቱ 81ዱ መጻሕፍት፣ የሃይማኖተ አበው ድርሳናት፣ የቅዳሴ መጻሕፍት፣ ፍትሐ ነገሥትና ገዳማዊ ጽሑፎች።
        </p>

        <form onSubmit={handleHybridRagSearch} className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="በደራሲ፣ በርእስ፣ በጥቅስ ወይም በትርጉም ፈልግ..."
              className="w-full bg-[#faf7f0] border border-[#b47614]/30 rounded-xl pl-10 pr-3 py-2.5 text-xs sm:text-sm text-stone-900 font-serif-ethiopic focus:outline-none focus:border-[#80182a]"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-[#faf7f0] border border-[#b47614]/30 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-stone-800 cursor-pointer focus:outline-none"
          >
            <option value="All">All Categories</option>
            <option value="Scripture">Scripture (ቅዱሳት መጻሕፍት)</option>
            <option value="Patristic">Patristic (የሊቃውንት ድርሳናት)</option>
            <option value="Dogmatic">Dogmatic (ዶግማና ቀኖና)</option>
            <option value="Liturgical">Liturgical (ሥርዓተ ቅዳሴ)</option>
            <option value="Monastic">Monastic (ገዳማዊ ሥነ-ጽሑፍ)</option>
            <option value="Historical">Historical (ታሪካዊ ሰነዶች)</option>
          </select>
          <button
            type="submit"
            disabled={isSearchingRag}
            className="px-4 py-2.5 rounded-xl bg-[#80182a] hover:bg-[#691221] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            <span>{isSearchingRag ? "Searching..." : "Semantic Rank"}</span>
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
          <div className="flex items-center justify-between text-xs text-stone-500 px-1 tabular-nums">
            <span>የተገኙ ሰነዶች · {filtered.length}</span>
            <span className="text-emerald-700 font-medium">Canonical Primary Sources</span>
          </div>

          {filtered.map((doc) => {
            const isSelected = selectedSource?.id === doc.id;
            return (
              <button
                key={doc.id}
                onClick={() => setSelectedSource(doc)}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#80182a] text-white border-[#80182a]"
                    : "bg-white text-stone-800 border-[#b47614]/25 hover:bg-amber-50/70"
                }`}
              >
                <div
                  className={`flex items-center justify-between text-[11px] tabular-nums ${
                    isSelected ? "text-amber-200" : "text-stone-500"
                  }`}
                >
                  <span>
                    {doc.sourceType} · {doc.language}
                  </span>
                  <span>{Math.round(doc.confidenceScore * 100)}% trust</span>
                </div>

                <h3 className="text-sm font-bold font-serif-ethiopic mt-1">{doc.titleAmharic}</h3>
                <span
                  className={`text-xs block mt-0.5 ${
                    isSelected ? "text-amber-100" : "text-stone-600"
                  }`}
                >
                  {doc.authorAmharic || doc.author}
                </span>
                <span
                  className={`text-[11px] block mt-1.5 truncate ${
                    isSelected ? "text-amber-200/90" : "text-[#80182a]"
                  }`}
                >
                  {doc.citation}
                </span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7">
          {selectedSource ? (
            <div className="sanctuary-card rounded-2xl p-6 sm:p-7 space-y-5">
              <div className="pb-4 border-b border-[#b47614]/15 flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs text-stone-500 block">
                    {selectedSource.tradition} · {selectedSource.sourceType} · ID: {selectedSource.id}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#80182a] font-serif-ethiopic mt-1">
                    {selectedSource.titleAmharic}
                  </h2>
                  <span className="text-xs text-stone-600">{selectedSource.title}</span>
                </div>
                <span className="text-xs font-semibold text-emerald-700 shrink-0">
                  Verified Source
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pb-4 border-b border-[#b47614]/15">
                <div>
                  <span className="text-stone-500 block">ደራሲ / ሊቅ (Author)</span>
                  <span className="font-semibold text-stone-900 font-serif-ethiopic">
                    {selectedSource.authorAmharic} · {selectedSource.author}
                  </span>
                </div>
                <div>
                  <span className="text-stone-500 block">ቀኖናዊ ጥቀስ (Citation)</span>
                  <span className="font-semibold text-[#80182a]">{selectedSource.citation}</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-bold text-stone-500 block font-serif-ethiopic">
                  የተመዘገበ የጽሑፍ ክፍል (Source Text)
                </span>
                <p className="text-xs sm:text-sm font-serif-ethiopic text-stone-800 leading-relaxed whitespace-pre-line">
                  {selectedSource.content}
                </p>
              </div>

              {selectedSource.geezText && (
                <div className="p-4 rounded-xl bg-[#faf5e9] border border-[#b47614]/25 space-y-1">
                  <span className="text-xs font-bold text-[#80182a] block font-serif-ethiopic">
                    የግዕዝ ቀዳሚ ጽሑፍ (Original Ge'ez)
                  </span>
                  <p className="text-xs sm:text-sm font-serif-ethiopic text-stone-900 leading-relaxed italic">
                    "{selectedSource.geezText}"
                  </p>
                </div>
              )}

              <div className="pt-3 border-t border-[#b47614]/15 text-xs text-stone-600">
                <span className="font-semibold text-stone-800">Topics: </span>
                {selectedSource.topic.join(" · ")}
              </div>
            </div>
          ) : (
            <div className="sanctuary-card rounded-2xl p-8 text-center text-stone-500">
              ሰነድ ይምረጡ (Select a document)
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
