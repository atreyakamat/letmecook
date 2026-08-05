# SDK.md — Plugin SDK Architecture & Extension Specification

> **letmecook Extensibility Framework Contract**

The **letmecook Plugin SDK** allows third-party developers to extend the platform by building custom connectors, review strategies, AI providers, and analytics modules without modifying core code.

---

# Architecture Overview

```text
               ┌──────────────────────────────┐
               │    letmecook Core Engine     │
               └──────────────┬───────────────┘
                              │
                              ▼
┌───────────────────────────────────────────────────────────┐
│                     letmecook SDK                         │
├───────────────┬───────────────┬───────────┬───────────────┤
│ Source        │ Review        │ AI        │ Analytics     │
│ Connector API │ Strategy API  │ Model API │ Extension API │
└───────────────┴───────────────┴───────────┴───────────────┘
```

---

# Core SDK Interfaces (`packages/sdk`)

## 1. Source Connector Interface
```typescript
export interface SourceConnector {
  readonly id: string;
  readonly name: string;
  connect(config: Record<string, unknown>): Promise<boolean>;
  scan(): Promise<SourceDocument[]>;
  startWatching(onChange: (doc: SourceDocument, event: 'create'|'update'|'delete') => Promise<void>): Promise<void>;
  stopWatching(): Promise<void>;
}
```

## 2. Custom Review Strategy Interface
```typescript
export interface ReviewStrategy {
  readonly id: string;
  readonly name: string;
  generateMaterial(item: KnowledgeItem): Promise<ActiveRecallQuestion[]>;
  evaluateResponse(question: ActiveRecallQuestion, userAttempt: string): Promise<EvaluationResult>;
}
```
