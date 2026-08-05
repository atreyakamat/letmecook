# ADR 0003: Deterministic FSRS-4.5 Scheduler Integration

- **Status**: Accepted
- **Date**: 2026-08-03
- **Author**: Lead Architect & Engineering Team

---

## Context

Legacy Anki algorithms (SM-2) rely on heuristic multiplier tables and fixed interval steps, leading to over-reviewing mastered content and under-reviewing complex technical material.

---

## Decision

We integrate the **FSRS-4.5 (Free Spaced Repetition Scheduler)** algorithm as the single source of truth for review timing math:

- **Memory Stability ($S$)**: Days required for retrievability $R$ to decline from 100% to 90%.
- **Memory Difficulty ($D$)**: Difficulty score ($1 - 10$) representing intrinsic topic complexity.
- **Rating Ratings**: `1: Again` (lapse), `2: Hard`, `3: Good`, `4: Easy`.
- **Target Retrievability ($R_{target}$)**: Default 90% (0.90).

The deterministic FSRS scheduler controls **WHEN** to review, while Ollama AI controls **HOW** to review (active retrieval question generation and response grading).

---

## Consequences

- **Positive**: Scientifically proven 30%+ reduction in total reviews required compared to SM-2, with higher long-term retention.
- **Negative**: Requires persisting card stability and difficulty state across review logs.
