# ADR 0002: Event-Driven Domain Communication

- **Status**: Accepted
- **Date**: 2026-08-03
- **Author**: Lead Architect & Engineering Team

---

## Context

Direct synchronous coupling between document parsing, vector embedding generation, graph building, and FSRS card creation caused UI lag and pipeline bottlenecks when indexing large vaults (4,200+ notes).

---

## Decision

We adopt an **Event-Driven Architecture** using a typed event catalog. All domain events use past-tense naming to represent immutable facts:

- `DOCUMENT_DISCOVERED`
- `DOCUMENT_IMPORTED`
- `DOCUMENT_PARSED`
- `EMBEDDING_CREATED`
- `AI_ANALYSIS_COMPLETED`
- `KNOWLEDGE_CREATED`
- `KNOWLEDGE_READY`
- `LEARNING_VALUE_ASSIGNED`
- `LEARNING_CANDIDATE_CREATED`
- `REVIEW_CREATED`
- `GRAPH_UPDATED`

Subsystems subscribe to events independently. For example, vector embeddings generation and AI summary extraction execute concurrently without blocking user UI interactions.

---

## Consequences

- **Positive**: High throughput, non-blocking ingestion, resilient background error isolation.
- **Negative**: Requires eventual consistency handling across graph and search indices.
