export declare enum State {
    New = 0,
    Learning = 1,
    Review = 2,
    Relearning = 3
}
export declare enum Rating {
    Again = 1,
    Hard = 2,
    Good = 3,
    Easy = 4
}
export interface FSRSCard {
    due: Date;
    stability: number;
    difficulty: number;
    elapsedDays: number;
    scheduledDays: number;
    reps: number;
    lapses: number;
    state: State;
    lastReview?: Date;
}
export interface FSRSParameters {
    requestRetention: number;
    maximumInterval: number;
    w: number[];
}
export interface FSRSItemState {
    card: FSRSCard;
    log: {
        rating: Rating;
        state: State;
        due: Date;
        stability: number;
        difficulty: number;
        elapsedDays: number;
        lastReview: Date;
    };
}
//# sourceMappingURL=fsrs.d.ts.map