import { ORTHODOX_KNOWLEDGE_BASE, GEEZ_LEXICON, SourceDocument, GeEzTerm } from "../data/orthodoxSources.ts";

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

    // Score and filter sources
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

      // Check full query
      if (combinedText.includes(qLower)) {
        score += 3.0;
      }

      // Check tokens
      for (const token of queryTokens) {
        if (combinedText.includes(token)) {
          score += 0.8;
        }
      }

      // Topic boost
      for (const t of doc.topic) {
        if (t.toLowerCase().includes(qLower) || qLower.includes(t.toLowerCase())) {
          score += 1.5;
        }
      }

      // Ge'ez matching boost
      if (doc.geezText && query.includes(doc.geezText.substring(0, 5))) {
        score += 2.0;
      }

      if (score > 0) {
        // Extract most relevant snippet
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
      unverifiedNote: isVerified
        ? undefined
        : "ከተረጋገጡ ምንጮች ይህንን የትምህርት ነጥብ ሙሉ ለሙሉ ማረጋገጥ አልተቻለም። / Could not definitively verify this claim from the available primary sources.",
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
