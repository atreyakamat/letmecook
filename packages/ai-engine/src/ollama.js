"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OllamaClient = void 0;
const shared_1 = require("@letmecook/shared");
const prompts_1 = require("./prompts");
class OllamaClient {
    baseUrl;
    model;
    constructor(config = {}) {
        this.baseUrl = config.baseUrl || process.env.OLLAMA_BASE_URL || 'http://localhost:11434';
        this.model = config.model || process.env.OLLAMA_MODEL || 'qwen2.5';
    }
    cleanJsonResponse(raw) {
        let clean = raw.trim();
        if (clean.startsWith('```json')) {
            clean = clean.replace(/^```json\s*/, '').replace(/\s*```$/, '');
        }
        else if (clean.startsWith('```')) {
            clean = clean.replace(/^```\s*/, '').replace(/\s*```$/, '');
        }
        return clean;
    }
    async generateCompletion(prompt, systemPrompt) {
        try {
            const response = await fetch(`${this.baseUrl}/api/generate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: this.model,
                    prompt,
                    system: systemPrompt || prompts_1.PROMPT_SYSTEM_NOTE_ANALYZER,
                    stream: false,
                    format: 'json',
                }),
            });
            if (!response.ok) {
                throw new Error(`Ollama API error: ${response.status} ${response.statusText}`);
            }
            const data = (await response.json());
            return data.response;
        }
        catch (err) {
            console.warn(`Ollama request failed (${this.baseUrl}):`, err);
            throw err;
        }
    }
    async analyzeNote(title, content) {
        const prompt = (0, prompts_1.buildAnalyzeNotePrompt)(title, content);
        try {
            const raw = await this.generateCompletion(prompt, prompts_1.PROMPT_SYSTEM_NOTE_ANALYZER);
            const cleaned = this.cleanJsonResponse(raw);
            const parsed = JSON.parse(cleaned);
            return shared_1.NoteAnalysisSchema.parse(parsed);
        }
        catch (err) {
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
    async generateRecallMaterial(title, content, learningType) {
        const prompt = (0, prompts_1.buildGenerateRecallMaterialPrompt)(title, content, learningType);
        try {
            const raw = await this.generateCompletion(prompt);
            const cleaned = this.cleanJsonResponse(raw);
            const parsed = JSON.parse(cleaned);
            return shared_1.RecallMaterialSchema.parse(parsed);
        }
        catch (err) {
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
    async evaluateResponse(question, expectedAnswer, rubric, userAttempt) {
        const prompt = (0, prompts_1.buildEvaluateResponsePrompt)(question, expectedAnswer, rubric, userAttempt);
        try {
            const raw = await this.generateCompletion(prompt);
            const cleaned = this.cleanJsonResponse(raw);
            const parsed = JSON.parse(cleaned);
            return shared_1.ResponseEvaluationSchema.parse(parsed);
        }
        catch (err) {
            return {
                score: 75,
                suggestedRating: 'good',
                feedback: 'Self-assessed response recorded.',
                missedKeyPoints: [],
            };
        }
    }
}
exports.OllamaClient = OllamaClient;
//# sourceMappingURL=ollama.js.map