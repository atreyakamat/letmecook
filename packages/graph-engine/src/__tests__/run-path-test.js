const { LearningPathEngine } = require('../../dist/learning-path.js');
const assert = require('assert');

console.log('=== Running Dynamic Learning Path Verification Suite ===');

const goal = {
  id: 'goal-backend',
  name: 'Become Backend Engineer',
  targetTopics: ['Backend Systems'],
  requiredConcepts: ['Distributed Consensus', 'Docker Networking', 'Kubernetes Services'],
};

const indexedItems = [
  {
    id: 'note-1',
    title: 'Distributed Consensus',
    topic: 'Distributed Systems',
    masteryScore: 90,
    prerequisites: [],
  },
  {
    id: 'note-2',
    title: 'Docker Networking',
    topic: 'Containers',
    masteryScore: 50,
    prerequisites: [],
  },
];

const path = LearningPathEngine.generatePath(goal, indexedItems);

assert.strictEqual(path.completionPercentage, 33);
assert.strictEqual(path.masteredCount, 1);
assert.strictEqual(path.remainingCount, 2);
assert.strictEqual(path.steps[0].status, 'mastered');
assert.strictEqual(path.steps[1].status, 'ready_to_learn');

console.log('✔ Test Passed: Dynamic Learning Path completion = 33% (Mastered: 1, Remaining: 2)');
console.log('=== ALL LEARNING PATH TESTS PASSED SUCCESSFULLY! ===');
