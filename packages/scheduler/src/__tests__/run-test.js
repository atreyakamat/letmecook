const { FSRSScheduler } = require('../../dist/fsrs.js');
const { Rating, State } = require('../../../shared/dist/index.js');
const assert = require('assert');

console.log('=== Running FSRS-4.5 Engine Verification Suite ===');

const scheduler = new FSRSScheduler();

// Test 1: New card creation
const card = scheduler.createNewCard();
assert.strictEqual(card.state, State.New, 'Card state should be New');
assert.strictEqual(card.reps, 0, 'Card reps should be 0');
assert.strictEqual(card.lapses, 0, 'Card lapses should be 0');
console.log('✔ Test 1 Passed: New card initialized with state New');

// Test 2: Rating Good transitions card to Review state with stability
const goodReview = scheduler.repeat(card, Rating.Good);
assert.strictEqual(goodReview.card.state, State.Review, 'Card state should be Review');
assert.strictEqual(goodReview.card.reps, 1, 'Card reps should be 1');
assert.ok(goodReview.card.stability > 0, 'Stability should be greater than 0');
assert.ok(goodReview.nextIntervalDays >= 1, 'Next interval should be >= 1 day');
console.log(`✔ Test 2 Passed: Good rating scheduled card for ${goodReview.nextIntervalDays} days (Stability: ${goodReview.card.stability})`);

// Test 3: Rating Again triggers lapse
const lapseReview = scheduler.repeat(goodReview.card, Rating.Again);
assert.strictEqual(lapseReview.card.state, State.Relearning, 'Card state should be Relearning');
assert.strictEqual(lapseReview.card.lapses, 1, 'Lapses count should increment to 1');
console.log(`✔ Test 3 Passed: Again rating triggered lapse and relearning state`);

console.log('=== ALL FSRS-4.5 ENGINE VERIFICATION TESTS PASSED SUCCESSFULLY! ===');
