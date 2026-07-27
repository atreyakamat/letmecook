import { NoteAnalysisOutput, RecallMaterialOutput, ResponseEvaluationOutput } from '@letmecook/shared';
export interface OllamaConfig {
    baseUrl: string;
    model: string;
}
export declare class OllamaClient {
    private baseUrl;
    private model;
    constructor(config?: Partial<OllamaConfig>);
    private cleanJsonResponse;
    generateCompletion(prompt: string, systemPrompt?: string): Promise<string>;
    analyzeNote(title: string, content: string): Promise<NoteAnalysisOutput>;
    generateRecallMaterial(title: string, content: string, learningType: string): Promise<RecallMaterialOutput>;
    evaluateResponse(question: string, expectedAnswer: string, rubric: string[], userAttempt: string): Promise<ResponseEvaluationOutput>;
}
//# sourceMappingURL=ollama.d.ts.map