export interface KnowledgeGap {
  missingConcept: string;
  prerequisiteFor: string[];
  importanceScore: number; // 1 to 5
  recommendedAction: string;
}

export class GapDetector {
  /**
   * Scans Knowledge Items for missing prerequisites across the graph
   */
  public static detectGaps(knowledgeItems: Array<{ id: string; title: string; prerequisites: string[] }>): KnowledgeGap[] {
    const knownTitles = new Set(knowledgeItems.map(item => item.title.toLowerCase()));
    const gapMap = new Map<string, string[]>();

    for (const item of knowledgeItems) {
      for (const prereq of item.prerequisites || []) {
        if (!knownTitles.has(prereq.toLowerCase())) {
          const existing = gapMap.get(prereq) || [];
          existing.push(item.title);
          gapMap.set(prereq, existing);
        }
      }
    }

    const gaps: KnowledgeGap[] = [];
    gapMap.forEach((prereqFor, missingConcept) => {
      gaps.push({
        missingConcept,
        prerequisiteFor: prereqFor,
        importanceScore: Math.min(5, 2 + prereqFor.length),
        recommendedAction: `Add a note on "${missingConcept}" to complete prerequisite chain for ${prereqFor.join(', ')}.`,
      });
    });

    return gaps;
  }
}
