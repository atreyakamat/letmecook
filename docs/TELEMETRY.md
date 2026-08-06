# TELEMETRY.md — Learning Telemetry & Research Instrumentation Spec

> **Philosophy**: *Local-First. Privacy-First. Measurable Learning.*

---

## 🔒 Privacy Model

1. **100% Local Storage**: Telemetry events, timelines, and experiment data are saved locally in SQLite/JSON files.
2. **Zero Auto-Upload**: No background server telemetry or analytics pings.
3. **Anonymized Research Exports**: CSV and JSON exports filter out raw note content, title text, and personal identification.

---

## 📊 Telemetry Event Schema

```json
{
  "id": "tel-a1b2c3d4",
  "sessionId": "sess-9876",
  "eventType": "SESSION_STARTED | QUESTION_GENERATED | ANSWER_SUBMITTED | HINT_REQUESTED | MISCONCEPTION_DETECTED | MASTERY_UPDATED | REFLECTION_GENERATED | SESSION_COMPLETED",
  "timestamp": "2026-08-06T10:30:00.000Z",
  "reviewMode": "socratic_dialogue",
  "tutorPersonality": "senior_engineer",
  "questionDifficulty": 3,
  "timeToFirstResponseMs": 3200,
  "totalResponseTimeMs": 14500,
  "hintsUsedCount": 1,
  "recallAccuracyScore": 88,
  "masteryDelta": 12,
  "aiProvider": "nvidia",
  "aiModel": "meta/llama-3.3-70b-instruct"
}
```

---

## 🧪 Built-In Experiment Framework

Supports configuring and measuring learning hypotheses:
- **Socratic Dialogue vs. Standard Flashcards**
- **Coding Challenge vs. Feynman Explain Mode**
- **AI Recommendation vs. Manual Note Selection**
- **Tutor Personality Effectiveness**

---

## 📥 Anonymized Export Formats

- **JSON Export**: `GET /api/analytics/export?format=json`
- **CSV Export**: `GET /api/analytics/export?format=csv`
