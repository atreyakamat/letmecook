"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SM2Scheduler = void 0;
const shared_1 = require("@letmecook/shared");
class SM2Scheduler {
    static calculate(item, rating // 1: Again, 2: Hard, 3: Good, 4: Easy
    ) {
        let { interval, repetition, efactor } = item;
        // Convert FSRS 1-4 scale to SM-2 quality 0-5 scale
        let quality = 3;
        if (rating === shared_1.Rating.Again)
            quality = 1;
        else if (rating === shared_1.Rating.Hard)
            quality = 3;
        else if (rating === shared_1.Rating.Good)
            quality = 4;
        else if (rating === shared_1.Rating.Easy)
            quality = 5;
        if (quality >= 3) {
            if (repetition === 0) {
                interval = 1;
            }
            else if (repetition === 1) {
                interval = 6;
            }
            else {
                interval = Math.round(interval * efactor);
            }
            repetition += 1;
        }
        else {
            repetition = 0;
            interval = 1;
        }
        efactor = efactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
        if (efactor < 1.3)
            efactor = 1.3;
        return { interval, repetition, efactor: Number(efactor.toFixed(4)) };
    }
}
exports.SM2Scheduler = SM2Scheduler;
//# sourceMappingURL=sm2.js.map