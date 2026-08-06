const { ContextWindowBuilder, ContextTutorEngine } = require('../../dist/index.js');
const assert = require('assert');

console.log('=== Running Context-Aware AI Study Engine Verification Suite ===');

// Sample KnowledgeItem for testing
const sampleItem = {
  id: 'note-raft',
  documentId: 'doc-raft',
  vaultPath: '/vault/Raft.md',
  title: 'Raft Consensus Protocol',
  topic: 'Distributed Systems',
  category: 'System Architecture',
  tags: ['distributed', 'consensus'],
  keywords: ['raft', 'leader election'],
  learningType: 'concept',
  difficulty: 4,
  importance: 5,
  learningValue: 88,
  state: 'READY',
  summary: { sec30: 'Raft manages replicated logs', min2: '', min5: '', deepExplanation: 'Raft uses leader election' },
  prerequisites: ['State Machine Replication'],
  relatedNoteIds: ['note-paxos'],
  questions: [],
  exercises: [],
  retentionEstimate: 0.78,
  masteryScore: 45,
  aiMetadata: { model: 'llama-3', provider: 'ollama', promptVersion: 'v1', generatedAt: '2026-08-01', confidence: 0.9 },
  createdAt: '2026-08-01',
  updatedAt: '2026-08-01',
};

const allItems = [
  sampleItem,
  { ...sampleItem, id: 'note-paxos', title: 'Paxos Protocol' },
];

// 1. ContextWindowBuilder Test
const contextPkg = ContextWindowBuilder.buildContextPackage(sampleItem, allItems, ['Split Vote Confusion']);
assert.strictEqual(contextPkg.currentItem.title, 'Raft Consensus Protocol');
assert.ok(contextPkg.retrievedDocumentIds.includes('note-raft'));
assert.strictEqual(contextPkg.previousMisconceptions[0], 'Split Vote Confusion');
console.log('✔ Test 1 Passed: ContextWindowBuilder retrieved item, prerequisites, and misconceptions correctly');

// 2. Adaptive Explanation Depth Test
assert.strictEqual(ContextTutorEngine.determineDepth(30), 'Beginner');
assert.strictEqual(ContextTutorEngine.determineDepth(55), 'Intermediate');
assert.strictEqual(ContextTutorEngine.determineDepth(80), 'Advanced');
assert.strictEqual(ContextTutorEngine.determineDepth(95), 'Expert');
console.log('✔ Test 2 Passed: Adaptive Explanation Depth thresholds verified (Beginner -> Expert)');

// 3. ContextTutorEngine Grounded Response Test
const engine = new ContextTutorEngine();
engine.generateGroundedResponse('How does Raft handle node crashes?', contextPkg).then(response => {
  assert.ok(response.answer.length > 0);
  assert.strictEqual(response.explanationDepth, 'Intermediate');
  assert.strictEqual(response.promptVersion, 'v14.0.0-context-grounded');
  console.log('✔ Test 3 Passed: Grounded AI response generated with prompt versioning & adaptive depth');
  console.log('=== ALL CONTEXT ENGINE TESTS PASSED SUCCESSFULLY! ===');
});
