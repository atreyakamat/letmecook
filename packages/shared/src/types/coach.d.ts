export type CoachAdviceSeverity = 'info' | 'warning' | 'celebration' | 'recommendation';
export interface CoachAdvice {
    id: string;
    type: CoachAdviceSeverity;
    title: string;
    message: string;
    targetTopic?: string;
    targetItemIds?: string[];
    actionLabel?: string;
    createdAt: string;
}
export interface PrerequisiteChain {
    concept: string;
    prerequisites: string[];
    nextSteps: string[];
    readinessScore: number;
}
//# sourceMappingURL=coach.d.ts.map