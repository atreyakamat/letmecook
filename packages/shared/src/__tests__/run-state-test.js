const { KnowledgeStateMachine, InvalidStateTransitionError } = require('../../dist/state-machine.js');
const assert = require('assert');

console.log('=== Running Knowledge State Machine Verification Suite ===');

// 1. Legal Transition Sequence
let state = 'NEW';
state = KnowledgeStateMachine.transition(state, 'PARSED');
assert.strictEqual(state, 'PARSED');

state = KnowledgeStateMachine.transition(state, 'EMBEDDED');
assert.strictEqual(state, 'EMBEDDED');

state = KnowledgeStateMachine.transition(state, 'ANALYZED');
assert.strictEqual(state, 'ANALYZED');

state = KnowledgeStateMachine.transition(state, 'READY');
assert.strictEqual(state, 'READY');

state = KnowledgeStateMachine.transition(state, 'IN_REVIEW');
assert.strictEqual(state, 'IN_REVIEW');

state = KnowledgeStateMachine.transition(state, 'MASTERED');
assert.strictEqual(state, 'MASTERED');

console.log('✔ Test 1 Passed: Legal state lifecycle transition sequence (NEW -> PARSED -> EMBEDDED -> ANALYZED -> READY -> IN_REVIEW -> MASTERED)');

// 2. Illegal Transition Trap
assert.throws(() => {
  KnowledgeStateMachine.transition('NEW', 'MASTERED');
}, InvalidStateTransitionError, 'Should prevent illegal direct transition from NEW to MASTERED');

console.log('✔ Test 2 Passed: Illegal transition trap correctly threw InvalidStateTransitionError');

console.log('=== ALL STATE MACHINE VERIFICATION TESTS PASSED SUCCESSFULLY! ===');
