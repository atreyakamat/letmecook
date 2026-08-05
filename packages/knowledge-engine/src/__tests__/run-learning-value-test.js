const { LearningValueClassifier } = require('../../dist/learning-value.js');
const { DuplicateDetector } = require('../../dist/duplicate-detector.js');
const assert = require('assert');

console.log('=== Running Learning Value & Weighted Duplicate Verification Suite ===');

// 1. Learning Value Evaluation for Temporary Scratchpad
const scratchpadScore = LearningValueClassifier.evaluateHeuristic('Meeting Notes & Scratchpad Todo', 'Buy milk, call team');
assert.strictEqual(scratchpadScore, 15);
assert.strictEqual(LearningValueClassifier.isEligibleCandidate(scratchpadScore, 50), false, 'Scratchpad should not enter FSRS review queue');
console.log(`✔ Test 1 Passed: Low-value scratchpad score = ${scratchpadScore} (Excluded from FSRS)`);

// 2. Learning Value Evaluation for Technical Concept
const technicalScore = LearningValueClassifier.evaluateHeuristic('Raft Consensus Algorithm Architecture', 'Distributed state machine replication details');
assert.ok(technicalScore >= 80, 'Technical note score should be high');
assert.strictEqual(LearningValueClassifier.isEligibleCandidate(technicalScore, 50), true, 'Technical concept should enter FSRS review queue');
console.log(`✔ Test 2 Passed: High-value concept score = ${technicalScore} (Eligible for FSRS)`);

// 3. Weighted Duplicate Detector (0.4 Semantic + 0.3 Title + 0.2 Links + 0.1 Tags)
const detector = new DuplicateDetector();
const match = detector.computeWeightedScore(
  {
    id: 'note-1',
    title: 'Raft Consensus Protocol',
    keywords: ['raft', 'consensus', 'replication', 'leader'],
    outgoingLinks: ['State Machine Replication'],
    tags: ['distributed-systems'],
  },
  {
    id: 'note-2',
    title: 'Raft Consensus Protocol',
    keywords: ['raft', 'consensus', 'replication', 'election'],
    outgoingLinks: ['State Machine Replication'],
    tags: ['distributed-systems'],
  }
);

assert.ok(match !== null, 'Match should be found for duplicate notes');
assert.ok(match.similarityScore >= 0.80, 'Similarity score should exceed 0.80');
assert.strictEqual(match.recommendation, 'separate');
console.log(`✔ Test 3 Passed: Weighted Duplicate Detection score = ${match.similarityScore} (Breakdown: Semantic=${match.breakdown.semanticScore}, Title=${match.breakdown.titleScore}, Links=${match.breakdown.linksScore}, Tags=${match.breakdown.tagsScore})`);

console.log('=== ALL LEARNING VALUE & DUPLICATE TESTS PASSED SUCCESSFULLY! ===');
