import { FSRSScheduler } from './scheduler/src/fsrs.js';
import { Rating, State, KnowledgeItem } from './shared/src/index.js';
import { OllamaClient } from './ai-engine/src/ollama.js';
import { NoteProcessor } from './knowledge-engine/src/note-processor.js';
import { KnowledgeGraphBuilder } from './graph-engine/src/graph-builder.js';
import { ResponseEvaluator } from './review-engine/src/evaluator.js';
import { AnalyticsCalculator } from './analytics/src/analytics-calculator.js';
import { AICoachEngine } from './analytics/src/coach-engine.js';
import { cosineSimilarity, generateDeterministicEmbedding, EmbeddingService } from './embeddings/src/index.js';

async function runTestSuite() {
  console.log('===========================================================');
  console.log('🚀 Running letmecook Memory Operating System Test Suite');
  console.log('===========================================================');

  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, testName: string) {
    if (condition) {
      console.log(` ✅ PASS: ${testName}`);
      passed++;
    } else {
      console.error(` ❌ FAIL: ${testName}`);
      failed++;
    }
  }

  // 1. Scheduler Test
  console.log('\n--- 1. Scheduler Engine (FSRS-4.5) ---');
  const scheduler = new FSRSScheduler();
  const card = scheduler.createNewCard();
  assert(card.state === State.New, 'Initial card state is State.New');
  
  const repeatRes = scheduler.repeat(card, Rating.Good);
  assert(repeatRes.card.state === State.Review, 'First recall rating GOOD transitions card to State.Review');
  assert(repeatRes.card.stability > 0, 'Card stability increases after successful recall');

  // 2. AI Engine & Note Processor Test
  console.log('\n--- 2. AI Engine & Knowledge Note Processor ---');
  const noteProcessor = new NoteProcessor(new OllamaClient());
  const procRes = await noteProcessor.processNote(
    'note-raft-1',
    'notes/raft.md',
    'Raft Consensus Algorithm',
    '# Raft\nRaft is a consensus algorithm for replicated state machines.'
  );
  assert(procRes.knowledgeItem.title === 'Raft Consensus Algorithm', 'Extracted knowledge item title matches');
  assert(procRes.knowledgeItem.questions.length > 0, 'Generated active recall questions list');

  // 3. Knowledge Graph Engine Test
  console.log('\n--- 3. Knowledge Graph Engine ---');
  const graphBuilder = new KnowledgeGraphBuilder();
  const rawMap = new Map<string, string>();
  rawMap.set(procRes.knowledgeItem.id, 'Prerequisites: [[State Machine Replication]]');
  const graph = graphBuilder.buildGraph([procRes.knowledgeItem], rawMap);
  assert(graph.nodes.length >= 1, 'Graph contains knowledge nodes');

  // 4. Active Recall Evaluator Test
  console.log('\n--- 4. Active Recall Response Evaluator ---');
  const evaluator = new ResponseEvaluator();
  const evalRes = await evaluator.evaluateAttempt({
    questionId: 'q-1',
    questionType: 'short_answer',
    userAttempt: 'Bridge mode creates isolated network namespace. Host mode shares host network stack directly.',
    expectedAnswer: 'Bridge mode creates isolated network namespace with NAT. Host mode shares host network stack.',
    rubric: ['Network namespace isolation', 'Shared host stack'],
  });
  assert(evalRes.score >= 70, 'Evaluates recall attempt with score >= 70%');
  assert(evalRes.suggestedRating === 'good' || evalRes.suggestedRating === 'easy', 'Suggests FSRS rating for recall accuracy');

  // 5. Analytics & AI Coach Test
  console.log('\n--- 5. Analytics & AI Mentor Coach ---');
  const calc = new AnalyticsCalculator();
  const summary = calc.calculateSummary([procRes.knowledgeItem]);
  assert(summary.totalItems === 1, 'Summary calculates total items correctly');

  const coach = new AICoachEngine();
  const advice = coach.generateAdvice([procRes.knowledgeItem]);
  assert(advice.length > 0, 'AI Mentor generates proactive learning guidance');

  // 6. Embedding & Similarity Vector Test
  console.log('\n--- 6. Embeddings & Vector Search Engine ---');
  const vec1 = [1, 0, 0];
  const vec2 = [1, 0, 0];
  assert(cosineSimilarity(vec1, vec2) === 1, 'Cosine similarity for identical vectors is 1.0');
  
  const embService = new EmbeddingService();
  await embService.generateEmbedding('note-1', 'Docker Container Isolation Networking Bridge Host');
  const dupResult = embService.detectDuplicate('Docker Networking', 'Docker Container Isolation Networking Bridge Host');
  assert(dupResult.isDuplicate === true, 'Detects duplicate note with high confidence');

  console.log('\n===========================================================');
  console.log(`✨ TEST SUITE SUMMARY: ${passed} Passed, ${failed} Failed`);
  console.log('===========================================================');

  if (failed > 0) process.exit(1);
}

runTestSuite().catch((err) => {
  console.error('Test Suite Failed:', err);
  process.exit(1);
});
