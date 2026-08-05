# `@letmecook/ai-engine`

Local Ollama LLM integration, versioned prompt templates, Zod schema validation, and structured JSON parsing.

---

## 🏛️ Architecture & Role
`@letmecook/ai-engine` manages all communication with local LLMs (Qwen2.5, DeepSeek, Mistral, Llama). It guarantees that AI outputs strictly conform to Zod schemas and provides fallback handling when Ollama is offline.

```text
               ┌───────────────────────┐
               │  @letmecook/ai-engine │
               └───────────┬───────────┘
                           │
    ┌──────────────────────┼──────────────────────┐
    ▼                      ▼                      ▼
OllamaClient           Prompt Engine         Zod Schema Validator
```

---

## 📋 Public API

### `OllamaClient`
- `analyzeNote(title: string, content: string): Promise<NoteAnalysisOutput>` — Extracts structured note metadata (topic, difficulty, importance, summary, prerequisites, related concepts).
- `generateRecallMaterial(title: string, content: string, learningType: string): Promise<RecallMaterialOutput>` — Generates active recall questions and rubrics.
- `generateEmbeddings(text: string): Promise<number[]>` — Obtains vector embeddings via Nomic/BGE.
- `evaluateResponse(question: string, expectedAnswer: string, rubric: string[], userAttempt: string): Promise<ResponseEvaluationOutput>` — Evaluates active recall attempts.

---

## 💡 Example Usage

```typescript
import { OllamaClient } from '@letmecook/ai-engine';

const client = new OllamaClient();
const analysis = await client.analyzeNote('Raft Consensus', '# Raft...');
```

---

## 🎯 Design Decisions
- **Strict JSON Mode**: All prompt requests enforce `format: 'json'`.
- **Automatic Fallbacks**: Graceful fallback data prevents application crashes when running in offline or test mode.
