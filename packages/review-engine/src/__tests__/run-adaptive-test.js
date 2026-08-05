const { AdaptiveReviewStrategyEngine } = require('../../dist/adaptive-strategy.js');
const assert = require('assert');

console.log('=== Running Adaptive Review Strategy Verification Suite ===');

// 1. Programming Format Recommendation
const progRec = AdaptiveReviewStrategyEngine.recommendFormat('programming', 'Binary Search Algorithm');
assert.strictEqual(progRec.primaryFormat, 'code_exercise');
console.log('✔ Test 1 Passed: Programming format mapped to code_exercise');

// 2. System Design Format Recommendation
const designRec = AdaptiveReviewStrategyEngine.recommendFormat('system_design', 'Docker Overlay Networking');
assert.strictEqual(designRec.primaryFormat, 'whiteboard_architecture');
console.log('✔ Test 2 Passed: System design format mapped to whiteboard_architecture');

// 3. Concept Format Recommendation
const conceptRec = AdaptiveReviewStrategyEngine.recommendFormat('concept', 'Raft Consensus Protocol');
assert.strictEqual(conceptRec.primaryFormat, 'feynman_explain');
console.log('✔ Test 3 Passed: Conceptual format mapped to feynman_explain');

console.log('=== ALL ADAPTIVE STRATEGY TESTS PASSED SUCCESSFULLY! ===');
