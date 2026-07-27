import { NoteProcessor } from '../note-processor.js';
import { OllamaClient } from '@letmecook/ai-engine';

describe('NoteProcessor Engine', () => {
  let noteProcessor: NoteProcessor;

  beforeEach(() => {
    noteProcessor = new NoteProcessor(new OllamaClient());
  });

  test('converts raw markdown into a KnowledgeItem domain model', async () => {
    const vaultPath = 'notes/raft.md';
    const title = 'Raft Consensus Algorithm';
    const content = '# Raft\nRaft manages replicated logs across distributed clusters.';

    const result = await noteProcessor.processNote('note-1', vaultPath, title, content);
    expect(result.knowledgeItem).toBeDefined();
    expect(result.knowledgeItem.title).toBe(title);
    expect(result.knowledgeItem.vaultPath).toBe(vaultPath);
    expect(result.knowledgeItem.questions.length).toBeGreaterThan(0);
  });
});
