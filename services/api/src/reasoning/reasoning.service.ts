import { Injectable } from '@nestjs/common';
import {
  RootCauseAnalyzer,
  ConfidenceCalibrator,
  KnowledgeTransferDetector,
  ExplainableRecommenderEngine,
  ProgressReasoner,
} from '@letmecook/reasoning-engine';

@Injectable()
export class ReasoningService {
  public analyzeReasoning() {
    const sampleNodes = [
      { title: 'Distributed Consensus (Raft)', masteryScore: 48, prerequisites: ['State Machine Replication'] },
      { title: 'State Machine Replication', masteryScore: 40, prerequisites: ['WAL Log Appending'] },
      { title: 'WAL Log Appending', masteryScore: 85, prerequisites: [] },
    ];

    const rootCause = RootCauseAnalyzer.diagnoseWeakness('Distributed Consensus (Raft)', sampleNodes);
    const calibration = ConfidenceCalibrator.calibrate('Distributed Consensus (Raft)', 4, 48);
    const transfer = KnowledgeTransferDetector.detectTransfer('Docker Containerization', 92, 'Kubernetes Ingress', 74);

    return {
      rootCauseDiagnosis: rootCause,
      confidenceCalibration: calibration,
      knowledgeTransfer: transfer,
    };
  }

  public getExplainableRecommendations() {
    const rec1 = ExplainableRecommenderEngine.generateRecommendation(
      'Distributed Systems',
      'State Machine Replication',
      0.68,
      ['WAL Log Appending']
    );

    const rec2 = ExplainableRecommenderEngine.generateRecommendation(
      'Containers',
      'Docker Overlay Networking',
      0.79,
      ['Linux Bridge']
    );

    return [rec1, rec2];
  }

  public getMonthlyProgressReport(month: string) {
    return ProgressReasoner.generateMonthlyReport(month || 'August', 63, 0.92);
  }
}
