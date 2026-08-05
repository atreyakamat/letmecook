import { z } from 'zod';

export type SourceType = 'obsidian' | 'pdf' | 'github' | 'youtube' | 'readwise' | 'notion';

export type KnowledgeState =
  | 'NEW'
  | 'PARSED'
  | 'EMBEDDED'
  | 'ANALYZED'
  | 'READY'
  | 'IN_REVIEW'
  | 'MASTERED'
  | 'ARCHIVED';

export interface SourceDocument {
  id: string;
  sourceType: SourceType;
  sourceUri: string;
  title: string;
  rawContent: string;
  cleanContent: string;
  metadata: {
    author?: string;
    creationDate?: Date;
    modifiedDate?: Date;
    tags?: string[];
    aliases?: string[];
    folderHierarchy?: string[];
    [key: string]: any;
  };
  hash: string;
  createdAt: Date;
  updatedAt: Date;
}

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

export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;
export type ImportanceLevel = 1 | 2 | 3 | 4 | 5;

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

export interface AIMetadata {
  model: string;
  provider: string;
  promptVersion: string;
  generatedAt: string;
  confidence: number;
  latencyMs?: number;
}

export interface KnowledgeItem {
  id: string;
  documentId: string;
  vaultPath: string;
  title: string;
  topic: string;
  category: string;
  tags: string[];
  keywords: string[];
  learningType: LearningType;
  difficulty: DifficultyLevel;
  importance: ImportanceLevel;
  learningValue: number; // 0 - 100
  state: KnowledgeState;
  summary: SummaryBreakdown;
  prerequisites: string[];
  relatedNoteIds: string[];
  questions: ActiveRecallQuestion[];
  exercises: PracticalExercise[];
  retentionEstimate: number;
  masteryScore: number;
  aiMetadata: AIMetadata;
  lastReviewedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LearningCandidate {
  id: string;
  knowledgeItemId: string;
  learningValueScore: number;
  priorityScore: number;
  reviewStrategy: 'active_recall' | 'code_challenge' | 'teaching_mode';
  isEligibleForFSRS: boolean;
  questions: ActiveRecallQuestion[];
  exercises: PracticalExercise[];
}

export interface VectorEmbedding {
  id: string;
  itemId?: string;
  noteId?: string;
  vector: number[];
  model: string;
  dimension?: number;
  dimensions?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface SimilarityMatch {
  itemId?: string;
  noteId?: string;
  title: string;
  similarity: number;
  score?: number;
}

export interface DuplicateDetectionResult {
  isDuplicate?: boolean;
  highestSimilarity?: number;
  confidence?: number;
  matchedItemId?: string;
  matches?: SimilarityMatch[];
}

export interface TopicMastery {
  topic: string;
  masteryScore?: number;
  itemsCount?: number;
  count?: number;
  avgMastery?: number;
  avgRetention?: number;
  weakCount?: number;
  strongCount?: number;
}

export interface AnalyticsSummary {
  totalItems: number;
  averageMastery?: number;
  avgMastery?: number;
  averageRetention?: number;
  avgRetention?: number;
  dueTodayCount?: number;
  masteryVelocity?: number;
  streakDays?: number;
  topicsMastery?: TopicMastery[];
  topics?: TopicMastery[];
  retentionHistory?: { date: string; retention?: number; retentionRate?: number; reviewCount?: number; masteryScore?: number }[];
  weakConcepts?: any[];
  masteredConcepts?: any[];
}

export interface CoachAdvice {
  id: string;
  type: 'info' | 'warning' | 'recommendation' | 'milestone' | 'celebration';
  title?: string;
  message: string;
  suggestedAction?: string;
  actionLabel?: string;
  targetTopic?: string;
  targetItemIds?: string[];
  createdAt?: string;
}

export interface EvaluateAttemptRequest {
  questionId: string;
  userAttempt: string;
  expectedAnswer: string;
  rubric?: string[];
  questionType?: string;
}

export interface EvaluationResult {
  score: number;
  suggestedRating: 'again' | 'hard' | 'good' | 'easy';
  feedback: string;
  missedKeyPoints?: string[];
  matchedRubricPoints?: string[];
  missedRubricPoints?: string[];
  improvements?: string[];
}

export interface ReviewSessionState {
  sessionId?: string;
  startedAt?: string;
  questions: ActiveRecallQuestion[];
  currentIndex: number;
  completedCount: number;
  results: any[];
  currentQuestion?: ActiveRecallQuestion;
  attempt?: string;
  evaluation?: EvaluationResult;
  isCompleted?: boolean;
}
