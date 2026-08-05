# EVENTS.md — Explicit Event Catalog Contract

> **letmecook Event-Driven Architecture Contracts**

All subsystems in **letmecook** communicate asynchronously via typed events. Past tense event names enforce immutability and decoupled domain processing.

---

# Event Catalog

```text
NOTE_DISCOVERED
      │
      ▼
NOTE_PARSED
      │
      ▼
DOCUMENT_CREATED
      │
      ▼
AI_ANALYSIS_STARTED ──► AI_ANALYSIS_COMPLETED
      │                        │
      ▼                        ▼
EMBEDDINGS_CREATED ───► GRAPH_UPDATED
                               │
                               ▼
                        KNOWLEDGE_READY ──► REVIEW_CREATED
```

---

## Event Definitions

### 1. `NOTE_DISCOVERED`
Emitted when a vault watcher or connector discovers a file in a source repository.
```json
{
  "eventId": "evt-101",
  "eventType": "NOTE_DISCOVERED",
  "sourceType": "obsidian",
  "sourceUri": "notes/distributed-systems/raft.md",
  "timestamp": "2026-08-03T10:30:00.000Z"
}
```

### 2. `NOTE_PARSED`
Emitted after structural markdown parsing (YAML frontmatter, wikilinks, tasks, tags).
```json
{
  "eventId": "evt-102",
  "eventType": "NOTE_PARSED",
  "sourceUri": "notes/distributed-systems/raft.md",
  "title": "Raft Consensus Protocol",
  "wikilinksCount": 3,
  "tags": ["consensus", "distributed-systems"],
  "timestamp": "2026-08-03T10:30:01.000Z"
}
```

### 3. `DOCUMENT_CREATED`
Emitted when a normalized `SourceDocument` is persisted in the repository.
```json
{
  "eventId": "evt-103",
  "eventType": "DOCUMENT_CREATED",
  "documentId": "doc-9921",
  "sourceType": "obsidian",
  "contentHash": "sha256-a1b2c3...",
  "timestamp": "2026-08-03T10:30:02.000Z"
}
```

### 4. `AI_ANALYSIS_STARTED` & `AI_ANALYSIS_COMPLETED`
Emitted when background Ollama worker begins and finishes metadata/question extraction.
```json
{
  "eventId": "evt-105",
  "eventType": "AI_ANALYSIS_COMPLETED",
  "documentId": "doc-9921",
  "knowledgeItemId": "item-3321",
  "learningValueScore": 88,
  "model": "qwen2.5",
  "promptVersion": "v4",
  "confidence": 0.94,
  "timestamp": "2026-08-03T10:30:05.000Z"
}
```

### 5. `EMBEDDINGS_CREATED`
Emitted when vector embeddings are calculated and stored in vector database.
```json
{
  "eventId": "evt-106",
  "eventType": "EMBEDDINGS_CREATED",
  "documentId": "doc-9921",
  "model": "nomic-embed-text",
  "dimension": 768,
  "timestamp": "2026-08-03T10:30:06.000Z"
}
```

### 6. `GRAPH_UPDATED`
Emitted when Knowledge Graph nodes and edges (prerequisites, wikilinks, semantic links) update.
```json
{
  "eventId": "evt-107",
  "eventType": "GRAPH_UPDATED",
  "knowledgeItemId": "item-3321",
  "addedEdgesCount": 4,
  "timestamp": "2026-08-03T10:30:07.000Z"
}
```

### 7. `KNOWLEDGE_READY`
Emitted when a KnowledgeItem reaches `READY` state.
```json
{
  "eventId": "evt-108",
  "eventType": "KNOWLEDGE_READY",
  "knowledgeItemId": "item-3321",
  "learningValue": 88,
  "timestamp": "2026-08-03T10:30:08.000Z"
}
```

### 8. `REVIEW_CREATED`
Emitted when a high-value KnowledgeItem ($\ge 50$) generates active recall cards and schedules FSRS intervals.
```json
{
  "eventId": "evt-109",
  "eventType": "REVIEW_CREATED",
  "knowledgeItemId": "item-3321",
  "initialDue": "2026-08-06T10:30:00.000Z",
  "initialStability": 3.173,
  "timestamp": "2026-08-03T10:30:09.000Z"
}
```
