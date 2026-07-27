"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PROMPT_SYSTEM_NOTE_ANALYZER = void 0;
exports.buildAnalyzeNotePrompt = buildAnalyzeNotePrompt;
exports.buildGenerateRecallMaterialPrompt = buildGenerateRecallMaterialPrompt;
exports.buildEvaluateResponsePrompt = buildEvaluateResponsePrompt;
exports.PROMPT_SYSTEM_NOTE_ANALYZER = `
You are the AI Analysis Agent of 'letmecook', an AI-powered Memory Operating System grounded in cognitive science.
Your mission is to analyze markdown vault notes and extract structured learning metadata for long-term retention.

CRITICAL INSTRUCTIONS:
- You MUST return ONLY valid JSON matching the requested schema.
- Do NOT include any markdown code blocks, explanatory text, or conversational intro.
- Analyze abstraction, prerequisites, terminology, and concept density accurately.
`;
function buildAnalyzeNotePrompt(noteTitle, noteContent) {
    return `
Analyze the following markdown note from the user's Obsidian vault.

Note Title: ${noteTitle}

Note Content:
---
${noteContent}
---

Return a single structured JSON object with the following fields:
{
  "title": string,
  "topic": string,
  "category": string,
  "tags": string[],
  "keywords": string[],
  "learningType": "definition" | "concept" | "programming" | "api" | "framework" | "research" | "formula" | "workflow" | "system_design" | "interview_question" | "checklist",
  "difficulty": number (1 to 5),
  "importance": number (1 to 5),
  "summary": {
    "sec30": string (one sentence summary),
    "min2": string (bulleted key points),
    "min5": string (detailed overview),
    "deepExplanation": string (full conceptual breakdown)
  },
  "prerequisites": string[],
  "relatedConcepts": string[]
}
`;
}
function buildGenerateRecallMaterialPrompt(noteTitle, noteContent, learningType) {
    return `
Generate active recall material for the following note.

Note Title: ${noteTitle}
Learning Type: ${learningType}

Content:
${noteContent}

Goal: Generate questions and practical exercises that require deep cognitive retrieval, active synthesis, or problem-solving. Avoid trivial copy-paste flashcards.

Return a single JSON object matching this schema:
{
  "questions": [
    {
      "type": "flashcard" | "short_answer" | "code_exercise" | "architecture_challenge" | "diagram_recall" | "teaching_explanation",
      "difficulty": number (1 to 5),
      "prompt": string,
      "hint": string (optional),
      "expectedAnswer": string,
      "starterCode": string (optional),
      "rubric": string[] (key points expected in answer)
    }
  ],
  "practicalExercises": [
    {
      "title": string,
      "type": "coding" | "architecture" | "explanation" | "problem",
      "description": string,
      "initialCodeOrDiagram": string (optional),
      "solutionOrReference": string (optional)
    }
  ]
}
`;
}
function buildEvaluateResponsePrompt(question, expectedAnswer, rubric, userAttempt) {
    return `
You are the AI Mentor grading an active recall response.

Question: ${question}
Expected Answer / Key Concepts: ${expectedAnswer}
Rubric / Required Points: ${JSON.stringify(rubric)}

User's Response Attempt:
"${userAttempt}"

Grade the user's attempt objectively.
Return a JSON object matching this schema:
{
  "score": number (0 to 100),
  "suggestedRating": "again" | "hard" | "good" | "easy",
  "feedback": string (constructive feedback explaining what was right or missing),
  "missedKeyPoints": string[]
}
`;
}
//# sourceMappingURL=prompts.js.map