export interface RecommendationFeedbackRecord {
  id: string;
  recommendationId: string;
  topic: string;
  action: 'HELPFUL' | 'NOT_HELPFUL' | 'IGNORED' | 'FOLLOWED_LATER';
  timestamp: string;
  subsequentMasteryScore?: number;
}

export class RecommendationFeedbackEngine {
  private feedbackRecords: RecommendationFeedbackRecord[] = [];

  public recordFeedback(recommendationId: string, topic: string, action: 'HELPFUL' | 'NOT_HELPFUL' | 'IGNORED' | 'FOLLOWED_LATER'): RecommendationFeedbackRecord {
    const record: RecommendationFeedbackRecord = {
      id: `fb-${Math.random().toString(36).substr(2, 9)}`,
      recommendationId,
      topic,
      action,
      timestamp: new Date().toISOString(),
    };
    this.feedbackRecords.push(record);
    return record;
  }

  public getAcceptanceMetrics(): { total: number; helpfulCount: number; notHelpfulCount: number; acceptanceRate: number } {
    const total = this.feedbackRecords.length;
    if (total === 0) {
      return { total: 0, helpfulCount: 0, notHelpfulCount: 0, acceptanceRate: 1.0 };
    }
    const helpfulCount = this.feedbackRecords.filter(r => r.action === 'HELPFUL' || r.action === 'FOLLOWED_LATER').length;
    const notHelpfulCount = this.feedbackRecords.filter(r => r.action === 'NOT_HELPFUL').length;
    return {
      total,
      helpfulCount,
      notHelpfulCount,
      acceptanceRate: Math.round((helpfulCount / total) * 100) / 100,
    };
  }
}
