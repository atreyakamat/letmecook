import { Controller, Get, Query } from '@nestjs/common';
import { ReasoningService } from './reasoning.service';

@Controller('api/reasoning')
export class ReasoningController {
  constructor(private reasoningService: ReasoningService) {}

  @Get('analyze')
  public analyze() {
    const data = this.reasoningService.analyzeReasoning();
    return { success: true, ...data };
  }

  @Get('recommendations')
  public getRecommendations() {
    const recommendations = this.reasoningService.getExplainableRecommendations();
    return { success: true, recommendations };
  }

  @Get('report')
  public getMonthlyReport(@Query('month') month: string) {
    const report = this.reasoningService.getMonthlyProgressReport(month);
    return { success: true, report };
  }
}
