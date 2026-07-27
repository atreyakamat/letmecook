import { FSRSCard, FSRSParameters, Rating } from '@letmecook/shared';
export declare const DEFAULT_FSRS_WEIGHTS: number[];
export declare const DEFAULT_FSRS_PARAMS: FSRSParameters;
export declare class FSRSScheduler {
    private params;
    constructor(params?: Partial<FSRSParameters>);
    createNewCard(now?: Date): FSRSCard;
    /**
     * Calculates Retrievability R(d, S) = (1 + d / (9 * S)) ^ -1
     */
    retrievability(card: FSRSCard, now?: Date): number;
    /**
     * Schedule the card based on user recall rating (Again = 1, Hard = 2, Good = 3, Easy = 4)
     */
    repeat(card: FSRSCard, rating: Rating, now?: Date): {
        card: FSRSCard;
        nextIntervalDays: number;
    };
}
//# sourceMappingURL=fsrs.d.ts.map