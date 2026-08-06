export interface RecommendationEvaluationRecord {
  id: string;
  recommendationId: string;
  predictedOutcomeScore: number;
  actualOutcomeScore: number;
  confidence: number;
  calibrationError: number;
  isCorrect: boolean;
}

export class AISelfEvaluator {
  private records: RecommendationEvaluationRecord[] = [];

  public recordEvaluation(recommendationId: string, predictedScore: number, actualScore: number, confidence: number): RecommendationEvaluationRecord {
    const error = Math.abs(predictedScore - actualScore);
    const isCorrect = error <= 15;
    const record: RecommendationEvaluationRecord = {
      id: `eval-${Math.random().toString(36).substr(2, 9)}`,
      recommendationId,
      predictedOutcomeScore: predictedScore,
      actualOutcomeScore: actualScore,
      confidence,
      calibrationError: Math.round(error * 100) / 100,
      isCorrect,
    };
    this.records.push(record);
    return record;
  }

  public getCalibrationStats(): { totalEvaluations: number; avgCalibrationError: number; accuracyPercentage: number; statusText: string } {
    if (this.records.length === 0) {
      return {
        totalEvaluations: 0,
        avgCalibrationError: 0,
        accuracyPercentage: 0,
        statusText: 'Insufficient data to draw a statistically meaningful conclusion.',
      };
    }

    const total = this.records.length;
    const correctCount = this.records.filter(r => r.isCorrect).length;
    const avgError = this.records.reduce((acc, r) => acc + r.calibrationError, 0) / total;

    return {
      totalEvaluations: total,
      avgCalibrationError: Math.round(avgError * 100) / 100,
      accuracyPercentage: Math.round((correctCount / total) * 100),
      statusText: `Evaluated ${total} recommendations with ${Math.round((correctCount / total) * 100)}% accuracy.`,
    };
  }
}
