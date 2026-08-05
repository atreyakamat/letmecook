export interface DuplicateMatch {
  noteIdA: string;
  noteIdB: string;
  titleA: string;
  titleB: string;
  similarityScore: number; // 0.0 - 1.0
  recommendation: 'merge' | 'ignore' | 'separate';
}

export class DuplicateDetector {
  /**
   * Calculates Jaccard similarity coefficient between two string arrays of keywords/tokens
   */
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
   * Scans a set of notes for potential near-duplicates
   */
  public findDuplicates(notes: { id: string; title: string; keywords: string[]; content: string }[]): DuplicateMatch[] {
    const matches: DuplicateMatch[] = [];

    for (let i = 0; i < notes.length; i++) {
      for (let j = i + 1; j < notes.length; j++) {
        const noteA = notes[i];
        const noteB = notes[j];

        // 1. Keyword Similarity
        const keywordSim = this.calculateJaccardSimilarity(noteA.keywords, noteB.keywords);

        // 2. Title Exact/Partial Similarity
        const titleSim = noteA.title.toLowerCase() === noteB.title.toLowerCase() ? 1.0 : 0;

        const overallScore = Math.max(keywordSim, titleSim);

        if (overallScore >= 0.7) {
          matches.push({
            noteIdA: noteA.id,
            noteIdB: noteB.id,
            titleA: noteA.title,
            titleB: noteB.title,
            similarityScore: Number(overallScore.toFixed(2)),
            recommendation: overallScore >= 0.9 ? 'merge' : 'separate',
          });
        }
      }
    }

    return matches;
  }
}
