const { GapDetector } = require('../../dist/gap-detector.js');
const assert = require('assert');

console.log('=== Running Knowledge Gap Detector Verification Suite ===');

const knowledgeItems = [
  {
    id: 'note-1',
    title: 'Raft Consensus Algorithm',
    prerequisites: ['State Machine Replication', 'Leader Election', 'Log Replication'],
  },
  {
    id: 'note-2',
    title: 'Leader Election',
    prerequisites: [],
  },
];

const gaps = GapDetector.detectGaps(knowledgeItems);

assert.ok(gaps.length >= 2, 'Should detect missing prerequisite concepts');
const smrGap = gaps.find(g => g.missingConcept === 'State Machine Replication');
assert.ok(smrGap !== undefined, 'Should detect State Machine Replication gap');
assert.strictEqual(smrGap.prerequisiteFor.includes('Raft Consensus Algorithm'), true);

console.log('✔ Test Passed: Detected Missing Prerequisites Count =', gaps.length);
console.log('  Detected Gap:', smrGap.missingConcept, '-> Recommended Action:', smrGap.recommendedAction);
console.log('=== ALL GAP DETECTOR TESTS PASSED SUCCESSFULLY! ===');
