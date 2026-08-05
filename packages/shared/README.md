# `@letmecook/shared`

The foundational contracts, domain model interfaces, FSRS type definitions, and Zod output schemas for **letmecook**.

---

## 🏛️ Architecture & Role
`@letmecook/shared` contains pure domain definitions and validation schemas with zero runtime platform dependencies (no DOM, no DB, no UI). It serves as the single source of truth across `apps/` and `packages/`.

```text
               ┌───────────────────────┐
               │  @letmecook/shared    │
               │ (Contracts & Schemas) │
               └───────────┬───────────┘
                           │
    ┌──────────────────────┼──────────────────────┐
    ▼                      ▼                      ▼
@letmecook/scheduler   @letmecook/ai-engine   services/api
```

---

## 📋 Public API & Domain Types

### Knowledge Objects & Question Schemas
- `KnowledgeItem`: Central domain entity representing an Obsidian note converted to active knowledge.
- `ActiveRecallQuestion`: Question model supporting `flashcard`, `short_answer`, `code_exercise`, `architecture_challenge`, `diagram_recall`, and `teaching_explanation`.
- `PracticalExercise`: Hands-on exercise interface.

### FSRS Spaced Repetition Types
- `FSRSCard`: State of an FSRS card (due, stability, difficulty, elapsedDays, scheduledDays, reps, lapses, state).
- `State`: Enum (`New = 0`, `Learning = 1`, `Review = 2`, `Relearning = 3`).
- `Rating`: Enum (`Again = 1`, `Hard = 2`, `Good = 3`, `Easy = 4`).

---

## 💡 Example Usage

```typescript
import { KnowledgeItem, Rating, State } from '@letmecook/shared';

const sampleRating: Rating = Rating.Good;
```
