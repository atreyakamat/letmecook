import { Injectable } from '@nestjs/common';

export interface ExplainableRecommendation {
  id: string;
  title: string;
  whyItAppeared: string;
  supportingEvidence: string;
  expectedBenefit: string;
  estimatedEffortMinutes: number;
  confidenceLevelPercentage: number;
}

export interface DailyBriefing {
  date: string;
  topicsDue: string[];
  highestForgettingRiskTopic: string;
  weakPrerequisiteChains: string[];
  newNotesAwaitingProcessingCount: number;
  conceptsApproachingMastery: string[];
  estimatedStudyTimeMinutes: number;
  recommendedDailyGoal: string;
  recommendation: ExplainableRecommendation;
}

export interface SmartInboxItem {
  id: string;
  category: 'NEW_IMPORT' | 'FAILED_REVIEW' | 'REPEATED_MISCONCEPTION' | 'AI_RECOMMENDATION' | 'DUPLICATE_CANDIDATE';
  title: string;
  priorityScore: number;
  suggestedAction: string;
}

export interface FocusSessionSpec {
  targetDurationMinutes: number;
  reviewOrder: string[];
  explanationDepth: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  tutorPersonality: string;
  exerciseType: string;
  stoppingPointTopic: string;
}

@Injectable()
export class AutonomousWorkflowsService {
  public generateDailyBriefing(): DailyBriefing {
    return {
      date: new Date().toISOString().split('T')[0],
      topicsDue: ['Raft Consensus Protocol', 'Docker Overlay Networking'],
      highestForgettingRiskTopic: 'State Machine Replication',
      weakPrerequisiteChains: ['Paxos Protocol -> Raft Consensus'],
      newNotesAwaitingProcessingCount: 3,
      conceptsApproachingMastery: ['Kubernetes Services'],
      estimatedStudyTimeMinutes: 15,
      recommendedDailyGoal: 'Complete 15-minute Socratic active recall on Raft Consensus to prevent retrievability decay below 70%.',
      recommendation: {
        id: 'rec-daily-001',
        title: 'Master Raft Leader Election',
        whyItAppeared: 'Predicted retention decay R(t) = 0.68 (below optimal 0.85 threshold).',
        supportingEvidence: 'Failed 1 review question on Split Vote resolution 3 days ago.',
        expectedBenefit: '+18% memory retrievability boost over next 14 days.',
        estimatedEffortMinutes: 10,
        confidenceLevelPercentage: 94,
      },
    };
  }

  public getSmartInbox(): SmartInboxItem[] {
    return [
      {
        id: 'inbox-001',
        category: 'FAILED_REVIEW',
        title: 'Fix State Machine Replication Misconception',
        priorityScore: 95,
        suggestedAction: 'Launch Socratic Feynman Review Session',
      },
      {
        id: 'inbox-002',
        category: 'NEW_IMPORT',
        title: 'Parse newly imported Kubernetes Networking note',
        priorityScore: 80,
        suggestedAction: 'Extract concepts and build graph links',
      },
      {
        id: 'inbox-003',
        category: 'DUPLICATE_CANDIDATE',
        title: 'Potential duplicate between "Containers vs VMs" and "Docker Basics"',
        priorityScore: 65,
        suggestedAction: 'Review weighted duplicate match (Score: 0.84)',
      },
    ];
  }

  public generateFocusSession(targetMinutes: number): FocusSessionSpec {
    return {
      targetDurationMinutes: targetMinutes,
      reviewOrder: ['State Machine Replication', 'Raft Consensus Protocol'],
      explanationDepth: 'Intermediate',
      tutorPersonality: 'senior_engineer',
      exerciseType: 'socratic_dialogue',
      stoppingPointTopic: 'Paxos Protocol Overview',
    };
  }

  public generateWeeklyReview(): string {
    return `# 📅 Weekly Learning Performance Summary

- **Concepts Mastered**: Kubernetes Services, Docker Container Networking
- **Concepts Requiring Attention**: State Machine Replication
- **Recurring Misconceptions**: Pub/Sub vs Streaming Event Queue distinction
- **Recommended Focus Next Week**: Deep-dive into Distributed Consensus Protocols
`;
  }

  public generateMonthlyRoadmap(): string {
    return `# 🗺️ Monthly Autonomous Learning Roadmap

## Priority 1: Distributed Systems Fundamentals (Week 1–2)
- **Concepts**: Consensus Protocols, Raft, Paxos, Vector Clocks
- **Target Mastery Goal**: 85%

## Priority 2: Cloud Native Networking (Week 3–4)
- **Concepts**: Kubernetes CNI, Ingress Controllers, Service Mesh
- **Target Mastery Goal**: 80%
`;
  }
}
