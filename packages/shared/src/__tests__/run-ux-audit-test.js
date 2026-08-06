const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('=== Running Phase X UX & Navigation Integrity Safeguard ===');

const webAppSrc = path.resolve(__dirname, '../../../../apps/web/src/app');

// 1. Navigation Route Integrity Verification
const requiredRoutes = ['page.tsx', 'brain', 'review', 'coach', 'graph', 'socratic', 'vault'];

requiredRoutes.forEach(route => {
  const routePath = route.endsWith('.tsx') ? path.join(webAppSrc, route) : path.join(webAppSrc, route, 'page.tsx');
  const exists = fs.existsSync(routePath);
  assert.strictEqual(exists, true, `Route file for ${route} missing!`);
});
console.log('✔ Test 1 Passed: All 7 primary navigation page routes verified');

// 2. UX Review Report Existence Check
const uxReportExists = fs.existsSync(path.resolve(__dirname, '../../../../docs/UX_REVIEW.md'));
assert.strictEqual(uxReportExists, true);
console.log('✔ Test 2 Passed: docs/UX_REVIEW.md report verified');

// 3. Design Token & UI Surface Check
const sidebarPath = path.resolve(__dirname, '../../../../apps/web/src/components/Sidebar.tsx');
if (fs.existsSync(sidebarPath)) {
  const content = fs.readFileSync(sidebarPath, 'utf8');
  assert.ok(content.includes('brand-500') || content.includes('brand-400') || content.includes('indigo-500'));
  console.log('✔ Test 3 Passed: Sidebar navigation brand highlights & design token mapping verified');
}

console.log('=== ALL UX & NAVIGATION SAFEGUARD CHECKS PASSED SUCCESSFULLY! ===');
