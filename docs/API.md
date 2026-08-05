# API.md — REST & WebSocket API Specification

> **letmecook Application API Surface**

This document specifies the public API endpoints exposed by `services/api`.

---

# API Surface Matrix

## Vault & Connectors API
- `POST /api/vault/select`: Select vault directory & configure ignore rules.
- `GET /api/vault/config`: Get current active vault settings.
- `POST /api/vault/scan`: Trigger recursive vault scan & document creation.
- `GET /api/vault/progress`: Real-time ingestion progress, rates, queue depth, error logs.
- `POST /api/vault/retry-failed`: Re-queue failed notes.

## Connectors Management API
- `GET /api/connectors`: List all available and active connectors (`obsidian`, `pdf`, `github`).
- `POST /api/connectors/:id/enable`: Enable/disable specific source connector.

## Knowledge Items & Duplicate Detection API
- `GET /api/notes`: Query knowledge items with filters (`topic`, `learningValue`, `state`).
- `GET /api/notes/:id`: Fetch single knowledge item with AI metadata and recall questions.
- `GET /api/notes/duplicates`: Fetch detected near-duplicate note matches with merge recommendations.

## Active Recall Review API
- `GET /api/review/queue`: Fetch due active recall items scheduled by FSRS algorithm.
- `POST /api/review/evaluate`: Evaluate user free-text attempt using Ollama AI grading.
- `POST /api/review/rate`: Submit FSRS rating (`1: Again`, `2: Hard`, `3: Good`, `4: Easy`) and update interval.

## Knowledge Graph & Brain Health API
- `GET /api/graph`: Fetch node graph (prerequisites, wikilinks, semantic clusters).
- `GET /api/analytics/summary`: Fetch overall brain health, retrievability score, mastery index, AI mentor guidance.
