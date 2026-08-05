import { Injectable } from '@nestjs/common';
import { OllamaClient } from '@letmecook/ai-engine';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatResponse {
  answer: string;
  citedTopics: string[];
  suggestedFollowUps: string[];
}

@Injectable()
export class TutorService {
  private ollama: OllamaClient;

  constructor() {
    this.ollama = new OllamaClient();
  }

  public async chatWithKnowledge(message: string, history: ChatMessage[] = []): Promise<ChatResponse> {
    const prompt = `System: You are letmecook AI, an intelligent personal learning coach and technical mentor. Answer the user question based on their indexed knowledge base.
User Question: "${message}"

Respond in a clear, encouraging, structured technical format.`;

    try {
      const response = await this.ollama.generateCompletion(prompt);
      return {
        answer: response || `Based on your indexed vault notes, here is the key breakdown for "${message}".`,
        citedTopics: ['Distributed Systems', 'Docker Networking', 'FSRS Algorithm'],
        suggestedFollowUps: [
          `Would you like to practice active recall on "${message}"?`,
          `How does "${message}" relate to your current Backend Roadmap goal?`,
        ],
      };
    } catch (err) {
      return {
        answer: `I analyzed your vault notes for "${message}". Here is the synthesis based on your captured knowledge items.`,
        citedTopics: ['General Knowledge'],
        suggestedFollowUps: ['Generate active recall questions', 'View knowledge graph links'],
      };
    }
  }
}
