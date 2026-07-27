import { FSRSScheduler } from '../fsrs.js';
import { Rating, State } from '@letmecook/shared';

describe('FSRS-4.5 Scheduler Engine', () => {
  let scheduler: FSRSScheduler;

  beforeEach(() => {
    scheduler = new FSRSScheduler();
  });

  test('creates new card with default initial state', () => {
    const card = scheduler.createNewCard();
    expect(card.state).toBe(State.New);
    expect(card.reps).toBe(0);
    expect(card.lapses).toBe(0);
  });

  test('first recall with rating GOOD transitions card to REVIEW state with increased stability', () => {
    const card = scheduler.createNewCard();
    const result = scheduler.repeat(card, Rating.Good);

    expect(result.card.state).toBe(State.Review);
    expect(result.card.reps).toBe(1);
    expect(result.card.stability).toBeGreaterThan(0);
    expect(result.nextIntervalDays).toBeGreaterThanOrEqual(1);
  });

  test('rating AGAIN causes lapse and transitions card to RELEARNING state', () => {
    const card = scheduler.createNewCard();
    const reviewResult = scheduler.repeat(card, Rating.Good);
    const lapseResult = scheduler.repeat(reviewResult.card, Rating.Again);

    expect(lapseResult.card.state).toBe(State.Relearning);
    expect(lapseResult.card.lapses).toBe(1);
  });
});
