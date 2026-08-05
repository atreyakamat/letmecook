import { ActiveRecallQuestion, FSRSCard, Rating, ReviewSessionState } from '@letmecook/shared';
import { FSRSScheduler } from '@letmecook/scheduler';
import { ResponseEvaluator } from './evaluator.js';

export class ReviewSessionManager {
  private scheduler: FSRSScheduler;
  private evaluator: ResponseEvaluator;

  constructor() {
    this.scheduler = new FSRSScheduler();
    this.evaluator = new ResponseEvaluator();
  }

  public createSession(questions: ActiveRecallQuestion[]): ReviewSessionState {
    return {
      sessionId: `session-${Date.now()}`,
      questions,
      currentIndex: 0,
      completedCount: 0,
      startedAt: new Date().toISOString(),
      results: [],
    };
  }

  public async evaluateAndAdvance(
    session: ReviewSessionState,
    card: FSRSCard,
    userAttempt: string,
    overrideRating?: Rating
  ): Promise<{
    session: ReviewSessionState;
    updatedCard: FSRSCard;
    nextIntervalDays: number;
    evaluation: any;
  }> {
    const currentQuestion = session.questions[session.currentIndex];
    if (!currentQuestion) {
      throw new Error('Session complete or no active question.');
    }

    const evaluation = await this.evaluator.evaluateAttempt({
      questionId: currentQuestion.id,
      userAttempt,
      expectedAnswer: currentQuestion.expectedAnswer || '',
      rubric: currentQuestion.rubric,
      questionType: currentQuestion.type,
    });

    const finalRating = overrideRating !== undefined 
      ? overrideRating 
      : this.evaluator.ratingToFSRSRating(evaluation.suggestedRating);

    const { card: updatedCard, nextIntervalDays } = this.scheduler.repeat(card, finalRating);

    const updatedSession: ReviewSessionState = {
      ...session,
      currentIndex: session.currentIndex + 1,
      completedCount: session.completedCount + 1,
      results: [
        ...session.results,
        {
          questionId: currentQuestion.id,
          userAttempt,
          rating: finalRating,
          evaluation,
          evaluatedAt: new Date().toISOString(),
        },
      ],
    };

    return { session: updatedSession, updatedCard, nextIntervalDays, evaluation };
  }
}
