# DOMAIN.md — Domain Models & State Machine Contract

> **letmecook Core Domain Architecture**

This document specifies the authoritative domain models, entity contracts, and state machine transitions for the **letmecook** Memory Operating System.

---

# Core Domain Models

## 1. SourceDocument

The standardized representation of raw content ingested from any source connector (Obsidian, PDF, GitHub, YouTube, Readwise, Notion).

```typescript
export interface SourceDocument {
  id: string;
  sourceType: 'obsidian' | 'pdf' | 'github' | 'youtube' | 'readwise' | 'notion';
  sourceUri: string; // e.g. vault relative path, URL, repo path
  title: string;
  rawContent: string;
  cleanContent: string;
  metadata: {
    author?: string;
    creationDate?: Date;
    modifiedDate?: Date;
    tags?: string[];
    aliases?: string[];
    folderHierarchy?: string[];
    [key: string]: any;
  };
  hash: string; // Content hash for change detection
  createdAt: Date;
  updatedAt: Date;
}
```

---

## 2. KnowledgeItem

The central domain model derived from a `SourceDocument`. Represents an evolving learning object enriched with AI classification, structured summary, and semantic links.

```typescript
export type KnowledgeState =
  | 'NEW'
  | 'PARSED'
  | 'EMBEDDED'
  | 'ANALYZED'
  | 'READY'
  | 'IN_REVIEW'
  | 'MASTERED'
  | 'ARCHIVED';

export interface KnowledgeItem {
  id: string;
  documentId: string;
  title: string;
  topic: string;
  category: string;
  learningType: string;
  difficulty: number;  // 1 to 5
  importance: number;  // 1 to 5
  learningValue: number; // 0 to 100
  state: KnowledgeState;
  summary: {
    sec30: string;
    min2: string;
    min5: string;
    deepExplanation: string;
  };
  tags: string[];
  keywords: string[];
  prerequisites: string[];
  relatedConceptIds: string[];
  retentionEstimate: number; // 0.0 - 1.0
  masteryScore: number;     // 0 - 100
  aiMetadata: {
    model: string;
    promptVersion: string;
    generatedAt: Date;
    confidence: number;
  };
  createdAt: Date;
  updatedAt: Date;
}
```

---

## 3. LearningCandidate

Represents a `KnowledgeItem` that has passed the **Knowledge Value Threshold** (e.g. Learning Value $\ge 50$) and is eligible for active recall scheduling in FSRS.

```typescript
export interface LearningCandidate {
  id: string;
  knowledgeItemId: string;
  learningValueScore: number;
  priorityScore: number;
  questions: ActiveRecallQuestion[];
  exercises: PracticalExercise[];
  isEligibleForFSRS: boolean;
  scheduledAt?: Date;
}
```

---

## 4. ReviewSession & ReviewLog

Captures user active retrieval practice, timing, confidence, and FSRS interval updates.

```typescript
export interface ReviewSession {
  id: string;
  knowledgeItemId: string;
  questionId: string;
  userAttempt: string;
  aiScore: number;          // 0 - 100
  aiFeedback: string;
  fsrsRating: 1 | 2 | 3 | 4; // Again, Hard, Good, Easy
  previousStability: number;
  newStability: number;
  previousDifficulty: number;
  newDifficulty: number;
  nextIntervalDays: number;
  responseTimeMs: number;
  reviewedAt: Date;
}
```

---

# Knowledge State Machine

Every note/document transitions through explicit states:

```text
       ┌──────────┐
       │   NEW    │
       └────┬─────┘
            │ Document Ingested
            ▼
       ┌──────────┐
       │  PARSED  │
       └────┬─────┘
            │ Structure & Links Extracted
            ▼
       ┌──────────┐
       │ EMBEDDED │
       └────┬─────┘
            │ Embeddings & Vector Search Index
            ▼
       ┌──────────┐
       │ ANALYZED │
       └────┬─────┘
            │ Ollama AI & Learning Value (0-100) Computed
            ▼
       ┌──────────┐
       │  READY   │
       └────┬─────┘
            │ Value >= 50: Enters Active Recall Queue
            ▼
       ┌──────────┐
       │IN_REVIEW │ ◄──────┐
       └────┬─────┘        │
            │              │ FSRS Periodic Recall
            ├──────────────┘
            │ Mastery >= 85
            ▼
       ┌──────────┐
       │ MASTERED │
       └────┬─────┘
            │ Value < 50 or Archived by user
            ▼
       ┌──────────┐
       │ ARCHIVED │
       └──────────┘
```
