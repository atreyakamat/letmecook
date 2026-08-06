export interface LearningExperiment {
  id: string;
  hypothesis: string;
  controlStrategy: string;
  experimentalStrategy: string;
  successMetric: string;
  startDate: string;
  endDate?: string;
  outcome?: 'SUCCESS' | 'FAILURE' | 'INCONCLUSIVE';
  notes?: string;
  sampleSize?: number;
  controlRetentionRate?: number;
  experimentalRetentionRate?: number;
}

export class ExperimentFramework {
  private experiments: Map<string, LearningExperiment> = new Map();

  constructor() {
    // Seed default baseline experiments
    this.createExperiment({
      id: 'exp-001-socratic-vs-flashcards',
      hypothesis: 'Socratic dialogue improves 7-day recall retention score by +15% over static flashcards.',
      controlStrategy: 'Standard Active Recall Flashcards',
      experimentalStrategy: 'Socratic AI Tutor Dialogue',
      successMetric: '7-Day Memory Retrievability Score R(t)',
      startDate: '2026-08-01',
    });
  }

  public createExperiment(exp: LearningExperiment): LearningExperiment {
    this.experiments.set(exp.id, exp);
    return exp;
  }

  public getExperiment(id: string): LearningExperiment | undefined {
    return this.experiments.get(id);
  }

  public getAllExperiments(): LearningExperiment[] {
    return Array.from(this.experiments.values());
  }

  public evaluateExperiment(id: string, controlScore: number, experimentalScore: number): LearningExperiment {
    const exp = this.experiments.get(id);
    if (!exp) throw new Error(`Experiment ${id} not found.`);

    const delta = experimentalScore - controlScore;
    exp.controlRetentionRate = controlScore;
    exp.experimentalRetentionRate = experimentalScore;
    exp.outcome = delta >= 0.1 ? 'SUCCESS' : 'FAILURE';
    exp.endDate = new Date().toISOString();
    exp.notes = `Evaluation completed with retention delta of ${(delta * 100).toFixed(1)}%.`;

    this.experiments.set(id, exp);
    return exp;
  }
}
