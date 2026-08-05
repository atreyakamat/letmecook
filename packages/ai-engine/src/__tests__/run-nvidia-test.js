const { NvidiaClient, AIRegistry } = require('../../dist/index.js');
const assert = require('assert');

console.log('=== Running NVIDIA NIM API & AIRegistry Verification Suite ===');

// 1. Check NvidiaClient configuration
const client = new NvidiaClient({ apiKey: 'nvapi-test-key' });
assert.strictEqual(client.isConfigured(), true);
console.log('✔ Test 1 Passed: NvidiaClient configured correctly with API key');

// 2. Check AIRegistry provider detection
const registry = new AIRegistry();
const provider = registry.getActiveProvider();
assert.ok(['nvidia', 'ollama'].includes(provider));
console.log('✔ Test 2 Passed: AIRegistry active provider detected as:', provider);

console.log('=== ALL NVIDIA & AI REGISTRY TESTS PASSED SUCCESSFULLY! ===');
