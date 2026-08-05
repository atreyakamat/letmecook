# AI_REGISTRY.md — Multi-Provider AI Registry & Prompt Governance

> **AI Model Registry & Version Control Specification**

To prevent vendor lock-in and enable seamless swapping between local models (Ollama Qwen2.5, DeepSeek-R1) and cloud providers (OpenAI, Anthropic, Gemini), **letmecook** uses a provider registry and prompt repository pattern.

---

# Provider Registry Matrix

| Provider ID | Supported Models | Primary Role | Status |
| :--- | :--- | :--- | :--- |
| `ollama` | `qwen2.5`, `deepseek-r1`, `mistral` | **Local Default (Offline First)** | **Production Active** |
| `openai` | `gpt-4o`, `gpt-4o-mini` | Optional High-Accuracy Cloud Provider | *Configurable* |
| `anthropic` | `claude-3-5-sonnet` | Deep Conceptual Summaries | *Configurable* |
| `gemini` | `gemini-1.5-pro` | Multi-modal & Long-Context Ingestion | *Configurable* |

---

# Versioned Prompt Repository (`packages/ai-engine/src/prompts`)

All prompts are strictly versioned, stored as immutable templates, and linked to AI metadata output.

| Prompt Version | File Path | Responsibilities |
| :--- | :--- | :--- |
| `v4.1` | `prompts/note-analyzer.ts` | Learning Value Classifier ($0 - 100$), topic, summary, prerequisites |
| `v4.2` | `prompts/recall-generator.ts` | Multi-format active recall questions (code exercises, Feynman prompts) |
| `v4.3` | `prompts/evaluator.ts` | Response evaluation, rubric matching, FSRS rating suggestion |
