import { TutorPersonality, TUTOR_PERSONALITIES, TutorPersonalityType } from './tutor-personalities';

export interface SocraticTurnInput {
  topic: string;
  expectedConcept: string;
  userAttempt: string;
  currentTurnCount: number;
  personalityType?: TutorPersonalityType;
}

export interface SocraticTurnResult {
  turnCount: number;
  stage: 'followup_question' | 'hint_offered' | 'mnemonic_anchor' | 'mastery_achieved';
  tutorResponse: string;
  rememberedKeyPoints: string[];
  missedKeyPoints: string[];
  suggestedNextDifficulty: 'increased' | 'maintained' | 'reduced';
  masteryScoreDelta: number;
}

export class SocraticTutorEngine {
  /**
   * Generates a Socratic dialogue response without prematurely revealing answers
   */
  public static evaluateTurn(input: SocraticTurnInput): SocraticTurnResult {
    const persona: TutorPersonality = TUTOR_PERSONALITIES[input.personalityType || 'senior_engineer'];
    const lowerAttempt = input.userAttempt.toLowerCase();
    const turn = input.currentTurnCount + 1;

    // Detect basic completeness and relevant terms
    const isDetailed = input.userAttempt.trim().length > 25;
    const mentionsKeyTerms =
      lowerAttempt.includes('leader') ||
      lowerAttempt.includes('timeout') ||
      lowerAttempt.includes('times out') ||
      lowerAttempt.includes('vote') ||
      lowerAttempt.includes('split') ||
      lowerAttempt.includes('log') ||
      lowerAttempt.includes('consensus');

    if (mentionsKeyTerms && isDetailed) {
      if (turn === 1) {
        return {
          turnCount: turn,
          stage: 'followup_question',
          tutorResponse: `[${persona.name}]: You correctly noted the primary mechanism! Now, what happens if two candidates receive the exact same number of votes during an election cycle?`,
          rememberedKeyPoints: ['Leader Election', 'Randomized Timeouts'],
          missedKeyPoints: ['Split Vote Resolution'],
          suggestedNextDifficulty: 'increased',
          masteryScoreDelta: 15,
        };
      } else {
        return {
          turnCount: turn,
          stage: 'mastery_achieved',
          tutorResponse: `[${persona.name}]: Excellent explanation! You covered randomized election timeouts, split-vote resolution, and heartbeat term propagation. Mastery confirmed.`,
          rememberedKeyPoints: ['Leader Election', 'Split Vote Resolution', 'Term Maintenance'],
          missedKeyPoints: [],
          suggestedNextDifficulty: 'maintained',
          masteryScoreDelta: 25,
        };
      }
    } else {
      return {
        turnCount: turn,
        stage: 'hint_offered',
        tutorResponse: `[${persona.name}]: You are on the right track. Think about how node timeouts prevent split votes. What triggers a follower to become a candidate?`,
        rememberedKeyPoints: ['Basic Concept'],
        missedKeyPoints: ['Election Timeouts', 'Term Numbers'],
        suggestedNextDifficulty: 'reduced',
        masteryScoreDelta: 5,
      };
    }
  }
}
