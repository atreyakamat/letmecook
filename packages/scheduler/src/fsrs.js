"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FSRSScheduler = exports.DEFAULT_FSRS_PARAMS = exports.DEFAULT_FSRS_WEIGHTS = void 0;
const shared_1 = require("@letmecook/shared");
// Default FSRS-4.5 weights (19 parameters)
exports.DEFAULT_FSRS_WEIGHTS = [
    0.4025, 1.1838, 3.173, 15.691, 7.1949, 0.5345, 1.4604, 0.0046, 1.5457,
    0.1192, 1.0192, 1.9395, 0.11, 0.2968, 2.2698, 0.2315, 2.9898, 0.5165, 0.6621
];
exports.DEFAULT_FSRS_PARAMS = {
    requestRetention: 0.9,
    maximumInterval: 36500,
    w: exports.DEFAULT_FSRS_WEIGHTS,
};
class FSRSScheduler {
    params;
    constructor(params = {}) {
        this.params = { ...exports.DEFAULT_FSRS_PARAMS, ...params };
    }
    createNewCard(now = new Date()) {
        return {
            due: now,
            stability: 0,
            difficulty: 0,
            elapsedDays: 0,
            scheduledDays: 0,
            reps: 0,
            lapses: 0,
            state: shared_1.State.New,
            lastReview: undefined,
        };
    }
    /**
     * Calculates Retrievability R(d, S) = (1 + d / (9 * S)) ^ -1
     */
    retrievability(card, now = new Date()) {
        if (card.state === shared_1.State.New || card.stability <= 0)
            return 0;
        const elapsedDays = Math.max(0, (now.getTime() - (card.lastReview?.getTime() || now.getTime())) / (1000 * 60 * 60 * 24));
        return Math.pow(1 + elapsedDays / (9 * card.stability), -1);
    }
    /**
     * Schedule the card based on user recall rating (Again = 1, Hard = 2, Good = 3, Easy = 4)
     */
    repeat(card, rating, now = new Date()) {
        const w = this.params.w;
        const isNew = card.state === shared_1.State.New;
        const lastReview = card.lastReview || now;
        const elapsedDays = isNew ? 0 : Math.max(0, (now.getTime() - lastReview.getTime()) / (1000 * 60 * 60 * 24));
        let newStability = 0;
        let newDifficulty = 0;
        let newState = card.state;
        let lapses = card.lapses;
        if (isNew) {
            // Initial stability S0(r)
            newStability = w[rating - 1];
            // Initial difficulty D0(r)
            newDifficulty = Math.min(Math.max(w[4] - Math.exp(w[5] * (rating - 1)) + 1, 1), 10);
            newState = rating === shared_1.Rating.Again ? shared_1.State.Learning : shared_1.State.Review;
            if (rating === shared_1.Rating.Again)
                lapses += 1;
        }
        else {
            const currentR = this.retrievability(card, now);
            const currentD = card.difficulty;
            const currentS = card.stability;
            // Update Difficulty
            const nextD = currentD - w[6] * (rating - 3);
            const meanReversionD = w[7] * (w[4] - Math.exp(w[5] * 2) + 1) + (1 - w[7]) * nextD;
            newDifficulty = Math.min(Math.max(meanReversionD, 1), 10);
            if (rating === shared_1.Rating.Again) {
                // Post-lapse stability calculation
                newStability = w[11] * Math.pow(newDifficulty, -w[12]) * Math.pow(currentS + 1, w[13]) * Math.exp(w[14] * (1 - currentR));
                newState = shared_1.State.Relearning;
                lapses += 1;
            }
            else {
                // Recall success stability calculation
                const hardFactor = rating === shared_1.Rating.Hard ? w[15] : 1;
                const easyFactor = rating === shared_1.Rating.Easy ? w[16] : 1;
                const newSFactor = Math.exp(w[8]) * (11 - newDifficulty) * Math.pow(currentS, -w[9]) * (Math.exp(w[10] * (1 - currentR)) - 1) * hardFactor * easyFactor;
                newStability = currentS * (1 + newSFactor);
                newState = shared_1.State.Review;
            }
        }
        // Calculate Next Interval I(S, R_target) = S * 9 * (1/R_target - 1)
        const intervalDays = Math.min(this.params.maximumInterval, Math.max(1, Math.round(newStability * 9 * (1 / this.params.requestRetention - 1))));
        const nextDueDate = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);
        const updatedCard = {
            due: nextDueDate,
            stability: Number(newStability.toFixed(4)),
            difficulty: Number(newDifficulty.toFixed(4)),
            elapsedDays,
            scheduledDays: intervalDays,
            reps: card.reps + 1,
            lapses,
            state: newState,
            lastReview: now,
        };
        return { card: updatedCard, nextIntervalDays: intervalDays };
    }
}
exports.FSRSScheduler = FSRSScheduler;
//# sourceMappingURL=fsrs.js.map