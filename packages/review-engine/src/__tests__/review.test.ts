import { ResponseEvaluator } from '../evaluator.js';

describe('ResponseEvaluator', () => {
  let evaluator: ResponseEvaluator;

  beforeEach(() => {
    evaluator = new ResponseEvaluator();
  });

  test('evaluates short answer active recall attempt against expected answer', async () => {
    const evaluation = await evaluator.evaluateAttempt({
      questionId: 'q-1',
      questionType: 'short_answer',
      userAttempt: 'Bridge mode creates isolated network namespace using veth pairs and NAT. Host mode shares host network stack.',
      expectedAnswer: 'Bridge mode creates isolated network namespace with NAT forwarding. Host mode shares host network stack.',
      rubric: ['Network isolation', 'Shared host stack'],
    });

    expect(evaluation.score).toBeGreaterThanOrEqual(70);
    expect(evaluation.suggestedRating).toBeDefined();
    expect(evaluation.feedback).toBeDefined();
  });
});
