import { Injectable } from '@nestjs/common';

export interface RecommendedOrderCard {
  id: string;
  title: string;
  topic: string;
  masteryScore: number;
  reason: string;
}

export interface StudyBriefing {
  greeting: string;
  recommendedDurationMinutes: number;
  totalCardsDue: number;
  weakTopics: string[];
  recommendedOrder: RecommendedOrderCard[];
}

@Injectable()
export class CoachService {
  public async getDailyBriefing(): Promise<StudyBriefing> {
    const weakTopics: string[] = ['Distributed Systems', 'Container Networking', 'FSRS Algorithm Math'];

    const recommendedOrder: RecommendedOrderCard[] = [
      {
        id: 'note-raft',
        title: 'Raft Consensus Protocol',
        topic: 'Distributed Systems',
        masteryScore: 45,
        reason: 'High predicted forgetting rate for leader election terms.',
      },
      {
        id: 'note-docker-net',
        title: 'Docker Container Networking',
        topic: 'Container Networking',
        masteryScore: 58,
        reason: 'Recommended practice on host vs overlay drivers.',
      },
      {
        id: 'note-fsrs-math',
        title: 'FSRS-4.5 Spaced Repetition Math',
        topic: 'Cognitive Science',
        masteryScore: 68,
        reason: 'Scheduled interval review for stability estimation.',
      },
    ];

    return {
      greeting: 'Good morning! Here is your personalized Memory OS Briefing.',
      recommendedDurationMinutes: 14,
      totalCardsDue: recommendedOrder.length,
      weakTopics,
      recommendedOrder,
    };
  }
}
