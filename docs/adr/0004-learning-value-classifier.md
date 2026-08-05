# ADR 0004: AI & Heuristic Learning Value Classifier

- **Status**: Accepted
- **Date**: 2026-08-03
- **Author**: Lead Architect & Engineering Team

---

## Context

In traditional flashcard and note-taking systems, users are forced to manually create cards or every note is indiscriminately scheduled for spaced repetition. This leads to review fatigue because temporary scratchpads, grocery lists, and meeting logs enter the review queue.

---

## Decision

We introduce an automated **Learning Value Classifier** ($0 - 100$) that evaluates every document before review candidate generation:

$$\text{KnowledgeValue} = 0.30 \times \text{Permanence} + 0.25 \times \text{Utility} + 0.20 \times \text{Complexity} + 0.15 \times \text{CareerRelevance} + 0.10 \times \text{ReuseFrequency}$$

- **Threshold Filtering**: Only documents with $\text{KnowledgeValue} \ge 50$ (configurable) become `LearningCandidates` and enter the FSRS scheduler.
- **Low-Value Content**: Content with score $< 50$ remains indexed for semantic search and graph navigation but never generates active recall notifications.

---

## Consequences

- **Positive**: Eliminates review noise and prevents learner burnout.
- **Negative**: Requires tuning AI prompts to ensure foundational concepts are not accidentally misclassified.
