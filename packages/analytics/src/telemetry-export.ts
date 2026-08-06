import { TelemetryEvent } from './telemetry-service';

export class TelemetryExporter {
  public static exportJSON(events: TelemetryEvent[]): string {
    const anonymized = events.map(e => ({
      sessionId: e.sessionId,
      eventType: e.eventType,
      timestamp: e.timestamp,
      reviewMode: e.reviewMode,
      tutorPersonality: e.tutorPersonality,
      questionDifficulty: e.questionDifficulty,
      timeToFirstResponseMs: e.timeToFirstResponseMs,
      totalResponseTimeMs: e.totalResponseTimeMs,
      hintsUsedCount: e.hintsUsedCount,
      recallAccuracyScore: e.recallAccuracyScore,
      masteryDelta: e.masteryDelta,
      aiProvider: e.aiProvider,
      aiModel: e.aiModel,
      sessionDurationSeconds: e.sessionDurationSeconds,
    }));
    return JSON.stringify(anonymized, null, 2);
  }

  public static exportCSV(events: TelemetryEvent[]): string {
    const headers = [
      'sessionId',
      'eventType',
      'timestamp',
      'reviewMode',
      'tutorPersonality',
      'questionDifficulty',
      'timeToFirstResponseMs',
      'totalResponseTimeMs',
      'recallAccuracyScore',
      'masteryDelta',
      'aiProvider',
      'aiModel',
    ];

    const rows = events.map(e => [
      e.sessionId,
      e.eventType,
      e.timestamp,
      e.reviewMode || '',
      e.tutorPersonality || '',
      e.questionDifficulty || 3,
      e.timeToFirstResponseMs || 0,
      e.totalResponseTimeMs || 0,
      e.recallAccuracyScore || 0,
      e.masteryDelta || 0,
      e.aiProvider || 'local',
      e.aiModel || 'default',
    ]);

    return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  }
}
