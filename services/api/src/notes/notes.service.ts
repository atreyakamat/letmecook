import { Injectable } from '@nestjs/common';
import { NoteProcessor } from '@letmecook/knowledge-engine';
import { OllamaClient } from '@letmecook/ai-engine';
import { KnowledgeItem } from '@letmecook/shared';

@Injectable()
export class NotesService {
  private noteProcessor: NoteProcessor;
  // In-memory local store for high speed local-first operations fallback
  private itemsStore = new Map<string, KnowledgeItem>();
  private rawContentStore = new Map<string, string>();

  constructor() {
    const ollama = new OllamaClient();
    this.noteProcessor = new NoteProcessor(ollama);
  }

  public async processAndStoreNote(vaultPath: string, title: string, content: string): Promise<KnowledgeItem> {
    const noteId = `note-${Buffer.from(vaultPath).toString('hex').slice(0, 12)}`;
    
    // Process markdown note through AI & Knowledge Engine
    const { knowledgeItem } = await this.noteProcessor.processNote(noteId, vaultPath, title, content);

    this.itemsStore.set(knowledgeItem.id, knowledgeItem);
    this.rawContentStore.set(knowledgeItem.id, content);

    return knowledgeItem;
  }

  public getAllKnowledgeItems(): KnowledgeItem[] {
    return Array.from(this.itemsStore.values());
  }

  public getKnowledgeItem(id: string): KnowledgeItem | undefined {
    return this.itemsStore.get(id);
  }

  public getRawContentsMap(): Map<string, string> {
    return this.rawContentStore;
  }
}
