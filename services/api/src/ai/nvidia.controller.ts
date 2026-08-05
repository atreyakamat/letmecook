import { Controller, Post, Get, Body } from '@nestjs/common';
import { AIRegistry, NvidiaClient } from '@letmecook/ai-engine';

export interface CodeEvaluateDto {
  codeSnippet: string;
  challengeDescription: string;
}

@Controller('api/ai')
export class NvidiaController {
  private registry: AIRegistry;
  private nvidiaClient: NvidiaClient;

  constructor() {
    this.registry = new AIRegistry();
    this.nvidiaClient = new NvidiaClient();
  }

  @Get('provider-status')
  public getStatus() {
    const activeProvider = this.registry.getActiveProvider();
    return {
      success: true,
      activeProvider,
      nvidiaConfigured: this.nvidiaClient.isConfigured(),
      models: {
        socratic: 'meta/llama-3.3-70b-instruct',
        coding: 'deepseek-ai/deepseek-r1',
        reasoning: 'nvidia/llama-3.1-nemotron-70b-instruct',
      },
    };
  }

  @Post('coding-evaluate')
  public async evaluateCode(@Body() body: CodeEvaluateDto) {
    const evaluation = await this.nvidiaClient.evaluateCodingChallenge(
      body.codeSnippet,
      body.challengeDescription
    );
    return { success: true, evaluation };
  }
}
