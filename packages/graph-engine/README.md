# `@letmecook/graph-engine`

Semantic link resolver, prerequisite DAG dependency builder, and visual knowledge graph dataset generator.

---

## 🏛️ Architecture & Role
Constructs directed knowledge graphs by combining:
1. Structural Obsidian Wikilinks `[[Concept]]`
2. Explicit Prerequisite chains (`State Machine Replication → Raft`)
3. Semantic Similarity edges from vector embeddings

```text
KnowledgeItem List ──► KnowledgeGraphBuilder ──► { nodes: GraphNode[], edges: GraphEdge[] }
```

---

## 📋 Public API

### `KnowledgeGraphBuilder`
- `buildGraph(items: KnowledgeItem[], rawContentsMap: Map<string, string>): KnowledgeGraphData` — Generates graph nodes and directed edges.
- `topologicalSort(graph: KnowledgeGraphData): string[]` — Calculates valid prerequisite learning order.

---

## 💡 Example Usage

```typescript
import { KnowledgeGraphBuilder } from '@letmecook/graph-engine';

const builder = new KnowledgeGraphBuilder();
const graphData = builder.buildGraph(knowledgeItems, rawContentsMap);
```
