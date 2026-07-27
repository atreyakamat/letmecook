import { Module } from '@nestjs/common';
import { NotesController } from './notes/notes.controller.js';
import { NotesService } from './notes/notes.service.js';
import { ReviewController } from './review/review.controller.js';
import { ReviewService } from './review/review.service.js';
import { GraphController } from './graph/graph.controller.js';
import { AnalyticsController } from './analytics/analytics.controller.js';

@Module({
  imports: [],
  controllers: [NotesController, ReviewController, GraphController, AnalyticsController],
  providers: [NotesService, ReviewService],
})
export class AppModule {}
