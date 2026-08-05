const { SocraticTutorEngine } = require('../../dist/socratic-tutor.js');
const assert = require('assert');

console.log('=== Running Socratic Tutor Engine Verification Suite ===');

// 1. Evaluate Turn 1 with valid terms
const turn1 = SocraticTutorEngine.evaluateTurn({
  topic: 'Distributed Consensus',
  expectedConcept: 'Raft Leader Election',
  userAttempt: 'Raft uses randomized election timeouts for leader election and term numbers.',
  currentTurnCount: 0,
  personalityType: 'senior_engineer',
});

assert.strictEqual(turn1.stage, 'followup_question');
assert.ok(turn1.tutorResponse.includes('[Senior Systems Engineer]'));
console.log('✔ Test 1 Passed: Turn 1 generated Socratic follow-up question');

// 2. Evaluate Turn 2 completion
const turn2 = SocraticTutorEngine.evaluateTurn({
  topic: 'Distributed Consensus',
  expectedConcept: 'Raft Leader Election',
  userAttempt: 'If two candidates split votes, the election times out and a new randomized term begins.',
  currentTurnCount: 1,
  personalityType: 'senior_engineer',
});

assert.strictEqual(turn2.stage, 'mastery_achieved');
console.log('✔ Test 2 Passed: Turn 2 confirmed mastery and updated score');

console.log('=== ALL SOCRATIC TUTOR TESTS PASSED SUCCESSFULLY! ===');
