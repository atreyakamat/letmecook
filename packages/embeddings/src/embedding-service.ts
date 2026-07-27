import { DuplicateDetectionResult, SimilarityMatch, VectorEmbedding } from '@letmecook/shared';
import { OllamaClient } from '@letmecook/ai-engine';
import { cosineSimilarity, generateDeterministicEmbedding } from './similarity.js';

export class EmbeddingService {
  private ollama: OllamaClient;
  private vectorStore: Map<string, VectorEmbedding> = new Map();

  constructor(ollamaClient?: OllamaClient) {
    this.ollama = ollamaClient || new OllamaClient();
  }

  public async generateEmbedding(itemId: string, text: string): Promise<VectorEmbedding> {
    let vector: number[] = [];

    try {
      vector = await this.ollama.generateEmbeddings(text);
    } catch (err) {
      // Fall back to local L2-normalized feature embedding
      vector = generateDeterministicEmbedding(text);
    }

    const embedding: VectorEmbedding = {
      id: `emb-${itemId}`,
      itemId,
      vector,
      dimensions: vector.length,
      model: 'nomic-embed-text',
      updatedAt: new Date().toISOString(),
    };

    this.vectorStore.set(itemId, embedding);
    return embedding;
  }

  public findSimilarItems(
    targetItemId: string,
    topK = 5,
    minSimilarity = 0.5
  ): SimilarityMatch[] {
    const targetEmbedding = this.vectorStore.get(targetItemId);
    if (!targetEmbedding) return [];

    const matches: SimilarityMatch[] = [];

    for (const [itemId, embedding] of this.vectorStore.entries()) {
      if (itemId === targetItemId) continue;

      const sim = cosineSimilarity(targetEmbedding.vector, embedding.vector);
      if (sim >= minSimilarity) {
        matches.push({
          itemId,
          title: `Item ${itemId}`,
          similarity: Number(sim.toFixed(4)),
        });
      }
    }

    return matches.sort((a, b) => b.similarity - a.similarity).slice(0, topK);
  }

  public detectDuplicate(
    title: string,
    content: string,
    threshold = 0.92
  ): DuplicateDetectionResult {
    const testVector = generateDeterministicEmbedding(`${title} ${content}`);

    for (const [itemId, embedding] of this.vectorStore.entries()) {
      const sim = cosineSimilarity(testVector, embedding.vector);
      if (sim >= threshold) {
        return {
          isDuplicate: true,
          confidence: Number(sim.toFixed(4)),
          matchedItemId: itemId,
        };
      }
    }

    return { isDuplicate: false, confidence: 0 };
  }
}
