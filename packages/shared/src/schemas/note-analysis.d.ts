import { z } from 'zod';
export declare const NoteAnalysisSchema: z.ZodObject<{
    title: z.ZodString;
    topic: z.ZodString;
    category: z.ZodString;
    tags: z.ZodArray<z.ZodString, "many">;
    keywords: z.ZodArray<z.ZodString, "many">;
    learningType: z.ZodEnum<["definition", "concept", "programming", "api", "framework", "research", "formula", "workflow", "system_design", "interview_question", "checklist"]>;
    difficulty: z.ZodNumber;
    importance: z.ZodNumber;
    summary: z.ZodObject<{
        sec30: z.ZodString;
        min2: z.ZodString;
        min5: z.ZodString;
        deepExplanation: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        sec30: string;
        min2: string;
        min5: string;
        deepExplanation: string;
    }, {
        sec30: string;
        min2: string;
        min5: string;
        deepExplanation: string;
    }>;
    prerequisites: z.ZodArray<z.ZodString, "many">;
    relatedConcepts: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    category: string;
    title: string;
    topic: string;
    tags: string[];
    keywords: string[];
    learningType: "definition" | "concept" | "programming" | "api" | "framework" | "research" | "formula" | "workflow" | "system_design" | "interview_question" | "checklist";
    difficulty: number;
    importance: number;
    summary: {
        sec30: string;
        min2: string;
        min5: string;
        deepExplanation: string;
    };
    prerequisites: string[];
    relatedConcepts: string[];
}, {
    category: string;
    title: string;
    topic: string;
    tags: string[];
    keywords: string[];
    learningType: "definition" | "concept" | "programming" | "api" | "framework" | "research" | "formula" | "workflow" | "system_design" | "interview_question" | "checklist";
    difficulty: number;
    importance: number;
    summary: {
        sec30: string;
        min2: string;
        min5: string;
        deepExplanation: string;
    };
    prerequisites: string[];
    relatedConcepts: string[];
}>;
export type NoteAnalysisOutput = z.infer<typeof NoteAnalysisSchema>;
export declare const ActiveRecallQuestionSchema: z.ZodObject<{
    type: z.ZodEnum<["flashcard", "short_answer", "code_exercise", "architecture_challenge", "diagram_recall", "teaching_explanation"]>;
    difficulty: z.ZodNumber;
    prompt: z.ZodString;
    hint: z.ZodOptional<z.ZodString>;
    expectedAnswer: z.ZodString;
    starterCode: z.ZodOptional<z.ZodString>;
    rubric: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "flashcard" | "short_answer" | "code_exercise" | "architecture_challenge" | "diagram_recall" | "teaching_explanation";
    difficulty: number;
    prompt: string;
    expectedAnswer: string;
    hint?: string | undefined;
    starterCode?: string | undefined;
    rubric?: string[] | undefined;
}, {
    type: "flashcard" | "short_answer" | "code_exercise" | "architecture_challenge" | "diagram_recall" | "teaching_explanation";
    difficulty: number;
    prompt: string;
    expectedAnswer: string;
    hint?: string | undefined;
    starterCode?: string | undefined;
    rubric?: string[] | undefined;
}>;
export declare const RecallMaterialSchema: z.ZodObject<{
    questions: z.ZodArray<z.ZodObject<{
        type: z.ZodEnum<["flashcard", "short_answer", "code_exercise", "architecture_challenge", "diagram_recall", "teaching_explanation"]>;
        difficulty: z.ZodNumber;
        prompt: z.ZodString;
        hint: z.ZodOptional<z.ZodString>;
        expectedAnswer: z.ZodString;
        starterCode: z.ZodOptional<z.ZodString>;
        rubric: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        type: "flashcard" | "short_answer" | "code_exercise" | "architecture_challenge" | "diagram_recall" | "teaching_explanation";
        difficulty: number;
        prompt: string;
        expectedAnswer: string;
        hint?: string | undefined;
        starterCode?: string | undefined;
        rubric?: string[] | undefined;
    }, {
        type: "flashcard" | "short_answer" | "code_exercise" | "architecture_challenge" | "diagram_recall" | "teaching_explanation";
        difficulty: number;
        prompt: string;
        expectedAnswer: string;
        hint?: string | undefined;
        starterCode?: string | undefined;
        rubric?: string[] | undefined;
    }>, "many">;
    practicalExercises: z.ZodOptional<z.ZodArray<z.ZodObject<{
        title: z.ZodString;
        type: z.ZodEnum<["coding", "architecture", "explanation", "problem"]>;
        description: z.ZodString;
        initialCodeOrDiagram: z.ZodOptional<z.ZodString>;
        solutionOrReference: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        title: string;
        type: "coding" | "architecture" | "explanation" | "problem";
        description: string;
        initialCodeOrDiagram?: string | undefined;
        solutionOrReference?: string | undefined;
    }, {
        title: string;
        type: "coding" | "architecture" | "explanation" | "problem";
        description: string;
        initialCodeOrDiagram?: string | undefined;
        solutionOrReference?: string | undefined;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    questions: {
        type: "flashcard" | "short_answer" | "code_exercise" | "architecture_challenge" | "diagram_recall" | "teaching_explanation";
        difficulty: number;
        prompt: string;
        expectedAnswer: string;
        hint?: string | undefined;
        starterCode?: string | undefined;
        rubric?: string[] | undefined;
    }[];
    practicalExercises?: {
        title: string;
        type: "coding" | "architecture" | "explanation" | "problem";
        description: string;
        initialCodeOrDiagram?: string | undefined;
        solutionOrReference?: string | undefined;
    }[] | undefined;
}, {
    questions: {
        type: "flashcard" | "short_answer" | "code_exercise" | "architecture_challenge" | "diagram_recall" | "teaching_explanation";
        difficulty: number;
        prompt: string;
        expectedAnswer: string;
        hint?: string | undefined;
        starterCode?: string | undefined;
        rubric?: string[] | undefined;
    }[];
    practicalExercises?: {
        title: string;
        type: "coding" | "architecture" | "explanation" | "problem";
        description: string;
        initialCodeOrDiagram?: string | undefined;
        solutionOrReference?: string | undefined;
    }[] | undefined;
}>;
export type RecallMaterialOutput = z.infer<typeof RecallMaterialSchema>;
export declare const ResponseEvaluationSchema: z.ZodObject<{
    score: z.ZodNumber;
    suggestedRating: z.ZodEnum<["again", "hard", "good", "easy"]>;
    feedback: z.ZodString;
    missedKeyPoints: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    score: number;
    suggestedRating: "again" | "hard" | "good" | "easy";
    feedback: string;
    missedKeyPoints: string[];
}, {
    score: number;
    suggestedRating: "again" | "hard" | "good" | "easy";
    feedback: string;
    missedKeyPoints: string[];
}>;
export type ResponseEvaluationOutput = z.infer<typeof ResponseEvaluationSchema>;
//# sourceMappingURL=note-analysis.d.ts.map