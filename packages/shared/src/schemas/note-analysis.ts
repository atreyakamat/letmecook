import { z } from 'zod';

export const NoteAnalysisSchema = z.object({
  title: z.string().describe('Inferred title of the note'),
  topic: z.string().describe('Primary subject area (e.g. Distributed Systems, Neural Networks, Docker)'),
  category: z.string().describe('Broader field or discipline (e.g. Computer Science, Neuroscience)'),
  tags: z.array(z.string()).describe('Extracted semantic tags'),
  keywords: z.array(z.string()).describe('Core domain terminology extracted from the note'),
  learningType: z.enum([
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
  difficulty: z.number().min(1).max(5).describe('Estimated cognitive complexity from 1 (trivial) to 5 (expert)'),
  importance: z.number().min(1).max(5).describe('Estimated foundational/career relevance from 1 (minor) to 5 (critical)'),
  learningValue: z.number().min(0).max(100).describe('Learning Value Score from 0 (temporary/scratchpad) to 100 (essential mastery concept)'),
  summary: z.object({
    sec30: z.string().describe('Single sentence 30-second quick summary'),
    min2: z.string().describe('Key takeaways 2-minute overview'),
    min5: z.string().describe('Comprehensive 5-minute summary'),
    deepExplanation: z.string().describe('Detailed conceptual explanation of the note material')
  }),
  prerequisites: z.array(z.string()).describe('Concepts or note topics required to understand this note'),
  relatedConcepts: z.array(z.string()).describe('Semantically related concepts or topics')
});

export type NoteAnalysisOutput = z.infer<typeof NoteAnalysisSchema>;

export const ActiveRecallQuestionSchema = z.object({
  type: z.enum(['flashcard', 'short_answer', 'code_exercise', 'architecture_challenge', 'diagram_recall', 'teaching_explanation']),
  difficulty: z.number().min(1).max(5),
  prompt: z.string().describe('Question that tests active retrieval rather than passive recognition'),
  hint: z.string().optional().describe('Nudge hint to help when stuck'),
  expectedAnswer: z.string().describe('Key points that constitute a correct answer'),
  starterCode: z.string().optional().describe('Starter code block for coding exercises'),
  rubric: z.array(z.string()).optional().describe('Key concepts that must be mentioned in the user response')
});

export const RecallMaterialSchema = z.object({
  questions: z.array(ActiveRecallQuestionSchema).min(1).max(6),
  practicalExercises: z.array(z.object({
    title: z.string(),
    type: z.enum(['coding', 'architecture', 'explanation', 'problem']),
    description: z.string(),
    initialCodeOrDiagram: z.string().optional(),
    solutionOrReference: z.string().optional()
  })).optional()
});

export type RecallMaterialOutput = z.infer<typeof RecallMaterialSchema>;

export const ResponseEvaluationSchema = z.object({
  score: z.number().min(0).max(100).describe('Percentage score based on accuracy and completeness'),
  suggestedRating: z.enum(['again', 'hard', 'good', 'easy']).describe('Recommended FSRS rating derived from user attempt'),
  feedback: z.string().describe('Constructive feedback explaining what was right or missing'),
  missedKeyPoints: z.array(z.string()).describe('Key concepts missing from user attempt')
});

export type ResponseEvaluationOutput = z.infer<typeof ResponseEvaluationSchema>;
