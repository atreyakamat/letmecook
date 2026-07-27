# letmecook — Architecture Documentation

## Overview
**letmecook** is an AI-powered Memory Operating System designed to convert passive Obsidian notes into durable long-term knowledge through:
- Local LLM Note Analysis (Ollama with Qwen2.5 / DeepSeek / Mistral)
- Spaced Repetition Scheduling (FSRS v4.5 algorithm with SM-2 support)
- Active Recall Material Extraction (Short answer, code exercises, architecture challenges, teaching mode)
- Knowledge Graph Construction (Semantic & prerequisite dependency DAGs)
- Local-first Privacy and Vector Embedding Similarity Search

---

## Monorepo Layout (`pnpm` Workspaces)

```text
letmecook/
├── apps/
│   ├── web/               # Next.js 14 Dashboard, Active Recall Review, Knowledge Graph UI
│   ├── obsidian-plugin/   # Obsidian Vault Watcher Plugin (syncs file events to backend)
│   └── desktop/           # Tauri Desktop Application Wrapper
├── packages/
│   ├── shared/            # Common domain types, Zod schemas, FSRS parameters
│   ├── scheduler/         # FSRS v4.5 & SM-2 Spaced Repetition Engines
│   ├── ai-engine/         # Ollama LLM integration, structured JSON parser, prompt versions
│   ├── knowledge-engine/  # Note processor, mastery calculator, retention estimator
│   ├── graph-engine/      # Wikilink & prerequisite knowledge graph builder
│   ├── review-engine/     # Active recall session manager & AI response evaluator
│   ├── analytics/         # Retention metrics, mastery velocity, weak area identifier, AI Coach
│   ├── embeddings/        # Cosine similarity, vector embeddings, duplicate note detector
│   └── ui/                # Shared React UI primitives (Buttons, Cards, Progress Rings, Badges)
├── services/
│   ├── api/               # NestJS REST & Event Server (Prisma SQLite / Postgres)
│   └── worker/            # Background job worker (Chokidar vault watcher, embedding queue)
└── docs/                  # Architecture, FSRS, AI Engine, and User Guides
```

---

## Event-Driven Memory Pipeline

1. **Vault File Event**: obsidian-plugin or chokidar detects note create/modify/rename.
2. **AI Analysis**: Note passed to `@letmecook/ai-engine` via Ollama to extract topic, difficulty, summary, and active recall questions.
3. **Domain Representation**: Converted to a `KnowledgeItem` object in `@letmecook/knowledge-engine`.
4. **Vector Embedding**: Text features embedded via `@letmecook/embeddings` (Nomic Embed / BGE) for semantic search & duplicate detection.
5. **Graph Edge Linking**: Wikilinks `[[...]]` and prerequisite metadata processed by `@letmecook/graph-engine`.
6. **Spaced Repetition Queue**: Cards initialized using `@letmecook/scheduler` (FSRS-4.5).
7. **Active Retrieval**: User reviews notes via `@letmecook/review-engine` with AI evaluation and interval updates.
