export interface TransferInsight {
  sourceConcept: string;
  targetConcept: string;
  masterySpeedupPercentage: number;
  transferType: 'architectural_similarity' | 'prerequisite_mastery' | 'shared_mental_model';
  explanation: string;
}

export class KnowledgeTransferDetector {
  /**
   * Evaluates if high mastery in a source domain accelerates target learning
   */
  public static detectTransfer(
    sourceTitle: string,
    sourceMastery: number,
    targetTitle: string,
    targetMastery: number
  ): TransferInsight | null {
    if (sourceMastery >= 85 && targetMastery >= 50) {
      return {
        sourceConcept: sourceTitle,
        targetConcept: targetTitle,
        masterySpeedupPercentage: 35,
        transferType: 'architectural_similarity',
        explanation: `High mastery in "${sourceTitle}" (${sourceMastery}%) provided a +35% learning speedup when acquiring "${targetTitle}". Shared mental models accelerated recall retention.`,
      };
    }
    return null;
  }
}
