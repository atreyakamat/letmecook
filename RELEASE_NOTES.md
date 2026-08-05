# RELEASE_NOTES.md — letmecook Version History

> **Product**: letmecook — Personal AI Memory Operating System  
> **Repository**: `c:\Projects\letmecook`

---

## v1.0.0 — General Availability (August 4, 2026)

### Added
- **Source-Agnostic Multi-Connector Pipeline**: Native connectors for Obsidian Vaults (`@letmecook/connector-obsidian`), PDF Research Papers (`@letmecook/connector-pdf`), and GitHub Repositories (`@letmecook/connector-github`).
- **Socratic AI Study Companion (`/socratic`)**: Active recall dialogue with 5 selectable Tutor Personas (*Senior Systems Engineer*, *Patient Teacher*, *Rigor Exam Coach*, *CS Professor*, *Peer Study Partner*).
- **Knowledge Reasoning Engine (`@letmecook/reasoning-engine`)**: Root-cause weakness analysis, confidence calibration matrices, knowledge transfer speedups, and 4-part explainable recommendations.
- **Forgetting Predictor & Gap Detector**: FSRS retrievability memory decay curves over 7-day, 30-day, and 90-day horizons.
- **Personal Daily Driver UI (`/` & `/brain`)**: Zero-configuration vault auto-discovery, 1-click guided study sessions, and living knowledge map.

### Changed
- Refactored core domain model to canonical pipeline: `SourceDocument` $\rightarrow$ `KnowledgeItem` $\rightarrow$ `LearningCandidate` $\rightarrow$ `ReviewSession`.
- Enhanced NestJS API server with Socratic turns (`/api/review/socratic-turn`), Tutor Chat (`/api/coach/chat`), and Reasoning analysis (`/api/reasoning/analyze`).

### Fixed
- Fixed TypeScript compiler decorator rules (`experimentalDecorators: true`, `emitDecoratorMetadata: true`) across `@letmecook/api`.
- Resolved state transition traps in `KnowledgeStateMachine` enforcing legal lifecycle transitions (`NEW` $\rightarrow$ `MASTERED`).

### Known Issues
- Local LLM execution requires Ollama service running on `localhost:11434` for real-time model completions (fallback heuristic mode active when unverified).

### Next Focus
- **Milestone: Daily Driver Validation** — 30-day dogfooding validation across real study workloads (Backend engineering, Kubernetes, System Design, Python bootcamp).

---

## v0.1.0 — Milestone Architecture Freeze (August 3, 2026)

### Added
- Core workspace packages: `@letmecook/shared`, `@letmecook/knowledge-engine`, `@letmecook/review-engine`, `@letmecook/graph-engine`, `@letmecook/analytics`, `@letmecook/scheduler`, `@letmecook/ai-engine`.
- FSRS-4.5 scheduling engine implementation.
- Architectural Decision Records (`docs/adr/0001` through `0004`).
- CTO contract specifications (`docs/SDK.md`, `docs/AI_REGISTRY.md`, `docs/SCHEMA_VERSIONING.md`, `docs/OBSERVABILITY.md`).
