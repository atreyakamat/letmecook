import { CoachAdvice, KnowledgeItem } from '@letmecook/shared';

export class AICoachEngine {
  public generateAdvice(items: KnowledgeItem[]): CoachAdvice[] {
    const adviceList: CoachAdvice[] = [];

    if (items.length === 0) {
      adviceList.push({
        id: 'advice-welcome',
        type: 'info',
        title: 'Memory OS Initialized',
        message: 'Add markdown notes to your Obsidian vault to begin building your knowledge graph.',
        actionLabel: 'Add Note',
        createdAt: new Date().toISOString(),
      });
      return adviceList;
    }

    // 1. Check for weak concepts
    const weakItems = items.filter((item) => item.masteryScore < 60 || item.retentionEstimate < 0.7);
    if (weakItems.length > 0) {
      const topWeak = weakItems[0];
      adviceList.push({
        id: `advice-weak-${topWeak.id}`,
        type: 'warning',
        title: `Retention Decreasing: ${topWeak.topic}`,
        message: `Your recall accuracy for "${topWeak.title}" is dropping (${Math.round(topWeak.retentionEstimate * 100)}%). Review this note today to solidify retention.`,
        targetTopic: topWeak.topic,
        targetItemIds: [topWeak.id],
        actionLabel: 'Review Concept',
        createdAt: new Date().toISOString(),
      });
    }

    // 2. Check for mastered concepts
    const masteredItems = items.filter((item) => item.masteryScore >= 85);
    if (masteredItems.length > 0) {
      const topMastered = masteredItems[0];
      adviceList.push({
        id: `advice-mastered-${topMastered.id}`,
        type: 'celebration',
        title: `Mastery Achieved: ${topMastered.topic}`,
        message: `Outstanding! You have mastered "${topMastered.title}" with an 85%+ mastery score. Spaced repetition interval expanded.`,
        targetTopic: topMastered.topic,
        targetItemIds: [topMastered.id],
        createdAt: new Date().toISOString(),
      });
    }

    // 3. Prerequisite & Progression recommendations
    const hasDocker = items.some((i) => i.title.toLowerCase().includes('docker') || i.topic.toLowerCase().includes('devops'));
    if (hasDocker) {
      adviceList.push({
        id: 'advice-progression-k8s',
        type: 'recommendation',
        title: 'Ready for Kubernetes Architecture',
        message: 'With Docker Container Networking mastered, you have satisfied the prerequisites for Container Orchestration & Kubernetes.',
        targetTopic: 'DevOps & Infrastructure',
        actionLabel: 'Explore Next Topic',
        createdAt: new Date().toISOString(),
      });
    }

    return adviceList;
  }
}
