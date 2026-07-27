"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResponseEvaluationSchema = exports.RecallMaterialSchema = exports.ActiveRecallQuestionSchema = exports.NoteAnalysisSchema = void 0;
const zod_1 = require("zod");
exports.NoteAnalysisSchema = zod_1.z.object({
    title: zod_1.z.string().describe('Inferred title of the note'),
    topic: zod_1.z.string().describe('Primary subject area (e.g. Distributed Systems, Neural Networks, Docker)'),
    category: zod_1.z.string().describe('Broader field or discipline (e.g. Computer Science, Neuroscience)'),
    tags: zod_1.z.array(zod_1.z.string()).describe('Extracted semantic tags'),
    keywords: zod_1.z.array(zod_1.z.string()).describe('Core domain terminology extracted from the note'),
    learningType: zod_1.z.enum([
        'definition',
        'concept',
        'programming',
        'api',
        'framework',
        'research',
        'formula',
        'workflow',
        'system_design',
        'interview_question',
        'checklist'
    ]).describe('Primary learning format classification'),
    difficulty: zod_1.z.number().min(1).max(5).describe('Estimated cognitive complexity from 1 (trivial) to 5 (expert)'),
    importance: zod_1.z.number().min(1).max(5).describe('Estimated foundational/career relevance from 1 (minor) to 5 (critical)'),
    summary: zod_1.z.object({
        sec30: zod_1.z.string().describe('Single sentence 30-second quick summary'),
        min2: zod_1.z.string().describe('Key takeaways 2-minute overview'),
        min5: zod_1.z.string().describe('Comprehensive 5-minute summary'),
        deepExplanation: zod_1.z.string().describe('Detailed conceptual explanation of the note material')
    }),
    prerequisites: zod_1.z.array(zod_1.z.string()).describe('Concepts or note topics required to understand this note'),
    relatedConcepts: zod_1.z.array(zod_1.z.string()).describe('Semantically related concepts or topics')
});
exports.ActiveRecallQuestionSchema = zod_1.z.object({
    type: zod_1.z.enum(['flashcard', 'short_answer', 'code_exercise', 'architecture_challenge', 'diagram_recall', 'teaching_explanation']),
    difficulty: zod_1.z.number().min(1).max(5),
    prompt: zod_1.z.string().describe('Question that tests active retrieval rather than passive recognition'),
    hint: zod_1.z.string().optional().describe('Nudge hint to help when stuck'),
    expectedAnswer: zod_1.z.string().describe('Key points that constitute a correct answer'),
    starterCode: zod_1.z.string().optional().describe('Starter code block for coding exercises'),
    rubric: zod_1.z.array(zod_1.z.string()).optional().describe('Key concepts that must be mentioned in the user response')
});
exports.RecallMaterialSchema = zod_1.z.object({
    questions: zod_1.z.array(exports.ActiveRecallQuestionSchema).min(1).max(6),
    practicalExercises: zod_1.z.array(zod_1.z.object({
        title: zod_1.z.string(),
        type: zod_1.z.enum(['coding', 'architecture', 'explanation', 'problem']),
        description: zod_1.z.string(),
        initialCodeOrDiagram: zod_1.z.string().optional(),
        solutionOrReference: zod_1.z.string().optional()
    })).optional()
});
exports.ResponseEvaluationSchema = zod_1.z.object({
    score: zod_1.z.number().min(0).max(100).describe('Percentage score based on accuracy and completeness'),
    suggestedRating: zod_1.z.enum(['again', 'hard', 'good', 'easy']).describe('Recommended FSRS rating derived from user attempt'),
    feedback: zod_1.z.string().describe('Constructive feedback explaining what was missed or correct'),
    missedKeyPoints: zod_1.z.array(zod_1.z.string()).describe('Key concepts missing from user attempt')
});
//# sourceMappingURL=note-analysis.js.map