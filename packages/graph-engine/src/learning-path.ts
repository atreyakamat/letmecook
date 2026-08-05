export interface LearningGoal {
  id: string;
  name: string; // e.g. "Become Backend Engineer", "Master Distributed Systems"
  targetTopics: string[];
  requiredConcepts: string[];
}

export interface LearningPathStep {
  stepIndex: number;
  title: string;
  topic: string;
  status: 'mastered' | 'ready_to_learn' | 'locked_missing_prereqs';
  missingPrerequisites: string[];
  estimatedMinutes: number;
}

export interface GeneratedLearningPath {
  goalId: string;
  goalName: string;
  completionPercentage: number; // 0 - 100
  masteredCount: number;
  remainingCount: number;
  steps: LearningPathStep[];
}

export class LearningPathEngine {
  /**
   * Generates a dynamic learning path mapped against indexed knowledge items
   */
  public static generatePath(
    goal: LearningGoal,
    indexedItems: Array<{ id: string; title: string; topic: string; masteryScore: number; prerequisites: string[] }>
  ): GeneratedLearningPath {
    const knownMap = new Map<string, { masteryScore: number; prerequisites: string[] }>();
    indexedItems.forEach(i => {
      knownMap.set(i.title.toLowerCase(), {
        masteryScore: i.masteryScore,
        prerequisites: i.prerequisites || [],
      });
    });

    const steps: LearningPathStep[] = [];
    let masteredCount = 0;

    goal.requiredConcepts.forEach((conceptTitle, idx) => {
      const lower = conceptTitle.toLowerCase();
      const existing = knownMap.get(lower);

      if (existing && existing.masteryScore >= 80) {
        masteredCount++;
        steps.push({
          stepIndex: idx + 1,
          title: conceptTitle,
          topic: goal.targetTopics[0] || 'General',
          status: 'mastered',
          missingPrerequisites: [],
          estimatedMinutes: 0,
        });
      } else {
        const missingPrereqs: string[] = [];
        if (existing) {
          existing.prerequisites.forEach(p => {
            if (!knownMap.has(p.toLowerCase()) || (knownMap.get(p.toLowerCase())?.masteryScore || 0) < 70) {
              missingPrereqs.push(p);
            }
          });
        }

        steps.push({
          stepIndex: idx + 1,
          title: conceptTitle,
          topic: goal.targetTopics[0] || 'General',
          status: missingPrereqs.length > 0 ? 'locked_missing_prereqs' : 'ready_to_learn',
          missingPrerequisites: missingPrereqs,
          estimatedMinutes: 20,
        });
      }
    });

    const total = goal.requiredConcepts.length;
    const completionPercentage = total > 0 ? Math.round((masteredCount / total) * 100) : 0;

    return {
      goalId: goal.id,
      goalName: goal.name,
      completionPercentage,
      masteredCount,
      remainingCount: total - masteredCount,
      steps,
    };
  }
}
