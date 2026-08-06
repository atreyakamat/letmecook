import { Module } from '@nestjs/common';
import { NotesController } from './notes/notes.controller';
import { NotesService } from './notes/notes.service';
import { ReviewController } from './review/review.controller';
import { ReviewService } from './review/review.service';
import { GraphController } from './graph/graph.controller';
import { AnalyticsController } from './analytics/analytics.controller';
import { VaultController } from './vault/vault.controller';
import { VaultService } from './vault/vault.service';
import { CoachController } from './coach/coach.controller';
import { CoachService } from './coach/coach.service';
import { FeynmanController } from './review/feynman.controller';
import { TutorController } from './coach/tutor.controller';
import { TutorService } from './coach/tutor.service';
import { ConnectorsController } from './connectors/connectors.controller';
import { ConnectorsService } from './connectors/connectors.service';
import { SocraticController } from './review/socratic.controller';
import { ReasoningController } from './reasoning/reasoning.controller';
import { ReasoningService } from './reasoning/reasoning.service';
import { NvidiaController } from './ai/nvidia.controller';
import { TelemetryController } from './analytics/telemetry.controller';

@Module({
  imports: [],
  controllers: [
    NotesController,
    ReviewController,
    GraphController,
    AnalyticsController,
    VaultController,
    CoachController,
    FeynmanController,
    TutorController,
    ConnectorsController,
    SocraticController,
    ReasoningController,
    NvidiaController,
    TelemetryController,
  ],
  providers: [
    NotesService,
    ReviewService,
    VaultService,
    CoachService,
    TutorService,
    ConnectorsService,
    ReasoningService,
  ],
})
export class AppModule {}
