# DATABASE.md — Database Schema & Repository Contracts

> **letmecook Database Contracts**

This document specifies the Prisma database schema supporting single-user SQLite and multi-user PostgreSQL deployments.

---

# Complete Prisma Schema Contract

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

model SourceDocument {
  id           String   @id @default(uuid())
  sourceType   String   // obsidian, pdf, github, etc.
  sourceUri    String   @unique
  title        String
  rawContent   String
  cleanContent String
  metadataJson String   // JSON metadata (author, tags, hierarchy)
  hash         String   // SHA-256 content hash
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  knowledgeItem KnowledgeItem?
}

model KnowledgeItem {
  id                String   @id @default(uuid())
  documentId        String   @unique
  topic             String
  category          String
  learningType      String
  difficulty        Int
  importance        Int
  learningValue     Int      @default(50) // 0 to 100 Learning Value Classifier
  state             String   @default("NEW") // KnowledgeState enum string
  summaryJson       String
  tagsJson          String
  keywordsJson      String
  prerequisitesJson String
  retentionEstimate Float    @default(1.0)
  masteryScore      Int      @default(0)
  aiModel           String   @default("qwen2.5")
  promptVersion     String   @default("v4")
  aiConfidence      Float    @default(0.9)
  lastReviewedAt    DateTime?
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt

  document  SourceDocument       @relation(fields: [documentId], references: [id], onDelete: Cascade)
  questions ActiveRecallQuestion[]
  card      FSRSCard?
  reviewLogs ReviewLog[]
}

model ActiveRecallQuestion {
  id              String   @id @default(uuid())
  knowledgeItemId String
  type            String
  difficulty      Int
  prompt          String
  hint            String?
  expectedAnswer  String
  starterCode     String?
  rubricJson      String?
  createdAt       DateTime @default(now())

  knowledgeItem KnowledgeItem @relation(fields: [knowledgeItemId], references: [id], onDelete: Cascade)
}

model FSRSCard {
  id              String   @id @default(uuid())
  knowledgeItemId String   @unique
  due             DateTime
  stability       Float    @default(0)
  difficulty      Float    @default(0)
  elapsedDays     Float    @default(0)
  scheduledDays   Int      @default(0)
  reps            Int      @default(0)
  lapses          Int      @default(0)
  state           Int      @default(0)
  lastReview      DateTime?

  knowledgeItem KnowledgeItem @relation(fields: [knowledgeItemId], references: [id], onDelete: Cascade)
}

model ReviewLog {
  id              String   @id @default(uuid())
  knowledgeItemId String
  rating          Int
  state           Int
  elapsedDays     Float
  userAttempt     String?
  aiFeedback      String?
  reviewedAt      DateTime @default(now())

  knowledgeItem KnowledgeItem @relation(fields: [knowledgeItemId], references: [id], onDelete: Cascade)
}

model DuplicateFlag {
  id              String   @id @default(uuid())
  knowledgeItemIdA String
  knowledgeItemIdB String
  similarityScore Float
  recommendation  String   // merge, ignore, separate
  createdAt       DateTime @default(now())
}
```

---

# Repository Layer Contracts

Database interactions are strictly encapsulated in Repository pattern implementations:
- `SourceDocumentRepository`: Ingest, query by hash, find by source URI.
- `KnowledgeItemRepository`: Query by state, topic, learning value, mastery score.
- `ReviewSessionRepository`: FSRS parameter persistence and historical time-series analytics.
