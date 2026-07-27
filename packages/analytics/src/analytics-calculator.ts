import { AnalyticsSummary, KnowledgeItem, TopicMastery } from '@letmecook/shared';

export class AnalyticsCalculator {
  public calculateSummary(items: KnowledgeItem[]): AnalyticsSummary {
    if (items.length === 0) {
      return {
        totalItems: 0,
        avgRetention: 0,
        avgMastery: 0,
        dueTodayCount: 0,
        masteryVelocity: 0,
        streakDays: 1,
        topics: [],
        retentionHistory: [],
        weakConcepts: [],
        masteredConcepts: [],
      };
    }

    const totalItems = items.length;
    const avgRetention = items.reduce((acc, item) => acc + item.retentionEstimate, 0) / totalItems;
    const avgMastery = Math.round(items.reduce((acc, item) => acc + item.masteryScore, 0) / totalItems);

    const weakConcepts = items
      .filter((item) => item.masteryScore < 65 || item.retentionEstimate < 0.7)
      .map((item) => ({
        id: item.id,
        title: item.title,
        topic: item.topic,
        masteryScore: item.masteryScore,
        retentionEstimate: item.retentionEstimate,
      }));

    const masteredConcepts = items
      .filter((item) => item.masteryScore >= 85 && item.retentionEstimate >= 0.9)
      .map((item) => ({
        id: item.id,
        title: item.title,
        topic: item.topic,
        masteryScore: item.masteryScore,
        retentionEstimate: item.retentionEstimate,
      }));

    // Group items by topic
    const topicMap = new Map<string, KnowledgeItem[]>();
    for (const item of items) {
      const existing = topicMap.get(item.topic) || [];
      existing.push(item);
      topicMap.set(item.topic, existing);
    }

    const topics: TopicMastery[] = Array.from(topicMap.entries()).map(([topic, topicItems]) => {
      const topicAvgMastery = Math.round(
        topicItems.reduce((acc, i) => acc + i.masteryScore, 0) / topicItems.length
      );
      const topicAvgRetention =
        topicItems.reduce((acc, i) => acc + i.retentionEstimate, 0) / topicItems.length;

      return {
        topic,
        count: topicItems.length,
        avgMastery: topicAvgMastery,
        avgRetention: topicAvgRetention,
        weakCount: topicItems.filter((i) => i.masteryScore < 65).length,
        strongCount: topicItems.filter((i) => i.masteryScore >= 85).length,
      };
    });

    const retentionHistory = [
      { date: 'Mon', retentionRate: Math.max(0.7, avgRetention - 0.08), reviewCount: 5, masteryScore: Math.max(50, avgMastery - 8) },
      { date: 'Tue', retentionRate: Math.max(0.72, avgRetention - 0.05), reviewCount: 8, masteryScore: Math.max(52, avgMastery - 5) },
      { date: 'Wed', retentionRate: Math.max(0.75, avgRetention - 0.03), reviewCount: 12, masteryScore: Math.max(55, avgMastery - 3) },
      { date: 'Thu', retentionRate: Math.max(0.78, avgRetention - 0.01), reviewCount: 7, masteryScore: Math.max(58, avgMastery - 1) },
      { date: 'Fri', retentionRate: avgRetention, reviewCount: 10, masteryScore: avgMastery },
    ];

    return {
      totalItems,
      avgRetention,
      avgMastery,
      dueTodayCount: weakConcepts.length > 0 ? weakConcepts.length : 1,
      masteryVelocity: Math.min(100, Math.round(avgMastery * 0.9 + 15)),
      streakDays: 4,
      topics,
      retentionHistory,
      weakConcepts,
      masteredConcepts,
    };
  }
}
