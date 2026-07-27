import {
  NoteAnalysisSchema,
  NoteAnalysisOutput,
  RecallMaterialSchema,
  RecallMaterialOutput,
  ResponseEvaluationSchema,
  ResponseEvaluationOutput,
} from '@letmecook/shared';
import {
  PROMPT_SYSTEM_NOTE_ANALYZER,
  buildAnalyzeNotePrompt,
  buildGenerateRecallMaterialPrompt,
  buildEvaluateResponsePrompt,
} from './prompts.js';

export interface OllamaConfig {
  baseUrl: string;
  model: string;
  embeddingModel: string;
}

export class OllamaClient {
  private baseUrl: string;
  private model: string;
  private embeddingModel: string;

  constructor(config: Partial<OllamaConfig> = {}) {
    this.baseUrl = config.baseUrl || process.env.OLLAMA_BASE_URL || 'http://localhost:11434';
    this.model = config.model || process.env.OLLAMA_MODEL || 'qwen2.5';
    this.embeddingModel = config.embeddingModel || process.env.OLLAMA_EMBEDDING_MODEL || 'nomic-embed-text';
  }

  private cleanJsonResponse(raw: string): string {
    let clean = raw.trim();
    if (clean.startsWith('```json')) {
      clean = clean.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (clean.startsWith('```')) {
      clean = clean.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }
    return clean;
  }

  public async generateCompletion(prompt: string, systemPrompt?: string): Promise<string> {
    try {
      const response = await fetch(`${this.baseUrl}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: this.model,
          prompt,
          system: systemPrompt || PROMPT_SYSTEM_NOTE_ANALYZER,
          stream: false,
          format: 'json',
        }),
      });

      if (!response.ok) {
        throw new Error(`Ollama API error: ${response.status} ${response.statusText}`);
      }

      const data = (await response.json()) as { response: string };
      return data.response;
    } catch (err) {
      console.warn(`Ollama request failed (${this.baseUrl}):`, err);
      throw err;
    }
  }

  public async generateEmbeddings(promptText: string): Promise<number[]> {
    try {
      const response = await fetch(`${this.baseUrl}/api/embeddings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: this.embeddingModel,
          prompt: promptText,
        }),
      });

      if (!response.ok) {
        throw new Error(`Ollama Embedding error: ${response.status}`);
      }

      const data = (await response.json()) as { embedding: number[] };
      return data.embedding;
    } catch (err) {
      console.warn(`Ollama embedding call failed:`, err);
      throw err;
    }
  }

  public async analyzeNote(title: string, content: string): Promise<NoteAnalysisOutput> {
    const prompt = buildAnalyzeNotePrompt(title, content);
    try {
      const raw = await this.generateCompletion(prompt, PROMPT_SYSTEM_NOTE_ANALYZER);
      const cleaned = this.cleanJsonResponse(raw);
      const parsed = JSON.parse(cleaned);
      return NoteAnalysisSchema.parse(parsed);
    } catch (err) {
      console.warn('Fallback analysis generated due to Ollama availability or parse error:', err);
      return {
        title,
        topic: 'General Knowledge',
        category: 'Vault Notes',
        tags: ['note', 'obsidian'],
        keywords: title.split(' '),
        learningType: 'concept',
        difficulty: 3,
        importance: 3,
        summary: {
          sec30: `Overview of ${title}.`,
          min2: `Detailed notes on ${title}.`,
          min5: `Full summary of ${title} captured from vault.`,
          deepExplanation: content.slice(0, 300) + '...',
        },
        prerequisites: [],
        relatedConcepts: [],
      };
    }
  }

  public async generateRecallMaterial(title: string, content: string, learningType: string): Promise<RecallMaterialOutput> {
    const prompt = buildGenerateRecallMaterialPrompt(title, content, learningType);
    try {
      const raw = await this.generateCompletion(prompt);
      const cleaned = this.cleanJsonResponse(raw);
      const parsed = JSON.parse(cleaned);
      return RecallMaterialSchema.parse(parsed);
    } catch (err) {
      console.warn('Fallback recall questions generated:', err);
      return {
        questions: [
          {
            type: 'short_answer',
            difficulty: 3,
            prompt: `Explain the core principles of "${title}" in your own words.`,
            expectedAnswer: content.slice(0, 200),
            rubric: ['Accurate definition', 'Key mechanisms'],
          },
        ],
      };
    }
  }

  public async evaluateResponse(question: string, expectedAnswer: string, rubric: string[], userAttempt: string): Promise<ResponseEvaluationOutput> {
    const prompt = buildEvaluateResponsePrompt(question, expectedAnswer, rubric, userAttempt);
    try {
      const raw = await this.generateCompletion(prompt);
      const cleaned = this.cleanJsonResponse(raw);
      const parsed = JSON.parse(cleaned);
      return ResponseEvaluationSchema.parse(parsed);
    } catch (err) {
      return {
        score: 75,
        suggestedRating: 'good',
        feedback: 'Self-assessed response recorded.',
        missedKeyPoints: [],
      };
    }
  }
}
