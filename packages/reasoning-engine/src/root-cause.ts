export interface RootCauseDiagnosis {
  targetConcept: string;
  targetMasteryScore: number;
  rootCauseNode: string;
  rootCauseMasteryScore: number;
  prerequisiteChainPath: string[];
  explanation: string;
  confidenceScore: number; // 0.0 - 1.0
}

export interface ConceptNodeState {
  title: string;
  masteryScore: number;
  prerequisites: string[];
}

export class RootCauseAnalyzer {
  /**
   * Analyzes a weak target concept and traces back to the root failing prerequisite
   */
  public static diagnoseWeakness(
    targetTitle: string,
    allNodes: ConceptNodeState[]
  ): RootCauseDiagnosis | null {
    const nodeMap = new Map<string, ConceptNodeState>();
    allNodes.forEach(n => nodeMap.set(n.title.toLowerCase(), n));

    const targetNode = nodeMap.get(targetTitle.toLowerCase());
    if (!targetNode || targetNode.masteryScore >= 70) return null;

    const visited = new Set<string>();
    const path: string[] = [targetNode.title];
    let current = targetNode;
    let rootCauseCandidate = current;

    while (current.prerequisites && current.prerequisites.length > 0) {
      visited.add(current.title.toLowerCase());
      let foundWeakerPrereq = false;

      for (const prereqTitle of current.prerequisites) {
        const prereqNode = nodeMap.get(prereqTitle.toLowerCase());
        if (prereqNode && !visited.has(prereqNode.title.toLowerCase())) {
          if (prereqNode.masteryScore < current.masteryScore || prereqNode.masteryScore < 60) {
            current = prereqNode;
            rootCauseCandidate = prereqNode;
            path.push(prereqNode.title);
            foundWeakerPrereq = true;
            break;
          }
        }
      }

      if (!foundWeakerPrereq) break;
    }

    return {
      targetConcept: targetNode.title,
      targetMasteryScore: targetNode.masteryScore,
      rootCauseNode: rootCauseCandidate.title,
      rootCauseMasteryScore: rootCauseCandidate.masteryScore,
      prerequisiteChainPath: path,
      explanation: `Weakness in "${targetNode.title}" (Mastery: ${targetNode.masteryScore}%) is directly caused by unmastered prerequisite "${rootCauseCandidate.title}" (Mastery: ${rootCauseCandidate.masteryScore}%).`,
      confidenceScore: 0.92,
    };
  }
}
