import { KnowledgeItem, ActiveRecallQuestion, KnowledgeStateMachine } from '@letmecook/shared';
import { OllamaClient } from '@letmecook/ai-engine';
import { FSRSScheduler } from '@letmecook/scheduler';
import { calculateMasteryScore } from './mastery';

export class NoteProcessor {
  private ollama: OllamaClient;
  private scheduler: FSRSScheduler;

  constructor(ollamaClient?: OllamaClient) {
    this.ollama = ollamaClient || new OllamaClient();
    this.scheduler = new FSRSScheduler();
  }

  public async processNote(
    noteId: string,
    vaultPath: string,
    title: string,
    content: string
  ): Promise<{ knowledgeItem: KnowledgeItem }> {
    const now = new Date().toISOString();

    const metadata = await this.ollama.analyzeNote(title, content);
    const recallMaterial = await this.ollama.generateRecallMaterial(title, content, metadata.learningType);

    const questions: ActiveRecallQuestion[] = (recallMaterial.questions || []).map((q: any, idx: number) => ({
      id: `${noteId}-q-${idx + 1}`,
      noteId,
      type: q.type as any,
      difficulty: q.difficulty as any,
      prompt: q.prompt,
      hint: q.hint,
      expectedAnswer: q.expectedAnswer,
      starterCode: q.starterCode,
      rubric: q.rubric,
      createdAt: now,
    }));

    const newCard = this.scheduler.createNewCard();
    const masteryScore = calculateMasteryScore(newCard);

    const knowledgeItem: KnowledgeItem = {
      id: noteId,
      documentId: `doc-${noteId}`,
      vaultPath,
      title: metadata.title || title,
      topic: metadata.topic,
      category: metadata.category,
      tags: metadata.tags,
      keywords: metadata.keywords,
      learningType: metadata.learningType as any,
      difficulty: metadata.difficulty as any,
      importance: metadata.importance as any,
      learningValue: metadata.learningValue || 75,
      state: 'READY',
      summary: metadata.summary,
      prerequisites: metadata.prerequisites,
      relatedNoteIds: metadata.relatedConcepts,
      questions,
      exercises: (recallMaterial.practicalExercises || []).map((ex: any, idx: number) => ({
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
      aiMetadata: {
        model: 'qwen2.5',
        provider: 'ollama',
        promptVersion: 'v4',
        generatedAt: now,
        confidence: 0.92,
      },
      createdAt: now,
      updatedAt: now,
    };

    return { knowledgeItem };
  }
}
