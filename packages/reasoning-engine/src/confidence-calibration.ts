export interface CalibrationResult {
  conceptTitle: string;
  selfReportedConfidence: number; // 1 - 5 scale
  actualRecallAccuracy: number; // 0 - 100 percentage
  calibrationState: 'well_calibrated' | 'overconfident' | 'underconfident';
  calibrationDelta: number; // difference score
  recommendation: string;
}

export class ConfidenceCalibrator {
  /**
   * Evaluates self-reported confidence against actual recall test accuracy
   */
  public static calibrate(
    conceptTitle: string,
    selfReportedConfidence: number, // 1 to 5
    actualAccuracyPercentage: number // 0 to 100
  ): CalibrationResult {
    // Normalize self-reported confidence to 0-100 scale (1=20, 5=100)
    const expectedScore = selfReportedConfidence * 20;
    const delta = expectedScore - actualAccuracyPercentage;

    let calibrationState: 'well_calibrated' | 'overconfident' | 'underconfident' = 'well_calibrated';
    let recommendation = `Confidence is accurately calibrated for "${conceptTitle}". Keep current review cadence.`;

    if (delta > 25) {
      calibrationState = 'overconfident';
      recommendation = `Overconfidence gap detected for "${conceptTitle}"! You rated confidence as ${selfReportedConfidence}/5, but scored ${actualAccuracyPercentage}%. Prioritize active Socratic recall.`;
    } else if (delta < -25) {
      calibrationState = 'underconfident';
      recommendation = `Underconfidence detected for "${conceptTitle}". You rated confidence as ${selfReportedConfidence}/5, but scored ${actualAccuracyPercentage}%. You know this topic better than you think!`;
    }

    return {
      conceptTitle,
      selfReportedConfidence,
      actualRecallAccuracy: actualAccuracyPercentage,
      calibrationState,
      calibrationDelta: Math.abs(delta),
      recommendation,
    };
  }
}
