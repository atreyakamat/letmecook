import { Controller, Post, Get, Body, Query, Res } from '@nestjs/common';
import { Response } from 'express';
import {
  TelemetryService,
  ExperimentFramework,
  RecommendationFeedbackEngine,
  TelemetryExporter,
  BenchmarkTracker,
  TelemetryEvent,
} from '@letmecook/analytics';

@Controller('api/analytics')
export class TelemetryController {
  private telemetryService: TelemetryService;
  private experimentFramework: ExperimentFramework;
  private feedbackEngine: RecommendationFeedbackEngine;

  constructor() {
    this.telemetryService = new TelemetryService();
    this.experimentFramework = new ExperimentFramework();
    this.feedbackEngine = new RecommendationFeedbackEngine();
  }

  @Post('telemetry/event')
  public recordEvent(@Body() body: Omit<TelemetryEvent, 'id' | 'timestamp'>) {
    const event = this.telemetryService.recordEvent(body);
    return { success: true, event };
  }

  @Get('experiments')
  public getExperiments() {
    const experiments = this.experimentFramework.getAllExperiments();
    return { success: true, experiments };
  }

  @Post('experiments')
  public createExperiment(@Body() body: any) {
    const exp = this.experimentFramework.createExperiment(body);
    return { success: true, experiment: exp };
  }

  @Post('feedback')
  public recordFeedback(@Body() body: { recommendationId: string; topic: string; action: any }) {
    const record = this.feedbackEngine.recordFeedback(body.recommendationId, body.topic, body.action);
    const metrics = this.feedbackEngine.getAcceptanceMetrics();
    return { success: true, record, metrics };
  }

  @Get('export')
  public exportData(@Query('format') format: string, @Res() res: Response) {
    const events = this.telemetryService.getAllEvents();

    if (format === 'csv') {
      const csv = TelemetryExporter.exportCSV(events);
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="letmecook_telemetry.csv"');
      return res.send(csv);
    }

    const json = TelemetryExporter.exportJSON(events);
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename="letmecook_telemetry.json"');
    return res.send(json);
  }

  @Get('benchmarks')
  public getBenchmarks() {
    const benchmarks = BenchmarkTracker.calculateBenchmarks();
    return { success: true, benchmarks };
  }
}
