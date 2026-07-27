import { KnowledgeItem } from '@letmecook/shared';
import { OllamaClient } from '@letmecook/ai-engine';
export declare class NoteProcessor {
    private ollama;
    private scheduler;
    constructor(ollamaClient?: OllamaClient);
    processNote(noteId: string, vaultPath: string, title: string, content: string): Promise<{
        knowledgeItem: KnowledgeItem;
    }>;
}
//# sourceMappingURL=note-processor.d.ts.map