# AI.md — AI Engine & Prompt Versioning Contracts

> **Local LLM Structured Extraction & Prompt Governance**

This document specifies the prompt engineering standards, versioning rules, and confidence metrics used across the AI engine.

---

# Prompt Engineering Contracts

Every AI call MUST produce strictly validated JSON matching a Zod schema. Free-form text outputs are prohibited.

```typescript
export interface AIMetadata {
  model: string;          // e.g. "qwen2.5", "deepseek-r1", "mistral"
  promptVersion: string;  // e.g. "v4.1"
  generatedAt: Date;
  confidence: number;     // 0.0 - 1.0
}
```

---

# Prompt Versioning History

| Version | Target Engine | Purpose & Key Schema Fields | Status |
| :--- | :--- | :--- | :--- |
| `v1` | Ollama / Llama3 | Initial text summary extraction | Legacy |
| `v2` | Ollama / Qwen2.5 | Added JSON format constraint & tags | Legacy |
| `v3` | Ollama / DeepSeek | Added Active Recall Question generation | Legacy |
| `v4` | Ollama / Qwen2.5 | **Current Standard**: Structured Note Analysis, **Learning Value Classifier (0-100)**, Prerequisite Detection, Multi-modal Recall Exercises | **Active** |

---

# Learning Value Classifier Prompt (`v4`)

```text
Assign a Knowledge Value score from 0 to 100 based on:
1. Permanence: Is this foundational knowledge (high) or temporary scratchpad (low)?
2. Utility: Is it practically applicable for technical mastery?
3. Complexity: Does it require conceptual understanding?

Return JSON:
{
  "learningValue": number (0 to 100),
  "rationale": string,
  "confidence": number (0.0 to 1.0)
}
```
