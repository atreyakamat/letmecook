import { Controller, Get } from '@nestjs/common';
import { NotesService } from '../notes/notes.service.js';

@Controller('api/analytics')
export class AnalyticsController {
  constructor(private readonly notesService: NotesService) {}

  @Get('summary')
  getAnalyticsSummary() {
    const items = this.notesService.getAllKnowledgeItems();
    const totalNotes = items.length;

    let totalMastery = 0;
    let totalRetention = 0;

    const weakTopics: string[] = [];
    const masteredTopics: string[] = [];

    for (const item of items) {
      totalMastery += item.masteryScore;
      totalRetention += item.retentionEstimate;

      if (item.masteryScore < 40) {
        if (!weakTopics.includes(item.topic)) weakTopics.push(item.topic);
      } else if (item.masteryScore >= 80) {
        if (!masteredTopics.includes(item.topic)) masteredTopics.push(item.topic);
      }
    }

    const avgMastery = totalNotes > 0 ? Math.round(totalMastery / totalNotes) : 0;
    const avgRetention = totalNotes > 0 ? Number((totalRetention / totalNotes).toFixed(2)) : 1.0;

    return {
      success: true,
      stats: {
        totalNotes,
        averageMastery: avgMastery,
        averageRetention: avgRetention,
        weakTopics,
        masteredTopics,
        dueTodayCount: items.filter(i => (i.retentionEstimate || 1) < 0.9).length,
      },
      aiCoachTips: [
        totalNotes === 0
          ? 'Add your first Obsidian note to initialize your AI Memory Operating System.'
          : weakTopics.length > 0
          ? `Focus on reviewing concepts in ${weakTopics.join(', ')} today.`
          : 'Great progress! Your retention across all topics is optimal.',
      ],
    };
  }
}
