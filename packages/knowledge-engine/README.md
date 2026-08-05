# `@letmecook/knowledge-engine`

Note parsing, frontmatter extraction, wikilink resolution, and central `KnowledgeItem` domain model assembly.

---

## 🏛️ Architecture & Role
Converts raw Markdown note files from Obsidian into rich domain objects (`KnowledgeItem`), stitching AI analysis outputs with structural frontmatter and active recall questions.

```text
Markdown File ──► NoteProcessor ──► Ollama AI ──► KnowledgeItem
```

---

## 📋 Public API

### `NoteProcessor`
- `processNote(noteId: string, vaultPath: string, title: string, content: string): Promise<{ knowledgeItem: KnowledgeItem, analysis: NoteAnalysisOutput }>` — Builds complete knowledge object.

### `MasteryCalculator`
- `calculateMastery(card: FSRSCard, recentScores: number[]): number` — Calculates cognitive durability index (0-100).

---

## 💡 Example Usage

```typescript
import { NoteProcessor } from '@letmecook/knowledge-engine';
import { OllamaClient } from '@letmecook/ai-engine';

const processor = new NoteProcessor(new OllamaClient());
const { knowledgeItem } = await processor.processNote('id-1', 'notes/raft.md', 'Raft', '# Raft...');
```
