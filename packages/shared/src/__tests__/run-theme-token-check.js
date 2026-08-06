const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('=== Running Tailwind Theme Token Safeguard Verification ===');

// Valid brand color shades defined in apps/web/tailwind.config.js
const validBrandShades = new Set(['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950']);

function scanDirectory(dirPath, fileList = []) {
  const files = fs.readdirSync(dirPath);
  files.forEach(file => {
    const filePath = path.join(dirPath, file);
    if (fs.statSync(filePath).isDirectory()) {
      if (!file.includes('node_modules') && !file.includes('.next') && !file.includes('dist')) {
        scanDirectory(filePath, fileList);
      }
    } else if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.jsx')) {
      fileList.push(filePath);
    }
  });
  return fileList;
}

const targetDirectories = [
  path.resolve(__dirname, '../../../../apps/web/src'),
  path.resolve(__dirname, '../../../../packages/ui/src'),
];

let scannedFilesCount = 0;
let checkedTokensCount = 0;
const undefinedTokensFound = [];

targetDirectories.forEach(dir => {
  if (fs.existsSync(dir)) {
    const files = scanDirectory(dir);
    files.forEach(filePath => {
      scannedFilesCount++;
      const content = fs.readFileSync(filePath, 'utf8');
      const matches = content.matchAll(/(?:bg|text|border|ring|from|to|via|shadow)-brand-(\d+)/g);
      for (const match of matches) {
        checkedTokensCount++;
        const shade = match[1];
        if (!validBrandShades.has(shade)) {
          undefinedTokensFound.push({ file: path.basename(filePath), token: match[0], shade });
        }
      }
    });
  }
});

assert.strictEqual(
  undefinedTokensFound.length,
  0,
  `Found ${undefinedTokensFound.length} undefined brand theme tokens: ${JSON.stringify(undefinedTokensFound)}`
);

console.log(`✔ Scanned ${scannedFilesCount} files and verified ${checkedTokensCount} brand theme tokens.`);
console.log('✔ All brand theme tokens match tailwind.config.js (0 undefined tokens).');
console.log('=== ALL THEME TOKEN SAFEGUARD CHECKS PASSED SUCCESSFULLY! ===');
