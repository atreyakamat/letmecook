# PIPELINE.md — Data Pipeline & Knowledge Value Specification

> **End-to-End Processing Pipeline & Filter Contracts**

This document specifies the exact processing stages from raw document discovery to active recall scheduling.

---

# Pipeline Data Flow

```text
Connector.scan() / Watcher Event
               │
               ▼
      [1. Source Document] (Standardized SourceDocument)
               │
               ▼
      [2. Structural Parsing] (Frontmatter, Wikilinks, Tags, Tasks)
               │
               ▼
      [3. Vector Embedding] (Nomic Embed / BGE -> Qdrant / Local Vector Memory)
               │
               ▼
      [4. AI Analysis & Learning Value Classification] (Ollama AI)
               │
      ┌────────┴────────┐
      ▼                 ▼
Learning Value < 50   Learning Value >= 50
 (Search Only)         [5. Learning Candidate]
                             │
                             ▼
                      [6. FSRS Review Queue]
                             │
                             ▼
                      [7. Active Recall Session]
```

---

# Stage Breakdown

## Stage 1: Source Document Creation
Standardizes raw input into `SourceDocument` with a cryptographic SHA-256 hash. If the hash matches an existing document, indexing is skipped (idempotency).

## Stage 2: Structural Parsing
Extracts explicit relationships (`[[wikilinks]]`, tags, headings, tasks) without invoking LLM models. Emits `NOTE_PARSED` event.

## Stage 3: Vector Embedding
Generates 768-dimensional dense vector embeddings for semantic search, duplicate detection, and graph clustering. Emits `EMBEDDINGS_CREATED`.

## Stage 4: AI Analysis & Knowledge Value Classifier
Invocations of Ollama AI calculate a **Knowledge Value Score** ($0 - 100$) based on five criteria:

$$
\text{KnowledgeValue} = 0.30 \times \text{Permanence} + 0.25 \times \text{Utility} + 0.20 \times \text{Complexity} + 0.15 \times \text{CareerRelevance} + 0.10 \times \text{ReuseFrequency}
$$

Examples:
- **Meeting Scratchpad / Shopping List**: Learning Value = $15 \rightarrow$ Archived / Search Only.
- **Docker Container Networking Note**: Learning Value = $88 \rightarrow$ High Value Candidate.

## Stage 5: Learning Candidate Selection
Only documents with $\text{KnowledgeValue} \ge 50$ (configurable threshold) transition to `READY` state and generate active recall questions.

## Stage 6: FSRS Review Queue
Initializes FSRS-4.5 parameters ($S_0, D_0$) and schedules initial retrieval practice.

## Stage 7: Active Recall Session
Interactive recall mode: hides note content, receives user retrieval response, evaluates accuracy, updates stability $S$, difficulty $D$, and schedules next interval.
