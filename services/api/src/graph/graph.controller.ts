import { Controller, Get } from '@nestjs/common';
import { NotesService } from '../notes/notes.service.js';
import { KnowledgeGraphBuilder } from '@letmecook/graph-engine';

@Controller('api/graph')
export class GraphController {
  private graphBuilder: KnowledgeGraphBuilder;

  constructor(private readonly notesService: NotesService) {
    this.graphBuilder = new KnowledgeGraphBuilder();
  }

  @Get()
  getKnowledgeGraph() {
    const items = this.notesService.getAllKnowledgeItems();
    const rawMap = this.notesService.getRawContentsMap();
    const graphData = this.graphBuilder.buildGraph(items, rawMap);
    return { success: true, graph: graphData };
  }
}
