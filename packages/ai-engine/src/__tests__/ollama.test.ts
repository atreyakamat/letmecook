import { OllamaClient } from '../ollama.js';

describe('Ollama AI Engine', () => {
  let client: OllamaClient;

  beforeEach(() => {
    client = new OllamaClient();
  });

  test('extracts structured JSON analysis for sample markdown note', async () => {
    const sampleMarkdown = `
# Raft Consensus Algorithm
Raft is a consensus algorithm designed for manage a replicated log.
Prerequisites: [[State Machine Replication]], [[RPC Protocols]]
    `;

    const analysis = await client.analyzeNote('raft-consensus.md', sampleMarkdown);
    expect(analysis).toBeDefined();
    expect(analysis.topic).toBeDefined();
    expect(analysis.activeRecallQuestions.length).toBeGreaterThan(0);
  });
});
