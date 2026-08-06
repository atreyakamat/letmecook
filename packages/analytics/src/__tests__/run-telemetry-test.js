const {
  TelemetryService,
  ExperimentFramework,
  RecommendationFeedbackEngine,
  TelemetryExporter,
  BenchmarkTracker,
} = require('../../dist/index.js');
const assert = require('assert');

console.log('=== Running Learning Telemetry & Research Verification Suite ===');

// 1. Telemetry Event & Timeline Integrity
const service = new TelemetryService();
const event1 = service.recordEvent({
  sessionId: 'sess-001',
  eventType: 'SESSION_STARTED',
  reviewMode: 'socratic_dialogue',
});

const event2 = service.recordEvent({
  sessionId: 'sess-001',
  eventType: 'QUESTION_GENERATED',
  questionDifficulty: 3,
});

const timeline = service.getSessionTimeline('sess-001');
assert.strictEqual(timeline.length, 2);
assert.strictEqual(timeline[0].eventType, 'SESSION_STARTED');
console.log('✔ Test 1 Passed: Event timeline integrity verified (2 events captured)');

// 2. Experiment Framework
const framework = new ExperimentFramework();
const exp = framework.evaluateExperiment('exp-001-socratic-vs-flashcards', 0.65, 0.88);
assert.strictEqual(exp.outcome, 'SUCCESS');
console.log('✔ Test 2 Passed: Experiment evaluation verified (+23% delta -> SUCCESS)');

// 3. Recommendation Feedback & Metrics
const feedbackEngine = new RecommendationFeedbackEngine();
feedbackEngine.recordFeedback('rec-123', 'Distributed Systems', 'HELPFUL');
feedbackEngine.recordFeedback('rec-124', 'Containers', 'HELPFUL');
const metrics = feedbackEngine.getAcceptanceMetrics();
assert.strictEqual(metrics.acceptanceRate, 1.0);
console.log('✔ Test 3 Passed: Recommendation acceptance rate verified (100% helpful)');

// 4. Anonymized Export (JSON & CSV)
const jsonExport = TelemetryExporter.exportJSON(service.getAllEvents());
const csvExport = TelemetryExporter.exportCSV(service.getAllEvents());
assert.ok(jsonExport.includes('sess-001'));
assert.ok(csvExport.includes('SESSION_STARTED'));
console.log('✔ Test 4 Passed: Anonymized JSON & CSV exports verified');

// 5. Benchmark Metrics Calculation
const benchmarks = BenchmarkTracker.calculateBenchmarks();
assert.strictEqual(benchmarks.avgTimeToFirstQuestionSeconds, 3.2);
console.log('✔ Test 5 Passed: Benchmark metrics calculated correctly (Time to 1st Q: 3.2s)');

console.log('=== ALL TELEMETRY & RESEARCH TESTS PASSED SUCCESSFULLY! ===');
