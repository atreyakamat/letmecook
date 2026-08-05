import { MarkdownParser } from '../markdown-parser';
import assert from 'assert';

console.log('=== Running Markdown Parser Unit Test Suite ===');

const parser = new MarkdownParser();

const sampleMarkdown = `---
title: Raft Consensus Protocol
tags:
  - distributed-systems
  - fault-tolerance
aliases: [Raft, Consensus]
---

# Raft Consensus Protocol

Raft is a consensus algorithm designed to be easy to understand.
It relates to [[Distributed Systems]] and [[State Machine Replication|SMR]].

## Key Tasks
- [x] Understand Leader Election
- [ ] Implement Log Replication
- [ ] Implement Safety Guarantees

\`\`\`ts
function electionTimeout(): number {
  return Math.floor(Math.random() * 150) + 150;
}
\`\`\`

#distributed-systems #consensus
![[leader-election-diagram.png]]
`;

const result = parser.parse(sampleMarkdown, '/vault/notes/raft.md', '/vault');

// 1. Frontmatter Title & Aliases
assert.strictEqual(result.title, 'Raft Consensus Protocol', 'Title should be extracted from frontmatter');
assert.deepStrictEqual(result.aliases, ['Raft', 'Consensus'], 'Aliases should match frontmatter');
console.log('✔ Test 1 Passed: Frontmatter title and aliases parsed correctly');

// 2. Tags
assert.ok(result.tags.includes('distributed-systems'), 'Tags should include frontmatter tag');
assert.ok(result.tags.includes('consensus'), 'Tags should include inline #tag');
console.log('✔ Test 2 Passed: Frontmatter and inline tags parsed correctly');

// 3. Wikilinks
assert.strictEqual(result.wikilinks.length, 2, 'Should find 2 wikilinks');
assert.strictEqual(result.wikilinks[0].target, 'Distributed Systems', 'First wikilink target correct');
assert.strictEqual(result.wikilinks[1].alias, 'SMR', 'Second wikilink alias correct');
console.log('✔ Test 3 Passed: Wikilinks and aliases parsed correctly');

// 4. Tasks
assert.strictEqual(result.tasks.length, 3, 'Should find 3 tasks');
assert.strictEqual(result.tasks[0].completed, true, 'First task completed');
assert.strictEqual(result.tasks[1].completed, false, 'Second task pending');
console.log('✔ Test 4 Passed: Tasks completed state parsed correctly');

// 5. Code Blocks
assert.strictEqual(result.codeBlocks.length, 1, 'Should find 1 code block');
assert.strictEqual(result.codeBlocks[0].language, 'ts', 'Code block language should be ts');
console.log('✔ Test 5 Passed: Code blocks parsed correctly');

// 6. Embeds
assert.strictEqual(result.embeds.length, 1, 'Should find 1 embed');
assert.strictEqual(result.embeds[0].target, 'leader-election-diagram.png', 'Embed target correct');
console.log('✔ Test 6 Passed: Media embeds parsed correctly');

console.log('=== ALL MARKDOWN PARSER TESTS PASSED SUCCESSFULLY! ===');
