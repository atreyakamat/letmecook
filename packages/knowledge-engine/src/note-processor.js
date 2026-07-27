"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoteProcessor = void 0;
const ai_engine_1 = require("@letmecook/ai-engine");
const scheduler_1 = require("@letmecook/scheduler");
const mastery_1 = require("./mastery");
class NoteProcessor {
    ollama;
    scheduler;
    constructor(ollamaClient) {
        this.ollama = ollamaClient || new ai_engine_1.OllamaClient();
        this.scheduler = new scheduler_1.FSRSScheduler();
    }
    async processNote(noteId, vaultPath, title, content) {
        const now = new Date().toISOString();
        const metadata = await this.ollama.analyzeNote(title, content);
        const recallMaterial = await this.ollama.generateRecallMaterial(title, content, metadata.learningType);
        const questions = (recallMaterial.questions || []).map((q, idx) => ({
            id: `${noteId}-q-${idx + 1}`,
            noteId,
            type: q.type,
            difficulty: q.difficulty,
            prompt: q.prompt,
            hint: q.hint,
            expectedAnswer: q.expectedAnswer,
            starterCode: q.starterCode,
            rubric: q.rubric,
            createdAt: now,
        }));
        const newCard = this.scheduler.createNewCard();
        const masteryScore = (0, mastery_1.calculateMasteryScore)(newCard);
        const knowledgeItem = {
            id: noteId,
            vaultPath,
            title: metadata.title || title,
            topic: metadata.topic,
            category: metadata.category,
            tags: metadata.tags,
            keywords: metadata.keywords,
            learningType: metadata.learningType,
            difficulty: metadata.difficulty,
            importance: metadata.importance,
            summary: metadata.summary,
            prerequisites: metadata.prerequisites,
            relatedNoteIds: metadata.relatedConcepts,
            questions,
            exercises: (recallMaterial.practicalExercises || []).map((ex, idx) => ({
                id: `${noteId}-ex-${idx + 1}`,
                noteId,
                title: ex.title,
                type: ex.type,
                description: ex.description,
                initialCodeOrDiagram: ex.initialCodeOrDiagram,
                solutionOrReference: ex.solutionOrReference,
            })),
            retentionEstimate: 1.0,
            masteryScore,
            createdAt: now,
            updatedAt: now,
        };
        return { knowledgeItem };
    }
}
exports.NoteProcessor = NoteProcessor;
//# sourceMappingURL=note-processor.js.map