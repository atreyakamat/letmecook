export enum State {
  New = 0,
  Learning = 1,
  Review = 2,
  Relearning = 3,
}

export enum Rating {
  Again = 1,
  Hard = 2,
  Good = 3,
  Easy = 4,
}

export interface FSRSCard {
  due: Date;
  stability: number;   // S
  difficulty: number;  // D (1.0 - 10.0)
  elapsedDays: number;
  scheduledDays: number;
  reps: number;
  lapses: number;
  state: State;
  lastReview?: Date;
}

export interface FSRSParameters {
  requestRetention: number; // target retrievability e.g. 0.9 (90%)
  maximumInterval: number;  // e.g. 36500 days
  w: number[];             // 19 weight parameters for FSRS-4.5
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
