import { Rating } from './fsrs.js';
import { ActiveRecallQuestion, QuestionType } from './knowledge.js';
export interface EvaluationResult {
    score: number;
    suggestedRating: 'again' | 'hard' | 'good' | 'easy';
    feedback: string;
    matchedRubricPoints: string[];
    missedRubricPoints: string[];
    improvements: string[];
}
export interface ReviewSessionState {
    sessionId: string;
    questions: ActiveRecallQuestion[];
    currentIndex: number;
    completedCount: number;
    startedAt: string;
    results: {
        questionId: string;
        userAttempt: string;
        rating: Rating;
        evaluation?: EvaluationResult;
        evaluatedAt: string;
    }[];
}
export interface EvaluateAttemptRequest {
    questionId: string;
    userAttempt: string;
    expectedAnswer?: string;
    rubric?: string[];
    codeSnippet?: string;
    questionType: QuestionType;
}
//# sourceMappingURL=review.d.ts.map