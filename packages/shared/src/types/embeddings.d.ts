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
    similarity: number;
    reason?: string;
}
export interface DuplicateDetectionResult {
    isDuplicate: boolean;
    confidence: number;
    matchedItemId?: string;
    matchedTitle?: string;
}
//# sourceMappingURL=embeddings.d.ts.map