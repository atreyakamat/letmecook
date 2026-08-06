# CONTEXT_ENGINE.md — Context-Aware AI Study Engine Spec

> **Philosophy**: *Grounded Knowledge. Personalized References. Adaptive Depth.*

---

## 🏗️ Context Retrieval Pipeline Architecture

```text
User Question / Socratic Prompt
               │
               ▼
    [ContextWindowBuilder]
 (Retrieves: KnowledgeItem, Prerequisites, Graph Neighbors, Misconceptions, History)
               │
               ▼
     [Relevance & Token Ranking]
 (Prioritizes current concept, prerequisites, and misconceptions)
               │
               ▼
     [ContextTutorEngine] ───► LLM Completion
 (Adaptive Depth: Beginner -> Expert, Grounded Memory References)
```

---

## 🎯 Adaptive Explanation Depth Thresholds

| Mastery Score Range | Target Depth | Vocabulary & Abstraction Level |
| :--- | :--- | :--- |
| **0% – 39%** | **Beginner** | Intuitive analogies, step-by-step breakdowns, no complex jargon. |
| **40% – 69%** | **Intermediate** | Standard technical terminology, code snippets, architectural trade-offs. |
| **70% – 89%** | **Advanced** | Edge-case analysis, internal implementation details, performance metrics. |
| **90% – 100%** | **Expert** | Deep technical synthesis, distributed consensus proofs, optimization strategies. |

---

## 🛡️ Grounding & Hallucination Prevention

1. **Indexed-Only Personal References**: The engine strictly references notes present in `retrievedDocumentIds`.
2. **Context Relevance Metric**: Scores context alignment prior to invocation.
3. **Prompt Metadata Traceability**: Every completion logs `promptVersion`, `aiProvider`, `aiModel`, `retrievedContextIds`, and `latencyMs`.
