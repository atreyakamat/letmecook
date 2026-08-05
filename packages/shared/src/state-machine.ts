import { KnowledgeState } from './types/knowledge';

export class InvalidStateTransitionError extends Error {
  constructor(public fromState: KnowledgeState, public toState: KnowledgeState) {
    super(`Invalid KnowledgeState transition from "${fromState}" to "${toState}".`);
    this.name = 'InvalidStateTransitionError';
  }
}

export class KnowledgeStateMachine {
  private static readonly LEGAL_TRANSITIONS: Record<KnowledgeState, KnowledgeState[]> = {
    NEW: ['PARSED', 'ARCHIVED'],
    PARSED: ['EMBEDDED', 'ARCHIVED'],
    EMBEDDED: ['ANALYZED', 'ARCHIVED'],
    ANALYZED: ['READY', 'ARCHIVED'],
    READY: ['IN_REVIEW', 'ARCHIVED'],
    IN_REVIEW: ['MASTERED', 'IN_REVIEW', 'ARCHIVED'],
    MASTERED: ['IN_REVIEW', 'ARCHIVED'],
    ARCHIVED: ['NEW', 'READY'],
  };

  /**
   * Validates whether a state transition is legal
   */
  public static canTransition(from: KnowledgeState, to: KnowledgeState): boolean {
    const allowed = this.LEGAL_TRANSITIONS[from];
    return allowed ? allowed.includes(to) : false;
  }

  /**
   * Enforces a legal state transition or throws InvalidStateTransitionError
   */
  public static transition(from: KnowledgeState, to: KnowledgeState): KnowledgeState {
    if (!this.canTransition(from, to)) {
      throw new InvalidStateTransitionError(from, to);
    }
    return to;
  }
}
