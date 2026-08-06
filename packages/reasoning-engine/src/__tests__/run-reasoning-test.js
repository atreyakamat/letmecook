const {
  RootCauseAnalyzer,
  ConfidenceCalibrator,
  KnowledgeTransferDetector,
  ExplainableRecommenderEngine,
} = require('../../dist/index.js');
const assert = require('assert');

console.log('=== Running Knowledge Reasoning Engine Verification Suite ===');

// 1. Root-cause analysis test
const nodes = [
  { title: 'Distributed Consensus (Raft)', masteryScore: 48, prerequisites: ['State Machine Replication'] },
  { title: 'State Machine Replication', masteryScore: 40, prerequisites: ['WAL Log Appending'] },
  { title: 'WAL Log Appending', masteryScore: 85, prerequisites: [] },
];

const diagnosis = RootCauseAnalyzer.diagnoseWeakness('Distributed Consensus (Raft)', nodes);
assert.ok(diagnosis !== null);
assert.strictEqual(diagnosis.rootCauseNode, 'State Machine Replication');
console.log('✔ Test 1 Passed: Root-cause correctly diagnosed as "State Machine Replication" (Mastery: 40%)');

// 2. Confidence Calibration test
const calibration = ConfidenceCalibrator.calibrate('Distributed Consensus (Raft)', 4, 48);
assert.strictEqual(calibration.calibrationState, 'overconfident');
console.log('✔ Test 2 Passed: Overconfidence gap detected (Confidence 4/5 vs 48% Accuracy)');

// 3. Knowledge Transfer Detection test
const transfer = KnowledgeTransferDetector.detectTransfer('Docker Containerization', 92, 'Kubernetes Ingress', 74);
assert.ok(transfer !== null);
assert.strictEqual(transfer.masterySpeedupPercentage, 35);
console.log('✔ Test 3 Passed: Knowledge transfer speedup detected (+35% speedup)');

// 4. Four-Part Explainable Recommendation test
const rec = ExplainableRecommenderEngine.generateRecommendation(
  'Distributed Systems',
  'State Machine Replication',
  0.68,
  ['WAL Log Appending']
);

assert.ok(rec.why.length > 0);
assert.ok(rec.evidence.length >= 3);
assert.ok(rec.contributingConcepts.includes('WAL Log Appending'));
assert.ok(rec.expectedBenefit.length > 0);
console.log('✔ Test 4 Passed: 4-part explainable recommendation generated with citations');

console.log('=== ALL REASONING ENGINE TESTS PASSED SUCCESSFULLY! ===');
