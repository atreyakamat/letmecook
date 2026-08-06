const { execSync } = require('child_process');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

const testCategories = [
  {
    name: '🛡️ Repository Safeguards',
    suites: [
      { name: 'Tailwind Theme Token Safeguard', path: 'packages/shared/src/__tests__/run-theme-token-check.js' },
      { name: 'Production Audit & Reliability Safeguard', path: 'packages/shared/src/__tests__/run-production-audit-test.js' },
      { name: 'UX & Navigation Integrity Safeguard', path: 'packages/shared/src/__tests__/run-ux-audit-test.js' },
    ],
  },
  {
    name: '⚡ Core Domain & State Engines',
    suites: [
      { name: 'Knowledge State Machine Lifecycle', path: 'packages/shared/src/__tests__/run-state-test.js' },
      { name: 'Learning Value & Duplicate Classifier', path: 'packages/knowledge-engine/src/__tests__/run-learning-value-test.js' },
      { name: 'Adaptive Review Strategy Router', path: 'packages/review-engine/src/__tests__/run-adaptive-test.js' },
      { name: 'Socratic Tutor Engine', path: 'packages/review-engine/src/__tests__/run-socratic-test.js' },
      { name: 'Dynamic Learning Path Optimizer', path: 'packages/graph-engine/src/__tests__/run-path-test.js' },
      { name: 'Autonomous Learning Operating System', path: 'packages/scheduler/src/__tests__/run-autonomous-test.js' },
    ],
  },
  {
    name: '🧠 Analytics & Reasoning Engines',
    suites: [
      { name: 'Memory Forgetting Predictor', path: 'packages/analytics/src/__tests__/run-forgetting-test.js' },
      { name: 'Misconception Tracker', path: 'packages/analytics/src/__tests__/run-misconception-test.js' },
      { name: 'Knowledge Reasoning Engine', path: 'packages/reasoning-engine/src/__tests__/run-reasoning-test.js' },
      { name: 'Learning Telemetry & Research Suite', path: 'packages/analytics/src/__tests__/run-telemetry-test.js' },
      { name: 'Scientific Learning Effectiveness Evaluation', path: 'packages/analytics/src/__tests__/run-evaluation-test.js' },
    ],
  },
  {
    name: '🤖 AI & Cloud Integrations',
    suites: [
      { name: 'NVIDIA NIM API & AIRegistry Provider', path: 'packages/ai-engine/src/__tests__/run-nvidia-test.js' },
      { name: 'Context-Aware AI Study Engine', path: 'packages/ai-engine/src/__tests__/run-context-engine-test.js' },
    ],
  },
];

console.log('\n============================================================');
console.log('🚀 Running letmecook Master Test Runner & Safeguard Suite');
console.log('============================================================\n');

const startTime = Date.now();
let totalSuitesPassed = 0;
let totalSuitesFailed = 0;
const resultsSummary = [];

for (const category of testCategories) {
  console.log(`\n--- ${category.name} ---`);
  for (const suite of category.suites) {
    const suiteStartTime = Date.now();
    try {
      const fullPath = path.join(rootDir, suite.path);
      execSync(`node "${fullPath}"`, { stdio: 'inherit', cwd: rootDir });
      const durationMs = Date.now() - suiteStartTime;
      totalSuitesPassed++;
      resultsSummary.push({ name: suite.name, category: category.name, status: 'PASSED', durationMs });
      console.log(`✅ [PASSED] ${suite.name} (${durationMs}ms)`);
    } catch (err) {
      const durationMs = Date.now() - suiteStartTime;
      totalSuitesFailed++;
      resultsSummary.push({ name: suite.name, category: category.name, status: 'FAILED', durationMs });
      console.error(`❌ [FAILED] ${suite.name} (${durationMs}ms)`);
    }
  }
}

const totalDurationMs = Date.now() - startTime;

console.log('\n============================================================');
console.log('📊 Master Test Runner Execution Summary');
console.log('============================================================');
console.log(`Total Execution Time: ${totalDurationMs}ms`);
console.log(`Suites Passed: ${totalSuitesPassed} / ${totalSuitesPassed + totalSuitesFailed}`);

if (totalSuitesFailed > 0) {
  console.error(`\n❌ ${totalSuitesFailed} Test Suite(s) Failed!`);
  process.exit(1);
} else {
  console.log('\n🎉 ALL 16 EMPIRICAL TEST SUITES & SAFEGUARDS PASSED CLEANLY!\n');
}
