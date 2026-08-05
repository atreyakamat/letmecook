# ADR 0001: Generic Connector → SourceDocument → KnowledgeItem Pipeline

- **Status**: Accepted
- **Date**: 2026-08-03
- **Author**: Lead Architect & Engineering Team

---

## Context

Early prototypes of **letmecook** were tightly coupled to Obsidian vault file paths, markdown parsing, and local directory layouts. This prevented ingestion from external knowledge sources (PDF research papers, GitHub repositories, YouTube transcripts, Notion databases, Readwise highlights).

---

## Decision

We decouple raw content ingestion from learning and scheduling logic by introducing a 5-tier domain model pipeline:

```text
Source Connector ──► SourceDocument ──► KnowledgeItem ──► LearningCandidate ──► ReviewSession
```

1. **`SourceConnector`**: Source-specific adapter (Obsidian, PDF, GitHub) that produces normalized `SourceDocument` instances.
2. **`SourceDocument`**: Source-agnostic document container storing raw text, clean content, SHA-256 hash, and metadata.
3. **`KnowledgeItem`**: Central domain entity enriched with AI summary, vector embeddings, and graph relationships.
4. **`LearningCandidate`**: Knowledge items with Learning Value Score $\ge 50$ eligible for active recall scheduling.
5. **`ReviewSession`**: Log of user retrieval practice and FSRS stability/difficulty interval updates.

---

## Alternatives Considered

- **Obsidian-Only Core**: Build an Obsidian plugin first and add adapters later. *Rejected due to hard architectural coupling*.
- **Direct Markdown Ingestion**: Parse markdown directly inside the FSRS scheduler. *Rejected due to violation of separation of concerns*.

---

## Consequences

- **Positive**: Complete source-agnostic flexibility. Supporting new connectors (PDF, GitHub, YouTube) requires zero changes to the core scheduler or graph engine.
- **Negative**: Requires mapping connector-specific metadata to standard `SourceDocument` metadata.
