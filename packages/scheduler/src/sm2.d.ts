import { Rating } from '@letmecook/shared';
export interface SM2Item {
    interval: number;
    repetition: number;
    efactor: number;
}
export declare class SM2Scheduler {
    static calculate(item: SM2Item, rating: Rating): SM2Item;
}
//# sourceMappingURL=sm2.d.ts.map