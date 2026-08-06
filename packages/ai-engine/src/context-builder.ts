import { KnowledgeItem } from '@letmecook/shared';

export interface StructuredContextPackage {
  currentItem: KnowledgeItem;
  prerequisites: string[];
  graphNeighbors: string[];
  previousMisconceptions: string[];
  masteryScore: number;
  recentNotesInTopic: string[];
  contextRelevanceScore: number;
  retrievedDocumentIds: string[];
  estimatedTokenCount: number;
}

export class ContextWindowBuilder {
  /**
   * Assembles and ranks a structured context package within token budgets
   */
  public static buildContextPackage(
    currentItem: KnowledgeItem,
    allVaultItems: KnowledgeItem[],
    misconceptions: string[] = []
  ): StructuredContextPackage {
    const prerequisites = currentItem.prerequisites || [];
    const graphNeighbors = currentItem.relatedNoteIds || [];

    // Find related notes in same topic
    const recentNotesInTopic = allVaultItems
      .filter(i => i.topic === currentItem.topic && i.id !== currentItem.id)
      .map(i => i.title)
      .slice(0, 3);

    const retrievedDocumentIds = [
      currentItem.id,
      ...allVaultItems.filter(i => prerequisites.includes(i.title) || graphNeighbors.includes(i.id)).map(i => i.id),
    ];

    const contextText = [
      currentItem.title,
      currentItem.summary?.deepExplanation || '',
      prerequisites.join(' '),
      recentNotesInTopic.join(' '),
      misconceptions.join(' '),
    ].join(' ');

    const estimatedTokenCount = Math.ceil(contextText.length / 4);
    const contextRelevanceScore = Math.min(1.0, 0.6 + retrievedDocumentIds.length * 0.1);

    return {
      currentItem,
      prerequisites,
      graphNeighbors,
      previousMisconceptions: misconceptions,
      masteryScore: currentItem.masteryScore ?? 60,
      recentNotesInTopic,
      contextRelevanceScore,
      retrievedDocumentIds,
      estimatedTokenCount,
    };
  }
}
