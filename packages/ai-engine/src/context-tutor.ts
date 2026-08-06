import { StructuredContextPackage } from './context-builder';
import { AIRegistry } from './ai-registry';

export type ExplanationDepth = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export interface ContextTutorResponse {
  answer: string;
  explanationDepth: ExplanationDepth;
  personalReferenceUsed?: string;
  suggestedNextTopic: string;
  promptVersion: string;
  aiProvider: string;
  aiModel: string;
  retrievedContextIds: string[];
  latencyMs: number;
}

export class ContextTutorEngine {
  private registry: AIRegistry;

  constructor() {
    this.registry = new AIRegistry();
  }

  public static determineDepth(masteryScore: number): ExplanationDepth {
    if (masteryScore < 40) return 'Beginner';
    if (masteryScore < 70) return 'Intermediate';
    if (masteryScore < 90) return 'Advanced';
    return 'Expert';
  }

  public async generateGroundedResponse(
    userQuestion: string,
    contextPkg: StructuredContextPackage
  ): Promise<ContextTutorResponse> {
    const startTime = Date.now();
    const depth = ContextTutorEngine.determineDepth(contextPkg.masteryScore);

    const systemPrompt = `You are a Context-Aware AI Learning Tutor. 
    User Mastery Score: ${contextPkg.masteryScore}% (Target Explanation Depth: ${depth}).
    Current Concept: ${contextPkg.currentItem.title}
    Prerequisites: ${contextPkg.prerequisites.join(', ') || 'None'}
    Related Notes: ${contextPkg.recentNotesInTopic.join(', ') || 'None'}
    Previous Misconceptions: ${contextPkg.previousMisconceptions.join(', ') || 'None'}

    Ground your answer strictly in the user's indexed knowledge. Include a personal reference to related notes when applicable.`;

    const prompt = `User Question: "${userQuestion}"`;

    let aiResult;
    try {
      aiResult = await this.registry.generateCompletion(prompt, systemPrompt, 'socratic_dialogue');
    } catch {
      aiResult = {
        text: `Based on your note "${contextPkg.currentItem.title}", ${contextPkg.currentItem.summary?.sec30 || 'the concept is foundational'}. ${contextPkg.recentNotesInTopic.length > 0 ? `As you mastered in ${contextPkg.recentNotesInTopic[0]}, this builds on the same principles.` : ''}`,
        provider: 'heuristic',
        model: 'context-engine-v1',
      };
    }

    const latencyMs = Date.now() - startTime;
    const personalReferenceUsed = contextPkg.recentNotesInTopic.length > 0
      ? `Referenced related note "${contextPkg.recentNotesInTopic[0]}" from your vault.`
      : undefined;

    return {
      answer: aiResult.text,
      explanationDepth: depth,
      personalReferenceUsed,
      suggestedNextTopic: contextPkg.prerequisites[0] || 'Advanced System Architecture',
      promptVersion: 'v14.0.0-context-grounded',
      aiProvider: aiResult.provider,
      aiModel: aiResult.model,
      retrievedContextIds: contextPkg.retrievedDocumentIds,
      latencyMs,
    };
  }
}
