import { AnalyticsCalculator } from '../analytics-calculator.js';
import { AICoachEngine } from '../coach-engine.js';
import { KnowledgeItem } from '@letmecook/shared';

describe('Analytics & AI Coach Engine', () => {
  const mockItems: KnowledgeItem[] = [
    {
      id: 'note-1',
      vaultPath: 'notes/docker.md',
      title: 'Docker Container Networking',
      topic: 'DevOps & Infrastructure',
      category: 'Infrastructure',
      tags: ['docker'],
      keywords: ['bridge'],
      learningType: 'programming',
      difficulty: 3,
      importance: 4,
      summary: { sec30: 'Docker', min2: '', min5: '', deepExplanation: '' },
      prerequisites: [],
      relatedNoteIds: [],
      questions: [],
      exercises: [],
      retentionEstimate: 0.62,
      masteryScore: 35,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  test('calculates summary statistics correctly', () => {
    const calc = new AnalyticsCalculator();
    const summary = calc.calculateSummary(mockItems);

    expect(summary.totalItems).toBe(1);
    expect(summary.avgMastery).toBe(35);
    expect(summary.weakConcepts.length).toBe(1);
  });

  test('generates proactive mentor advice for weak topics', () => {
    const coach = new AICoachEngine();
    const advice = coach.generateAdvice(mockItems);

    expect(advice.length).toBeGreaterThan(0);
    expect(advice.some((a) => a.type === 'warning')).toBe(true);
  });
});
