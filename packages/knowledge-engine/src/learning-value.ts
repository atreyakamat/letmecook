export interface LearningValueFactors {
  permanence: number;      // 0 - 100
  utility: number;         // 0 - 100
  complexity: number;      // 0 - 100
  careerRelevance: number; // 0 - 100
  reuseFrequency: number;  // 0 - 100
}

export class LearningValueClassifier {
  /**
   * Calculates weighted Learning Value score from factor components
   * Formula: 0.30*P + 0.25*U + 0.20*C + 0.15*CR + 0.10*RF
   */
  public static calculateScore(factors: LearningValueFactors): number {
    const raw = (
      0.30 * factors.permanence +
      0.25 * factors.utility +
      0.20 * factors.complexity +
      0.15 * factors.careerRelevance +
      0.10 * factors.reuseFrequency
    );

    return Math.max(0, Math.min(100, Math.round(raw)));
  }

  /**
   * Heuristic fallback classifier when AI score is unavailable
   */
  public static evaluateHeuristic(title: string, content: string, tags: string[] = []): number {
    const lowerTitle = title.toLowerCase();
    const lowerTags = tags.map(t => t.toLowerCase());

    // Low-value scratchpad patterns
    if (
      lowerTitle.includes('todo') ||
      lowerTitle.includes('scratchpad') ||
      lowerTitle.includes('shopping') ||
      lowerTitle.includes('grocery') ||
      lowerTitle.includes('meeting notes') ||
      lowerTags.includes('scratchpad') ||
      lowerTags.includes('todo')
    ) {
      return 15;
    }

    // High-value technical patterns
    let permanence = 60;
    let utility = 60;
    let complexity = 50;

    if (
      lowerTitle.includes('algorithm') ||
      lowerTitle.includes('system design') ||
      lowerTitle.includes('architecture') ||
      lowerTitle.includes('distributed') ||
      lowerTitle.includes('react') ||
      lowerTitle.includes('docker') ||
      lowerTitle.includes('kubernetes')
    ) {
      permanence = 90;
      utility = 95;
      complexity = 85;
    }

    return this.calculateScore({
      permanence,
      utility,
      complexity,
      careerRelevance: 70,
      reuseFrequency: 60,
    });
  }

  /**
   * Determines if candidate meets eligibility threshold (default >= 50)
   */
  public static isEligibleCandidate(score: number, threshold: number = 50): boolean {
    return score >= threshold;
  }
}
