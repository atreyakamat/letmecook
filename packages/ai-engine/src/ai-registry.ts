import { OllamaClient } from './ollama';
import { NvidiaClient } from './nvidia';

export type AIProvider = 'nvidia' | 'ollama' | 'heuristic';

export interface AIRegistryConfig {
  preferredProvider?: AIProvider;
}

export class AIRegistry {
  private ollama: OllamaClient;
  private nvidia: NvidiaClient;
  private preferredProvider: AIProvider;

  constructor(config: AIRegistryConfig = {}) {
    this.ollama = new OllamaClient();
    this.nvidia = new NvidiaClient();
    this.preferredProvider = config.preferredProvider || 'nvidia';
  }

  public getActiveProvider(): AIProvider {
    if (this.nvidia.isConfigured()) return 'nvidia';
    return 'ollama';
  }

  public async generateCompletion(
    prompt: string,
    systemPrompt?: string,
    taskType: 'socratic_dialogue' | 'coding_challenge' | 'coach_briefing' = 'socratic_dialogue'
  ): Promise<{ text: string; provider: AIProvider; model: string }> {
    if (this.nvidia.isConfigured()) {
      try {
        const modelMap = {
          socratic_dialogue: 'meta/llama-3.3-70b-instruct',
          coding_challenge: 'deepseek-ai/deepseek-r1',
          coach_briefing: 'nvidia/llama-3.1-nemotron-70b-instruct',
        };
        const model = modelMap[taskType] || 'meta/llama-3.3-70b-instruct';
        const text = await this.nvidia.generateCompletion(prompt, systemPrompt, model);
        return { text, provider: 'nvidia', model };
      } catch (err) {
        console.warn('[AIRegistry] NVIDIA NIM failed, falling back to Ollama:', err);
      }
    }

    try {
      const text = await this.ollama.generateCompletion(prompt);
      return { text, provider: 'ollama', model: 'llama3:latest' };
    } catch {
      return {
        text: `[Heuristic AI Response]: Processed completion for task "${taskType}".`,
        provider: 'heuristic',
        model: 'rule-engine-v1',
      };
    }
  }
}
