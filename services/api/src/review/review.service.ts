import { Injectable } from '@nestjs/common';
import { FSRSScheduler } from '@letmecook/scheduler';
import { OllamaClient } from '@letmecook/ai-engine';
import { Rating, FSRSCard, ActiveRecallQuestion } from '@letmecook/shared';
import { NotesService } from '../notes/notes.service.js';

export interface DueReviewQueueItem {
  question: ActiveRecallQuestion;
  noteTitle: string;
  topic: string;
  learningType: string;
  card: FSRSCard;
}

@Injectable()
export class ReviewService {
  private scheduler: FSRSScheduler;
  private ollama: OllamaClient;
  private cardsMap = new Map<string, FSRSCard>(); // noteId -> FSRSCard

  constructor(private readonly notesService: NotesService) {
    this.scheduler = new FSRSScheduler();
    this.ollama = new OllamaClient();
  }

  public getDueQueue(): DueReviewQueueItem[] {
    const items = this.notesService.getAllKnowledgeItems();
    const queue: DueReviewQueueItem[] = [];
    const now = new Date();

    for (const item of items) {
      let card = this.cardsMap.get(item.id);
      if (!card) {
        card = this.scheduler.createNewCard(now);
        this.cardsMap.set(item.id, card);
      }

      // Check if due or new
      for (const q of item.questions) {
        queue.push({
          question: q,
          noteTitle: item.title,
          topic: item.topic,
          learningType: item.learningType,
          card,
        });
      }
    }

    return queue;
  }

  public async evaluateAttempt(questionId: string, userAttempt: string, expectedAnswer: string, rubric: string[] = []) {
    return await this.ollama.evaluateResponse(questionId, expectedAnswer, rubric, userAttempt);
  }

  public submitRating(noteId: string, rating: Rating) {
    let card = this.cardsMap.get(noteId) || this.scheduler.createNewCard();
    const result = this.scheduler.repeat(card, rating);
    this.cardsMap.set(noteId, result.card);

    // Update KnowledgeItem in NotesService
    const item = this.notesService.getKnowledgeItem(noteId);
    if (item) {
      item.lastReviewedAt = new Date().toISOString();
      item.retentionEstimate = this.scheduler.retrievability(result.card);
    }

    return { success: true, updatedCard: result.card, nextIntervalDays: result.nextIntervalDays };
  }
}
