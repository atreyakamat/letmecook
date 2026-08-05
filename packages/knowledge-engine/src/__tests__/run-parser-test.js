const { MarkdownParser } = require('../../dist/markdown-parser.js');
const assert = require('assert');

console.log('=== Running Markdown Parser Empirical Verification Suite ===');

const parser = new MarkdownParser();

const sampleMarkdown = `---
title: Distributed consensus (Raft)
tags: [consensus, distributed-systems]
aliases: [Raft Protocol]
---

# Raft Consensus Protocol

Raft is a consensus algorithm designed for [[State Machine Replication|SMR]].
It relies on [[Leader Election]] and [[Log Replication]].

## Tasks
- [x] Implement Leader Election
- [ ] Implement Log Replication

\`\`\`ts
const timeout = 150;
\`\`\`

#distributed-systems #consensus
![[raft-flowchart.png]]
`;

const result = parser.parse(sampleMarkdown, 'C:/Vault/notes/raft.md', 'C:/Vault');

assert.strictEqual(result.title, 'Distributed consensus (Raft)');
assert.strictEqual(result.wikilinks.length, 3);
assert.strictEqual(result.wikilinks[0].target, 'State Machine Replication');
assert.strictEqual(result.wikilinks[0].alias, 'SMR');
assert.strictEqual(result.tasks.length, 2);
assert.strictEqual(result.tasks[0].completed, true);
assert.strictEqual(result.codeBlocks.length, 1);
assert.strictEqual(result.embeds.length, 1);
assert.ok(result.tags.includes('consensus'));

console.log('✔ All 6 Markdown Parser Verification Checks Passed!');
console.log('  Extracted Title:', result.title);
console.log('  Wikilinks Count:', result.wikilinks.length);
console.log('  Tags Extracted:', result.tags.join(', '));
console.log('  Tasks Extracted:', result.tasks.length);
