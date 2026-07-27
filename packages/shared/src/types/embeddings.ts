export interface VectorEmbedding {
  id: string;
  itemId: string;
  vector: number[];
  dimensions: number;
  model: string;
  updatedAt: string;
}

export interface SimilarityMatch {
  itemId: string;
  title: string;
  similarity: number; // 0.0 - 1.0
  reason?: string;
}

export interface DuplicateDetectionResult {
  isDuplicate: boolean;
  confidence: number; // 0.0 - 1.0
  matchedItemId?: string;
  matchedTitle?: string;
}
