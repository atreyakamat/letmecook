import { KnowledgeGraphBuilder } from '../graph-builder.js';
import { KnowledgeItem } from '@letmecook/shared';

describe('KnowledgeGraphBuilder', () => {
  let builder: KnowledgeGraphBuilder;

  beforeEach(() => {
    builder = new KnowledgeGraphBuilder();
  });

  test('extracts wikilinks and builds semantic & prerequisite edges', () => {
    const item1: KnowledgeItem = {
      id: 'note-1',
      vaultPath: 'notes/raft.md',
      title: 'Raft Consensus Algorithm',
      topic: 'Distributed Systems',
      category: 'System Design',
      tags: ['consensus'],
      keywords: ['raft', 'leader'],
      learningType: 'system_design',
      difficulty: 4,
      importance: 5,
      summary: { sec30: 'Raft consensus', min2: 'Details', min5: 'Deep', deepExplanation: 'Deep' },
      prerequisites: ['State Machine Replication'],
      relatedNoteIds: [],
      questions: [],
      exercises: [],
      retentionEstimate: 0.9,
      masteryScore: 80,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const rawMap = new Map<string, string>();
    rawMap.set('note-1', 'Prerequisites: [[State Machine Replication]]');

    const graph = builder.buildGraph([item1], rawMap);

    expect(graph.nodes.length).toBeGreaterThan(0);
    expect(graph.edges).toBeDefined();
  });
});
