export interface RetentionTrendPoint {
    date: string;
    retentionRate: number;
    reviewCount: number;
    masteryScore: number;
}
export interface TopicMastery {
    topic: string;
    count: number;
    avgMastery: number;
    avgRetention: number;
    weakCount: number;
    strongCount: number;
}
export interface AnalyticsSummary {
    totalItems: number;
    avgRetention: number;
    avgMastery: number;
    dueTodayCount: number;
    masteryVelocity: number;
    streakDays: number;
    topics: TopicMastery[];
    retentionHistory: RetentionTrendPoint[];
    weakConcepts: {
        id: string;
        title: string;
        topic: string;
        masteryScore: number;
        retentionEstimate: number;
    }[];
    masteredConcepts: {
        id: string;
        title: string;
        topic: string;
        masteryScore: number;
        retentionEstimate: number;
    }[];
}
//# sourceMappingURL=analytics.d.ts.map