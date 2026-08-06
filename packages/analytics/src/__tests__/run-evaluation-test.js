const {
  LearningEvaluator,
  PersonalReportGenerator,
  AISelfEvaluator,
  TelemetryService,
} = require('../../dist/index.js');
const assert = require('assert');

console.log('=== Running Scientific Learning Effectiveness Verification Suite ===');

// 1. Longitudinal Metrics Calculation
const service = new TelemetryService();
service.recordEvent({ sessionId: 'sess-001', eventType: 'SESSION_STARTED', recallAccuracyScore: 90 });
service.recordEvent({ sessionId: 'sess-001', eventType: 'ANSWER_SUBMITTED', recallAccuracyScore: 92 });

const metrics = LearningEvaluator.evaluateLongitudinalMetrics(service.getAllEvents(), 30);
assert.strictEqual(metrics.windowDays, 30);
assert.strictEqual(metrics.recallAccuracyPercentage, 91.0);
assert.strictEqual(metrics.hasSufficientData, true);
console.log('✔ Test 1 Passed: Longitudinal metrics evaluated correctly (30-day recall: 91.0%)');

// 2. Personal Learning Report Generation
const report = PersonalReportGenerator.generateMonthlyReport(metrics);
assert.ok(report.includes('Personal Monthly Learning Effectiveness Report'));
assert.ok(report.includes('91%'));
console.log('✔ Test 2 Passed: Personal Monthly Learning Report generated in Markdown format');

// 3. AI Self-Evaluation & Calibration Stats
const evaluator = new AISelfEvaluator();
evaluator.recordEvaluation('rec-001', 85, 88, 0.9);
const stats = evaluator.getCalibrationStats();
assert.strictEqual(stats.totalEvaluations, 1);
assert.strictEqual(stats.accuracyPercentage, 100);
console.log('✔ Test 3 Passed: AI Self-Evaluation & Calibration statistics calculated correctly');

// 4. Insufficient Data Handling
const emptyStats = new AISelfEvaluator().getCalibrationStats();
assert.strictEqual(emptyStats.statusText, 'Insufficient data to draw a statistically meaningful conclusion.');
console.log('✔ Test 4 Passed: Insufficient data handling verified ("Insufficient data" message returned)');

console.log('=== ALL SCIENTIFIC EVALUATION TESTS PASSED SUCCESSFULLY! ===');
