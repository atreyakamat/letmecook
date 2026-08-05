# ARCHITECTURE.md

# letmecook System Architecture

> "Simple systems scale. Modular systems evolve."

---

# Purpose

This document defines the high-level architecture of letmecook.

It explains how every subsystem communicates, where responsibilities belong, and how the platform should evolve over time.

This document is the source of truth for architectural decisions.

---

# Core Principles

The architecture must be:

* Modular
* Event-driven
* Local-first
* AI-agnostic
* Testable
* Extensible
* Observable
* Replaceable

Every subsystem should be independently deployable and replaceable.

---

# High-Level Architecture

```text
                         User
                           │
                           ▼
                    Desktop Application
                 (Tauri + React + Next.js)
                           │
───────────────────────────┼───────────────────────────
                           │
                           ▼
                    Application Core
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
  Vault Service      Review Service     Dashboard Service
        │                  │                  │
        └──────────────────┼──────────────────┘
                           │
                           ▼
                    Event Bus / Queue
                           │
───────────────────────────┼───────────────────────────
                           │
        ┌──────────────┬──────────────┬──────────────┐
        ▼              ▼              ▼              ▼
 Analysis Engine  Graph Engine  Scheduler Engine Analytics
        │              │              │              │
        └──────────────┼──────────────┼──────────────┘
                       │
                       ▼
                Knowledge Database
                       │
         ┌─────────────┴─────────────┐
         ▼                           ▼
    Vector Database             Ollama
```

---

# Monorepo Structure

```text
letmecook/

apps/
    desktop/
    web/
    obsidian-plugin/

packages/
    ai/
    scheduler/
    review-engine/
    graph/
    analytics/
    ui/
    shared/
    database/
    event-bus/
    embeddings/

services/
    api/
    worker/
    ollama/
    vector-db/

docs/

tests/
```

Every package should compile independently.

No circular dependencies.

---

# Core Domain

The platform revolves around one object.

## Knowledge Item

Everything becomes a Knowledge Item.

```text
KnowledgeItem

id
title
content
topic
difficulty
importance
learningType
mastery
confidence
retention
reviewHistory
embeddings
questions
exercises
summary
relatedConcepts
prerequisites
metadata
```

Nothing in the system should operate directly on raw markdown after ingestion.

---

# System Components

## 1. Vault Watcher

Responsibilities

* Watch vault changes
* Parse markdown
* Read frontmatter
* Detect deletions
* Queue indexing jobs

Should never perform AI analysis.

It only detects events.

---

## 2. Event Bus

The heart of the application.

Everything communicates through events.

Example:

```text
NOTE_CREATED

↓

NOTE_PARSED

↓

NOTE_ANALYZED

↓

EMBEDDINGS_GENERATED

↓

GRAPH_UPDATED

↓

REVIEW_CREATED

↓

DASHBOARD_REFRESHED
```

No service should directly call another service unless absolutely necessary.

---

## 3. AI Analysis Engine

Input

Markdown

Output

Structured JSON

Responsibilities

* Topic detection
* Difficulty estimation
* Summary generation
* Keyword extraction
* Learning type classification
* Prerequisite detection
* Question generation
* Exercise generation

The engine must be model-independent.

Support:

* Ollama
* OpenAI
* Anthropic
* Gemini

through adapters.

---

## 4. Embedding Engine

Responsibilities

Generate embeddings.

Detect semantic similarity.

Power semantic search.

Recommend related notes.

Find duplicates.

Cluster concepts.

No business logic belongs here.

---

## 5. Knowledge Graph

Relationships include:

Prerequisite

Related

Depends On

Alternative

Continuation

Contradiction

Example Of

Extension Of

Graph edges must be typed.

---

## 6. Scheduler

Responsibilities

Determine:

When should this knowledge return?

Supported algorithms

* FSRS
* SM-2
* Custom

Scheduling must never depend directly on the AI model.

---

## 7. Review Engine

Review types

* Active Recall
* Flashcards
* Coding Exercise
* Whiteboard
* Voice Recall
* Explain Like I'm Five
* Interview Mode

The review engine is responsible for the learning experience.

---

## 8. Analytics

Track

Knowledge growth

Retention

Mastery

Consistency

Study time

Weak concepts

Strong concepts

Predicted forgetting

Everything should be time-series based.

---

## 9. AI Coach

Consumes analytics.

Produces guidance.

Examples

Review Docker today.

Networking confidence is decreasing.

Redis mastery increased by 18%.

Consider learning Kubernetes.

---

# Data Flow

Example

```text
User saves note

↓

Vault Watcher

↓

Parse Markdown

↓

Publish NOTE_CREATED

↓

Worker receives event

↓

AI Analysis

↓

Store Metadata

↓

Generate Embeddings

↓

Update Knowledge Graph

↓

Schedule Review

↓

Refresh Dashboard
```

No synchronous blocking.

Everything asynchronous.

---

# Package Responsibilities

## ai

Only AI.

No database logic.

No scheduling.

No UI.

---

## scheduler

Only review scheduling.

No prompts.

No embeddings.

---

## graph

Only relationships.

---

## review-engine

Runs study sessions.

---

## analytics

Processes learning data.

Produces insights.

---

## database

Prisma

Repositories

Migrations

Models

Transactions

---

## shared

Types

Schemas

Utilities

Constants

Validation

---

# Database Strategy

SQLite

Single-user desktop.

PostgreSQL

Future multi-user.

Never expose SQL directly to the application.

Everything through repositories.

---

# Event Naming Convention

Past tense.

Examples

NOTE_CREATED

NOTE_UPDATED

NOTE_DELETED

NOTE_ANALYZED

QUESTIONS_GENERATED

REVIEW_COMPLETED

EMBEDDING_CREATED

GRAPH_UPDATED

---

# AI Strategy

Every AI interaction

↓

Prompt

↓

JSON Schema

↓

Validation

↓

Retry

↓

Persist

↓

Version

Never trust AI output blindly.

---

# Extension Points

Future integrations should be plugins.

Examples

PDF importer

YouTube importer

GitHub importer

VS Code

Browser Extension

Google Drive

Notion

Roam

Readwise

All integrations should communicate via events.

---

# Non-Functional Requirements

Startup

< 3 seconds

Incremental indexing

Background workers

Offline support

Low memory usage

Graceful degradation

Cross-platform

Accessibility compliant

---

# Security

Everything local first.

No telemetry without consent.

No hidden cloud calls.

Encrypted secrets.

Secure plugin API.

---

# Engineering Rules

Business logic never belongs in UI.

Infrastructure never leaks into domain models.

Prefer composition over inheritance.

Every package owns its boundaries.

Every public API must be documented.

Every feature must be tested.

---

# Evolution Strategy

The architecture should allow replacing:

The AI model.

The vector database.

The scheduler.

The desktop framework.

The frontend.

Without rewriting the core learning engine.

Loose coupling is a first-class requirement.

---

# Guiding Principle

Architecture exists to make change easy.

If a future feature requires rewriting half the system, the architecture has failed.
