# SCHEMA_VERSIONING.md — Knowledge Schema Versioning & Migration Standards

> **Schema Lifecycle & Version Control Specification**

To guarantee backwards compatibility as AI models, vector dimensions, and data structures evolve, every `KnowledgeItem` persists explicit version metadata.

---

# Entity Metadata Schema

```typescript
export interface EntityVersionMetadata {
  schemaVersion: string;     // Current "1.0.0"
  knowledgeVersion: number;  // Increment on re-analysis (e.g. 1, 2)
  embeddingVersion: string;  // e.g. "nomic-embed-text-v1.5:768"
  promptVersion: string;     // e.g. "v4.1"
}
```

---

# Selective Regeneration Policies

1. **Embedding Upgrade Policy**: If the embedding model changes (e.g. 768d $\rightarrow$ 1536d), re-calculate vector embeddings ONLY. Do not re-run full LLM summaries.
2. **Prompt Upgrade Policy**: If a new prompt version (`v5`) is released, re-analyze items selectively based on user trigger or low initial confidence scores.
3. **Database Migration Standard**: All Prisma schema migrations MUST preserve existing `SourceDocument` content hashes and `ReviewLog` historical time-series data.
