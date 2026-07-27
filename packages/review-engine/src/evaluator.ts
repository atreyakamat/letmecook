import { EvaluateAttemptRequest, EvaluationResult, Rating } from '@letmecook/shared';
import { OllamaClient } from '@letmecook/ai-engine';

export class ResponseEvaluator {
  private ollama: OllamaClient;

  constructor(ollamaClient?: OllamaClient) {
    this.ollama = ollamaClient || new OllamaClient();
  }

  public async evaluateAttempt(req: EvaluateAttemptRequest): Promise<EvaluationResult> {
    const prompt = `You are a Cognitive Science Learning Assessor. Evaluate the user's active recall answer.

Question Type: ${req.questionType}
User's Attempt: "${req.userAttempt}"
Expected Answer: "${req.expectedAnswer || 'N/A'}"
Rubric Criteria: ${JSON.stringify(req.rubric || [])}

Provide a structured evaluation in JSON format matching this exact schema:
{
  "score": <number 0-100>,
  "suggestedRating": "<'again' | 'hard' | 'good' | 'easy'>",
  "feedback": "<brief actionable cognitive feedback>",
  "matchedRubricPoints": ["<point>"],
  "missedRubricPoints": ["<point>"],
  "improvements": ["<suggestion>"]
}
Return raw JSON only.`;

    try {
      const responseText = await this.ollama.generateCompletion(
        prompt,
        'You are a Cognitive Science Learning Assessor.'
      );
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          score: Math.min(100, Math.max(0, Number(parsed.score) || 75)),
          suggestedRating: parsed.suggestedRating || (parsed.score >= 85 ? 'good' : 'hard'),
          feedback: parsed.feedback || 'Recall evaluated successfully.',
          matchedRubricPoints: Array.isArray(parsed.matchedRubricPoints) ? parsed.matchedRubricPoints : [],
          missedRubricPoints: Array.isArray(parsed.missedRubricPoints) ? parsed.missedRubricPoints : [],
          improvements: Array.isArray(parsed.improvements) ? parsed.improvements : [],
        };
      }
    } catch (err) {
      // Deterministic fallback evaluation logic for robust offline operation
    }

    // Heuristic / rule-based fallback
    const userWords = new Set(req.userAttempt.toLowerCase().split(/\W+/).filter(Boolean));
    const expectedWords = (req.expectedAnswer || '').toLowerCase().split(/\W+/).filter(Boolean);
    
    let matchCount = 0;
    for (const word of expectedWords) {
      if (word.length > 3 && userWords.has(word)) matchCount++;
    }

    const ratio = expectedWords.length > 0 ? matchCount / expectedWords.length : 0.5;
    const score = Math.min(100, Math.round(ratio * 100) + 30);

    let rating: 'again' | 'hard' | 'good' | 'easy' = 'good';
    if (score < 50) rating = 'again';
    else if (score < 75) rating = 'hard';
    else if (score >= 90) rating = 'easy';

    return {
      score,
      suggestedRating: rating,
      feedback: score >= 75 ? 'Strong active recall attempt! Key conceptual points identified.' : 'Partial recall. Focus on core isolation mechanisms.',
      matchedRubricPoints: req.rubric ? req.rubric.slice(0, Math.ceil(req.rubric.length * ratio)) : [],
      missedRubricPoints: req.rubric ? req.rubric.slice(Math.ceil(req.rubric.length * ratio)) : [],
      improvements: score < 75 ? ['Review core definitions before attempting final recall.'] : [],
    };
  }

  public ratingToFSRSRating(suggestedRating: 'again' | 'hard' | 'good' | 'easy'): Rating {
    switch (suggestedRating) {
      case 'again': return Rating.Again;
      case 'hard': return Rating.Hard;
      case 'good': return Rating.Good;
      case 'easy': return Rating.Easy;
      default: return Rating.Good;
    }
  }
}
