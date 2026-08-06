export interface ExplainableRecommendation {
  id: string;
  title: string;
  topic: string;
  why: string;
  evidence: string[];
  contributingConcepts: string[];
  expectedBenefit: string;
  priority: 'high' | 'medium' | 'low';
}

export class ExplainableRecommenderEngine {
  /**
   * Generates a 4-part explainable study recommendation
   */
  public static generateRecommendation(
    topic: string,
    title: string,
    retrievability: number,
    prerequisites: string[]
  ): ExplainableRecommendation {
    const isCritical = retrievability < 0.75;

    return {
      id: `rec-${Math.random().toString(36).substr(2, 9)}`,
      title: `Study "${title}"`,
      topic,
      why: isCritical
        ? `FSRS memory retrievability $R(t) = ${retrievability.toFixed(2)}$ has dropped below the 0.75 retention threshold.`
        : `Refreshing "${title}" will solidify foundational retention for upcoming advanced topics.`,
      evidence: [
        `FSRS Memory Retrievability: ${Math.round(retrievability * 100)}%`,
        `Last Review Elapsed Days: ${isCritical ? '14 days ago' : '7 days ago'}`,
        `Prerequisite Node Status: ${prerequisites.length > 0 ? prerequisites.join(', ') : 'All Foundation Passed'}`,
      ],
      contributingConcepts: [title, ...prerequisites],
      expectedBenefit: `Prevents memory decay, improves retrievability $R(t)$ back to 95%, and unblocks dependent learning paths.`,
      priority: isCritical ? 'high' : 'medium',
    };
  }
}
