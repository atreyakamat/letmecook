const { ForgettingPredictor } = require('../../dist/forgetting-predictor.js');
const assert = require('assert');

console.log('=== Running Forgetting Predictor Verification Suite ===');

// 1. Calculate retrievability for stability = 10 days, elapsed = 0
const r0 = ForgettingPredictor.calculateRetrievability(0, 10);
assert.strictEqual(r0, 1.0);

// 2. Predict decay over 30 days for stability = 5 days, last reviewed 10 days ago
const lastReview = new Date(Date.now() - 10 * 24 * 3600 * 1000);
const prediction = ForgettingPredictor.predictDecay('note-1', 'Raft Protocol', 'Distributed Systems', lastReview, 5);

assert.ok(prediction.currentRetrievability < 0.90);
assert.ok(prediction.retrievabilityIn30Days < prediction.currentRetrievability);
assert.ok(['moderate', 'high', 'critical'].includes(prediction.forgettingRisk));

console.log('✔ Test Passed: Forgetting prediction current R =', prediction.currentRetrievability, ', Risk =', prediction.forgettingRisk);
console.log('=== ALL FORGETTING PREDICTOR TESTS PASSED SUCCESSFULLY! ===');
