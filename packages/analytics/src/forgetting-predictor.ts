export interface ForgettingPrediction {
  noteId: string;
  title: string;
  topic: string;
  stabilityDays: number;
  currentRetrievability: number; // 0.0 - 1.0
  retrievabilityIn7Days: number;
  retrievabilityIn30Days: number;
  retrievabilityIn90Days: number;
  forgettingRisk: 'low' | 'moderate' | 'high' | 'critical';
}

export class ForgettingPredictor {
  /**
   * Calculates FSRS memory retrievability R(t) = (1 + t / (9 * S))^-1
   */
  public static calculateRetrievability(elapsedDays: number, stabilityDays: number): number {
    if (stabilityDays <= 0) return 0;
    const r = Math.pow(1 + elapsedDays / (9 * stabilityDays), -1);
    return Math.max(0, Math.min(1.0, Number(r.toFixed(3))));
  }

  /**
   * Predicts memory decay over 7, 30, and 90 day horizons for a card
   */
  public static predictDecay(
    noteId: string,
    title: string,
    topic: string,
    lastReviewDate: Date,
    stabilityDays: number
  ): ForgettingPrediction {
    const now = new Date();
    const elapsedDays = Math.max(0, (now.getTime() - lastReviewDate.getTime()) / (1000 * 3600 * 24));

    const currentR = this.calculateRetrievability(elapsedDays, stabilityDays);
    const r7 = this.calculateRetrievability(elapsedDays + 7, stabilityDays);
    const r30 = this.calculateRetrievability(elapsedDays + 30, stabilityDays);
    const r90 = this.calculateRetrievability(elapsedDays + 90, stabilityDays);

    let forgettingRisk: 'low' | 'moderate' | 'high' | 'critical' = 'low';
    if (currentR < 0.60) {
      forgettingRisk = 'critical';
    } else if (currentR < 0.75) {
      forgettingRisk = 'high';
    } else if (currentR < 0.85) {
      forgettingRisk = 'moderate';
    }

    return {
      noteId,
      title,
      topic,
      stabilityDays,
      currentRetrievability: currentR,
      retrievabilityIn7Days: r7,
      retrievabilityIn30Days: r30,
      retrievabilityIn90Days: r90,
      forgettingRisk,
    };
  }
}
