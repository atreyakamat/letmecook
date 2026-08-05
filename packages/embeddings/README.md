# `@letmecook/embeddings`

Cosine similarity vector calculations, Nomic/BGE embeddings generation, and duplicate note detection.

---

## 🏛️ Architecture & Role
Calculates high-dimensional vector representations for notes and provides fast in-memory similarity matching and duplicate detection.

---

## 📋 Public API

### Utility Functions
- `cosineSimilarity(vecA: number[], vecB: number[]): number` — Cosine similarity score between float vectors (0.0 to 1.0).
- `generateDeterministicEmbedding(text: string, dimensions?: number): number[]` — L2-normalized feature embedding for local offline mode.

### `EmbeddingService`
- `generateEmbedding(itemId: string, text: string): Promise<VectorEmbedding>` — Obtains vector embedding.
- `findSimilarItems(targetItemId: string, topK?: number): SimilarityMatch[]` — Finds top K similar knowledge items.
- `detectDuplicate(title: string, content: string, threshold?: number): DuplicateDetectionResult` — Identifies duplicate notes.

---

## 💡 Example Usage

```typescript
import { EmbeddingService, cosineSimilarity } from '@letmecook/embeddings';

const service = new EmbeddingService();
await service.generateEmbedding('note-1', 'Docker container isolation');
const duplicates = service.detectDuplicate('Docker Isolation', 'Docker container isolation');
```
