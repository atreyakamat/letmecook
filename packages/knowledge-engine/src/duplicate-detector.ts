export interface WeightedDuplicateWeights {
  semantic: number;   // default 0.40
  title: number;      // default 0.30
  links: number;      // default 0.20
  tags: number;       // default 0.10
}

export interface DuplicateMatch {
  noteIdA: string;
  noteIdB: string;
  titleA: string;
  titleB: string;
  similarityScore: number; // 0.0 - 1.0
  breakdown: {
    semanticScore: number;
    titleScore: number;
    linksScore: number;
    tagsScore: number;
  };
  recommendation: 'merge' | 'ignore' | 'separate';
}

export class DuplicateDetector {
  private weights: WeightedDuplicateWeights;

  constructor(customWeights?: Partial<WeightedDuplicateWeights>) {
    this.weights = {
      semantic: 0.40,
      title: 0.30,
      links: 0.20,
      tags: 0.10,
      ...customWeights,
    };
  }

  public calculateJaccardSimilarity(tokensA: string[], tokensB: string[]): number {
    const setA = new Set(tokensA.map(t => t.toLowerCase()));
    const setB = new Set(tokensB.map(t => t.toLowerCase()));

    if (setA.size === 0 || setB.size === 0) return 0;

    let intersectionCount = 0;
    for (const item of setA) {
      if (setB.has(item)) {
        intersectionCount++;
      }
    }

    const unionSize = setA.size + setB.size - intersectionCount;
    return unionSize > 0 ? intersectionCount / unionSize : 0;
  }

  /**
   * Computes weighted multi-factor duplicate score
   */
  public computeWeightedScore(noteA: any, noteB: any): DuplicateMatch | null {
    // 1. Semantic / Keyword similarity (0.40 weight)
    const semanticScore = this.calculateJaccardSimilarity(noteA.keywords || [], noteB.keywords || []);

    // 2. Title similarity (0.30 weight)
    const titleScore = noteA.title.toLowerCase() === noteB.title.toLowerCase()
      ? 1.0
      : this.calculateJaccardSimilarity(noteA.title.split(/\s+/), noteB.title.split(/\s+/));

    // 3. Shared links similarity (0.20 weight)
    const linksScore = this.calculateJaccardSimilarity(noteA.outgoingLinks || [], noteB.outgoingLinks || []);

    // 4. Tags similarity (0.10 weight)
    const tagsScore = this.calculateJaccardSimilarity(noteA.tags || [], noteB.tags || []);

    const totalScore = (
      this.weights.semantic * semanticScore +
      this.weights.title * titleScore +
      this.weights.links * linksScore +
      this.weights.tags * tagsScore
    );

    if (totalScore >= 0.65) {
      return {
        noteIdA: noteA.id,
        noteIdB: noteB.id,
        titleA: noteA.title,
        titleB: noteB.title,
        similarityScore: Number(totalScore.toFixed(2)),
        breakdown: {
          semanticScore: Number(semanticScore.toFixed(2)),
          titleScore: Number(titleScore.toFixed(2)),
          linksScore: Number(linksScore.toFixed(2)),
          tagsScore: Number(tagsScore.toFixed(2)),
        },
        recommendation: totalScore >= 0.85 ? 'merge' : 'separate',
      };
    }

    return null;
  }
}
