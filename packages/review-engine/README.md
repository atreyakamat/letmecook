# `@letmecook/review-engine`

Active recall session manager, question queue handler, and AI answer evaluator.

---

## 🏛️ Architecture & Role
Manages active recall learning sessions adhering strictly to the review philosophy:
**Question $\rightarrow$ Active Recall Attempt $\rightarrow$ Reveal Answer $\rightarrow$ Compare & AI Evaluate $\rightarrow$ Reflect & Score $\rightarrow$ FSRS Reschedule**.

---

## 📋 Public API

### `ReviewSessionManager`
- `createSession(questions: ActiveRecallQuestion[]): ReviewSessionState` — Spawns review queue session.
- `evaluateAndAdvance(...)`: Evaluates recall attempt and updates FSRS card stability.

### `ResponseEvaluator`
- `evaluateAttempt(req: EvaluateAttemptRequest): Promise<EvaluationResult>` — Evaluates user's attempt against rubric and expected answer (0-100 score + recommended rating).

---

## 💡 Example Usage

```typescript
import { ResponseEvaluator } from '@letmecook/review-engine';

const evaluator = new ResponseEvaluator();
const evalResult = await evaluator.evaluateAttempt({
  questionId: 'q-1',
  questionType: 'short_answer',
  userAttempt: 'Bridge mode creates isolated network namespace using veth pairs.',
  expectedAnswer: 'Bridge mode creates isolated network namespace with NAT.',
  rubric: ['Network isolation'],
});
```
