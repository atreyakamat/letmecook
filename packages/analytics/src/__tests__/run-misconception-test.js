const { MisconceptionTracker } = require('../../dist/misconception-tracker.js');
const assert = require('assert');

console.log('=== Running Misconception Tracker Verification Suite ===');

// 1. Analyze Redis Pub/Sub vs Streams confusion
const result = MisconceptionTracker.analyzeExplanation(
  'Redis Architecture',
  'I use Pub/Sub because consumer groups handle persistent messages.',
  'Redis Streams'
);

assert.ok(result !== null);
assert.strictEqual(result.confusedConcepts[0], 'Redis Pub/Sub');
assert.strictEqual(result.confusedConcepts[1], 'Redis Streams');
console.log('✔ Test Passed: Detected Pub/Sub vs Streams confusion correctly');

console.log('=== ALL MISCONCEPTION TRACKER TESTS PASSED SUCCESSFULLY! ===');
