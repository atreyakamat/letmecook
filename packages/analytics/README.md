# `@letmecook/analytics`

Learning metrics calculator, retention curve generator, weak concept identifier, and AI Coach mentor engine.

---

## 🏛️ Architecture & Role
Aggregates retention data across all knowledge items and powers the proactive AI Learning Mentor (*"Review Docker Container Networking today to prevent memory decay"*).

---

## 📋 Public API

### `AnalyticsCalculator`
- `calculateSummary(items: KnowledgeItem[]): AnalyticsSummary` — Returns total items, avg retention, avg mastery, weak concepts, and retention history.

### `AICoachEngine`
- `generateAdvice(items: KnowledgeItem[]): CoachAdvice[]` — Generates personalized mentor guidance, prerequisite alerts, and mastery celebrations.

---

## 💡 Example Usage

```typescript
import { AnalyticsCalculator, AICoachEngine } from '@letmecook/analytics';

const calc = new AnalyticsCalculator();
const summary = calc.calculateSummary(knowledgeItems);

const coach = new AICoachEngine();
const advice = coach.generateAdvice(knowledgeItems);
```
