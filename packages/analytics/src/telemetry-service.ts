export type TelemetryEventType =
  | 'SESSION_STARTED'
  | 'QUESTION_GENERATED'
  | 'ANSWER_SUBMITTED'
  | 'HINT_REQUESTED'
  | 'MISCONCEPTION_DETECTED'
  | 'MASTERY_UPDATED'
  | 'REFLECTION_GENERATED'
  | 'SESSION_COMPLETED';

export interface TelemetryEvent {
  id: string;
  sessionId: string;
  eventType: TelemetryEventType;
  timestamp: string;
  userId?: string;
  knowledgeItemId?: string;
  reviewMode?: string;
  tutorPersonality?: string;
  questionDifficulty?: number;
  timeToFirstResponseMs?: number;
  totalResponseTimeMs?: number;
  hintsUsedCount?: number;
  confidenceBefore?: number;
  confidenceAfter?: number;
  recallAccuracyScore?: number;
  masteryDelta?: number;
  misconceptionDescription?: string;
  recommendationAction?: 'HELPFUL' | 'NOT_HELPFUL' | 'IGNORED' | 'FOLLOWED_LATER';
  aiProvider?: string;
  aiModel?: string;
  sessionDurationSeconds?: number;
}

export class TelemetryService {
  private eventsStore: TelemetryEvent[] = [];

  public recordEvent(event: Omit<TelemetryEvent, 'id' | 'timestamp'>): TelemetryEvent {
    const fullEvent: TelemetryEvent = {
      ...event,
      id: `tel-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      userId: event.userId || 'local-default-profile',
    };
    this.eventsStore.push(fullEvent);
    return fullEvent;
  }

  public getSessionTimeline(sessionId: string): TelemetryEvent[] {
    return this.eventsStore.filter(e => e.sessionId === sessionId);
  }

  public getAllEvents(): TelemetryEvent[] {
    return [...this.eventsStore];
  }
}
