export interface DetectedMisconception {
  id: string;
  topic: string;
  confusedConcepts: [string, string]; // e.g. ["Redis Pub/Sub", "Redis Streams"]
  description: string;
  occurrencesCount: number;
  status: 'active' | 'improving' | 'resolved';
  lastDetectedAt: Date;
  correctiveAnchor: string;
}

export class MisconceptionTracker {
  private static misconceptionsMap = new Map<string, DetectedMisconception>();

  /**
   * Analyzes a user explanation for known conceptual confusions
   */
  public static analyzeExplanation(
    topic: string,
    userAttempt: string,
    expectedConcept: string
  ): DetectedMisconception | null {
    const lower = userAttempt.toLowerCase();

    // Known confusion pattern 1: Redis Pub/Sub vs Redis Streams
    if (
      (lower.includes('pub/sub') || lower.includes('pubsub')) &&
      (expectedConcept.toLowerCase().includes('stream') || lower.includes('consumer group'))
    ) {
      return this.recordMisconception(
        topic,
        ['Redis Pub/Sub', 'Redis Streams'],
        'Confusing fire-and-forget Pub/Sub with persistent Redis Streams consumer groups.',
        'Pub/Sub does not store messages. Streams persist messages in a log for consumer groups.'
      );
    }

    // Known confusion pattern 2: OAuth 2.0 vs JWT
    if (lower.includes('jwt') && expectedConcept.toLowerCase().includes('oauth')) {
      return this.recordMisconception(
        topic,
        ['OAuth 2.0', 'JWT'],
        'Confusing OAuth delegation protocol with JWT token format encoding.',
        'OAuth is an authorization framework (the process). JWT is a token format (the payload carrier).'
      );
    }

    return null;
  }

  private static recordMisconception(
    topic: string,
    confusedConcepts: [string, string],
    description: string,
    correctiveAnchor: string
  ): DetectedMisconception {
    const id = `misc-${confusedConcepts.join('-').toLowerCase().replace(/[^a-z0-9]/g, '')}`;
    const existing = this.misconceptionsMap.get(id);

    const occurrencesCount = (existing?.occurrencesCount || 0) + 1;
    const item: DetectedMisconception = {
      id,
      topic,
      confusedConcepts,
      description,
      occurrencesCount,
      status: occurrencesCount >= 3 ? 'active' : 'improving',
      lastDetectedAt: new Date(),
      correctiveAnchor,
    };

    this.misconceptionsMap.set(id, item);
    return item;
  }

  public static getActiveMisconceptions(): DetectedMisconception[] {
    return Array.from(this.misconceptionsMap.values());
  }
}
