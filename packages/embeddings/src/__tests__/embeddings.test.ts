import { cosineSimilarity, generateDeterministicEmbedding } from '../similarity.js';
import { EmbeddingService } from '../embedding-service.js';

describe('Embeddings & Vector Search Engine', () => {
  test('computes cosine similarity between float vectors', () => {
    const vecA = [1, 0, 0];
    const vecB = [1, 0, 0];
    const vecC = [0, 1, 0];

    expect(cosineSimilarity(vecA, vecB)).toBeCloseTo(1.0);
    expect(cosineSimilarity(vecA, vecC)).toBeCloseTo(0.0);
  });

  test('generates normalized deterministic feature embeddings for text', () => {
    const text = 'Docker Container Isolation Networking Bridge Host';
    const vec = generateDeterministicEmbedding(text, 128);

    expect(vec.length).toBe(128);
    const norm = Math.sqrt(vec.reduce((sum, v) => sum + v * v, 0));
    expect(norm).toBeCloseTo(1.0);
  });

  test('detects duplicate notes based on semantic feature similarity', async () => {
    const service = new EmbeddingService();
    await service.generateEmbedding('note-docker-1', 'Docker Container Networking bridge host isolation');

    const result = service.detectDuplicate('Docker Networking', 'Docker Container Networking bridge host isolation');
    expect(result.isDuplicate).toBe(true);
    expect(result.confidence).toBeGreaterThan(0.9);
  });
});
