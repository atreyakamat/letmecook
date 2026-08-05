# `@letmecook/scheduler`

Deterministic Spaced Repetition Scheduling Engine implementing **FSRS-4.5** (Free Spaced Repetition Scheduler) and **SM-2**.

---

## 🏛️ Architecture & Role
The scheduler module calculates review intervals and card stability deterministically based on user recall ratings. In accordance with letmecook's core principles, **the AI is advisory, while the scheduler remains 100% deterministic**.

```text
                  ┌──────────────────────┐
                  │ @letmecook/scheduler │
                  └──────────┬───────────┘
                             │
            ┌────────────────┴────────────────┐
            ▼                                 ▼
   FSRSScheduler (v4.5)              SM2Scheduler (Fallback)
```

---

## 📋 Public API

### `FSRSScheduler`
- `createNewCard(now?: Date): FSRSCard` — Initializes a new card in `State.New`.
- `retrievability(card: FSRSCard, now?: Date): number` — Calculates current retrievability $R(d, S) = (1 + d / (9 \cdot S))^{-1}$.
- `repeat(card: FSRSCard, rating: Rating, now?: Date): { card: FSRSCard, nextIntervalDays: number }` — Computes updated stability, difficulty, and next due date.

---

## 💡 Example Usage

```typescript
import { FSRSScheduler } from '@letmecook/scheduler';
import { Rating } from '@letmecook/shared';

const scheduler = new FSRSScheduler({ requestRetention: 0.9 });
const card = scheduler.createNewCard();
const { card: updatedCard, nextIntervalDays } = scheduler.repeat(card, Rating.Good);

console.log(`Next review in ${nextIntervalDays} days`);
```

---

## 🎯 Design Decisions
- **FSRS-4.5 Defaults**: Standard 19-parameter weights tuned for long-term memory durability.
- **Pure Functions & Testability**: No side effects or direct database calls inside the scheduling class.
