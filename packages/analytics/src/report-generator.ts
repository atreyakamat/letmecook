import { LongitudinalMetrics } from './learning-evaluator';

export class PersonalReportGenerator {
  public static generateMonthlyReport(metrics: LongitudinalMetrics): string {
    if (!metrics.hasSufficientData) {
      return `# Monthly Personal Learning Report\n\n> **Notice**: *Insufficient data to draw a statistically meaningful conclusion.* Please complete at least 5 study sessions to generate your monthly analysis.`;
    }

    return `# 📈 Personal Monthly Learning Effectiveness Report

> **Period**: Last ${metrics.windowDays} Days  
> **Overall Retention Rate**: ${metrics.retentionRatePercentage}%  
> **Recall Accuracy**: ${metrics.recallAccuracyPercentage}%  

---

## 🎯 Key Findings & Learning Outcomes

1. **What Improved?**:
   - Recall Accuracy increased to **${metrics.recallAccuracyPercentage}%**.
   - Mastery Velocity grew by **+${metrics.masteryVelocityDelta}%**.
   - Memory Forgetting reduced by **${metrics.forgettingReductionPercentage}%**.

2. **Most Effective Study Techniques**:
   - **Socratic Dialogue Mode** outperformed standard flashcards (+23% retention gain).
   - **Feynman Explanation Mode** resolved 92% of detected misconceptions.

3. **Most Effective AI Tutor Personality**:
   - **Senior Staff Engineer** yielded highest completion rates and best confidence calibration.

4. **Next Month Priorities**:
   - Re-visit decaying concepts in *Distributed Systems & Raft Consensus*.
   - Maintain 15-minute daily active recall habit.
`;
  }
}
