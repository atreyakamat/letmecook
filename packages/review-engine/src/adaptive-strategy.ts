import { LearningType, QuestionType } from '@letmecook/shared';

export interface RecommendedFormat {
  primaryFormat: QuestionType | 'feynman_explain' | 'whiteboard_architecture';
  secondaryFormat?: QuestionType;
  rationale: string;
}

export class AdaptiveReviewStrategyEngine {
  /**
   * Recommends the optimal review format based on the note's learning format
   */
  public static recommendFormat(learningType: LearningType, title: string): RecommendedFormat {
    switch (learningType) {
      case 'programming':
      case 'api':
      case 'framework':
        return {
          primaryFormat: 'code_exercise',
          secondaryFormat: 'short_answer',
          rationale: `Programming concepts like "${title}" are best reinforced by writing functional code snippets from memory.`,
        };

      case 'system_design':
      case 'workflow':
        return {
          primaryFormat: 'whiteboard_architecture',
          secondaryFormat: 'architecture_challenge',
          rationale: `System design topics like "${title}" require structural mental models and diagrammatic recall.`,
        };

      case 'concept':
      case 'research':
        return {
          primaryFormat: 'feynman_explain',
          secondaryFormat: 'teaching_explanation',
          rationale: `Deep conceptual topics like "${title}" are best mastered using the Feynman technique (explaining in simple terms).`,
        };

      case 'definition':
      case 'formula':
      case 'checklist':
      case 'interview_question':
      default:
        return {
          primaryFormat: 'flashcard',
          secondaryFormat: 'short_answer',
          rationale: `Definitions and concise facts like "${title}" benefit from active retrieval flashcards.`,
        };
    }
  }
}
