import { z } from 'zod';

export type LearningType = 
  | 'definition'
  | 'concept'
  | 'programming'
  | 'api'
  | 'framework'
  | 'research'
  | 'formula'
  | 'workflow'
  | 'system_design'
  | 'interview_question'
  | 'checklist';

export type DifficultyLevel = 1 | 2 | 3 | 4 | 5; // 1: trivial, 5: expert/hard

export type ImportanceLevel = 1 | 2 | 3 | 4 | 5; // 1: low, 5: essential/critical

export type QuestionType =
  | 'flashcard'
  | 'short_answer'
  | 'code_exercise'
  | 'architecture_challenge'
  | 'diagram_recall'
  | 'teaching_explanation';

export interface ActiveRecallQuestion {
  id: string;
  noteId: string;
  type: QuestionType;
  difficulty: DifficultyLevel;
  prompt: string;
  hint?: string;
  expectedAnswer?: string;
  codeSnippet?: string;
  starterCode?: string;
  rubric?: string[];
  createdAt: string;
}

export interface PracticalExercise {
  id: string;
  noteId: string;
  title: string;
  type: 'coding' | 'architecture' | 'explanation' | 'problem';
  description: string;
  initialCodeOrDiagram?: string;
  solutionOrReference?: string;
}

export interface SummaryBreakdown {
  sec30: string;
  min2: string;
  min5: string;
  deepExplanation: string;
}

export interface KnowledgeItem {
  id: string;
  vaultPath: string;
  title: string;
  topic: string;
  category: string;
  tags: string[];
  keywords: string[];
  learningType: LearningType;
  difficulty: DifficultyLevel;
  importance: ImportanceLevel;
  summary: SummaryBreakdown;
  prerequisites: string[];
  relatedNoteIds: string[];
  questions: ActiveRecallQuestion[];
  exercises: PracticalExercise[];
  retentionEstimate: number; // 0.0 - 1.0 (retrievability)
  masteryScore: number;     // 0 - 100
  lastReviewedAt?: string;
  createdAt: string;
  updatedAt: string;
}
