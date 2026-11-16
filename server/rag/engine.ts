import { ORTHODOX_KNOWLEDGE_BASE, GEEZ_LEXICON, SourceDocument, GeEzTerm } from "../data/orthodoxSources.ts";
import { isModalConfigured, semanticSearchOnModal } from "../modalClient.ts";

export interface RetrievalResult {
  query: string;
  matchedSources: {
    source: SourceDocument;
    relevanceScore: number;
    matchedPassage: string;
  }[];
  geezTerms: GeEzTerm[];
  confidence: number;
  isVerified: boolean;
  retrievalMode: "local-bm25" | "hybrid-modal-bge-m3";
  unverifiedNote?: string;
}

export class RAGEngine {
  private sources: SourceDocument[] = ORTHODOX_KNOWLEDGE_BASE;
  private lexicon: GeEzTerm[] = GEEZ_LEXICON;

  public search(
    query: string,
    options?: {
      sourceType?: string;
      tradition?: string;
      topic?: string;
      language?: string;
      minConfidence?: number;
    }
  ): RetrievalResult {
    const qLower = query.toLowerCase().trim();
    const queryTokens = qLower.split(/\s+/).filter((t) => t.length > 1);

    // Search Ge'ez Lexicon
    const matchedGeez = this.lexicon.filter((item) => {
      return (
        item.term.toLowerCase().includes(qLower) ||
        item.geez.includes(query) ||
        item.transliteration.toLowerCase().includes(qLower) ||
        item.rootMeaning.toLowerCase().includes(qLower) ||
        item.theologicalDefinition.toLowerCase().includes(qLower)
      );
    });

    const scoredSources: {
      source: SourceDocument;
      relevanceScore: number;
      matchedPassage: string;
    }[] = [];

    for (const doc of this.sources) {
      if (options?.sourceType && doc.sourceType.toLowerCase() !== options.sourceType.toLowerCase()) {
        continue;
      }
      if (options?.tradition && doc.tradition.toLowerCase() !== options.tradition.toLowerCase()) {
        continue;
      }

      let score = 0;
      const combinedText = `${doc.title} ${doc.titleAmharic} ${doc.author} ${doc.authorAmharic} ${doc.content} ${(doc.topic || []).join(" ")} ${doc.citation}`.toLowerCase();

      if (qLower && combinedText.includes(qLower)) {
        score += 3.0;
      }

      for (const token of queryTokens) {
        if (combinedText.includes(token)) {
          score += 0.8;
        }
      }

      for (const t of doc.topic) {
        if (t.toLowerCase().includes(qLower) || qLower.includes(t.toLowerCase())) {
          score += 1.5;
        }
      }

      if (doc.geezText && query.includes(doc.geezText.substring(0, 5))) {
        score += 2.0;
      }

      if (score > 0) {
        const sentences = doc.content.split(/([።.?!])/);
        let bestSnippet = doc.content.slice(0, 220) + "...";
        for (const s of sentences) {
          if (queryTokens.some((tok) => s.toLowerCase().includes(tok))) {
            bestSnippet = s.trim();
            break;
          }
        }

        const normalizedScore = Math.min(1.0, score / 4.0) * doc.confidenceScore;
        scoredSources.push({
          source: doc,
          relevanceScore: Number(normalizedScore.toFixed(2)),
          matchedPassage: bestSnippet,
        });
      }
    }

    scoredSources.sort((a, b) => b.relevanceScore - a.relevanceScore);

    const topSources = scoredSources.slice(0, 5);
    const avgConfidence =
      topSources.length > 0
        ? Number((topSources.reduce((acc, curr) => acc + curr.relevanceScore, 0) / topSources.length).toFixed(2))
        : 0;

    const minConfidenceThreshold = options?.minConfidence ?? 0.35;
    const isVerified = topSources.length > 0 && avgConfidence >= minConfidenceThreshold;

    return {
      query,
      matchedSources: topSources,
      geezTerms: matchedGeez,
      confidence: avgConfidence,
      isVerified,
      retrievalMode: "local-bm25",
      unverifiedNote: isVerified
        ? undefined
        : "ከተረጋገጡ ምንጮች ይህንን የትምህርት ነጥብ ሙሉ ለሙሉ ማረጋገጥ አልተቻለም። / Could not definitively verify this claim from the available primary sources.",
    };
  }

  /**
   * Hybrid semantic + keyword retrieval: blends local lexical scoring with
   * Modal BAAI/bge-m3 semantic similarity when MODAL_ENDPOINT_URL is configured.
   */
  public async searchHybrid(
    query: string,
    options?: {
      sourceType?: string;
      tradition?: string;
      minConfidence?: number;
    }
  ): Promise<RetrievalResult> {
    const localResult = this.search(query, options);

    if (!isModalConfigured()) {
      return localResult;
    }

    const candidates = this.sources
      .filter((doc) => {
        if (options?.sourceType && doc.sourceType.toLowerCase() !== options.sourceType.toLowerCase()) return false;
        if (options?.tradition && doc.tradition.toLowerCase() !== options.tradition.toLowerCase()) return false;
        return true;
      })
      .map((doc) => ({
        id: doc.id,
        text: `${doc.title} (${doc.titleAmharic}). ${doc.author}. ${doc.content}`,
      }));

    const modalMatches = await semanticSearchOnModal(query, candidates, 5);
    if (!modalMatches || modalMatches.length === 0) {
      return localResult;
    }

    const scoreMap = new Map<string, { source: SourceDocument; score: number; snippet: string }>();

    for (const local of localResult.matchedSources) {
      scoreMap.set(local.source.id, {
        source: local.source,
        score: local.relevanceScore * 0.45,
        snippet: local.matchedPassage,
      });
    }

    for (const m of modalMatches) {
      const doc = this.getDocumentById(m.id);
      if (!doc) continue;
      const existing = scoreMap.get(doc.id);
      const semanticScore = Math.max(0, Math.min(1, m.score)) * 0.65;
      if (existing) {
        existing.score = Number(Math.min(1, existing.score + semanticScore).toFixed(2));
      } else {
        scoreMap.set(doc.id, {
          source: doc,
          score: Number(Math.min(1, semanticScore).toFixed(2)),
          snippet: doc.content.slice(0, 220) + (doc.content.length > 220 ? "..." : ""),
        });
      }
    }

    const merged = Array.from(scoreMap.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
      .map((item) => ({
        source: item.source,
        relevanceScore: item.score,
        matchedPassage: item.snippet,
      }));

    const avgConfidence =
      merged.length > 0
        ? Number((merged.reduce((acc, c) => acc + c.relevanceScore, 0) / merged.length).toFixed(2))
        : 0;

    const minConfidence = options?.minConfidence ?? 0.3;
    const isVerified = merged.length > 0 && avgConfidence >= minConfidence;

    return {
      query,
      matchedSources: merged,
      geezTerms: localResult.geezTerms,
      confidence: avgConfidence,
      isVerified,
      retrievalMode: "hybrid-modal-bge-m3",
      unverifiedNote: isVerified ? undefined : localResult.unverifiedNote,
    };
  }

  public getDocumentById(id: string): SourceDocument | undefined {
    return this.sources.find((s) => s.id === id);
  }

  public getAllSources(): SourceDocument[] {
    return this.sources;
  }

  public getAllGeezTerms(): GeEzTerm[] {
    return this.lexicon;
  }
}

export const ragEngine = new RAGEngine();
