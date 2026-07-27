"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateMasteryScore = calculateMasteryScore;
const shared_1 = require("@letmecook/shared");
/**
 * Calculates a Mastery Score between 0 and 100 based on FSRS card metrics:
 * Stability S (0-100+), Reps, Lapses, and State.
 */
function calculateMasteryScore(card) {
    if (card.state === shared_1.State.New || card.reps === 0) {
        return 0;
    }
    // Base stability contribution (Stability of 30+ days yields 60 points)
    const stabilityScore = Math.min(60, (card.stability / 30) * 60);
    // Repetition multiplier bonus (up to 20 points)
    const repScore = Math.min(20, card.reps * 2.5);
    // Penalty for lapses (-5 per lapse up to max -20)
    const lapsePenalty = Math.min(20, card.lapses * 5);
    // Mastery = stabilityScore + repScore - lapsePenalty + state bonus
    let stateBonus = 0;
    if (card.state === shared_1.State.Review)
        stateBonus = 20;
    else if (card.state === shared_1.State.Learning)
        stateBonus = 5;
    const finalScore = Math.max(0, Math.min(100, Math.round(stabilityScore + repScore + stateBonus - lapsePenalty)));
    return finalScore;
}
//# sourceMappingURL=mastery.js.map