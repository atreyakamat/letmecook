import { Controller, Post, Body } from '@nestjs/common';
import { OllamaClient } from '@letmecook/ai-engine';

export interface FeynmanEvaluateDto {
  topic: string;
  expectedConcept: string;
  userExplanation: string;
}

@Controller('api/review')
export class FeynmanController {
  private ollama: OllamaClient;

  constructor() {
    this.ollama = new OllamaClient();
  }

  @Post('feynman-evaluate')
  public async evaluateFeynmanExplanation(@Body() body: FeynmanEvaluateDto) {
    const { topic, expectedConcept, userExplanation } = body;

    const evaluation = await this.ollama.evaluateResponse(
      `Feynman Explanation Mode for topic: ${topic}`,
      expectedConcept,
      ['Conceptual accuracy', 'Clear simple language', 'No misconceptions'],
      userExplanation
    );

    return {
      success: true,
      topic,
      evaluation: {
        score: evaluation.score,
        fsrsRating: evaluation.suggestedRating,
        feedback: evaluation.feedback,
        missedKeyPoints: evaluation.missedKeyPoints,
        isMastered: evaluation.score >= 85,
      },
    };
  }
}
