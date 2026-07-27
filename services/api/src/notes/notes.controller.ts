import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { NotesService } from './notes.service.js';

@Controller('api/notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Post('ingest')
  async ingestNote(@Body() body: { vaultPath: string; title: string; content: string }) {
    const item = await this.notesService.processAndStoreNote(body.vaultPath, body.title, body.content);
    return { success: true, item };
  }

  @Get()
  async getAllNotes() {
    const items = this.notesService.getAllKnowledgeItems();
    return { count: items.length, items };
  }

  @Get(':id')
  async getNoteById(@Param('id') id: string) {
    const item = this.notesService.getKnowledgeItem(id);
    if (!item) return { error: 'Knowledge item not found' };
    return { item };
  }
}
