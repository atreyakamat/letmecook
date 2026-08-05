export type TutorPersonalityType =
  | 'senior_engineer'
  | 'patient_teacher'
  | 'exam_coach'
  | 'professor'
  | 'peer_study_partner';

export interface TutorPersonality {
  id: TutorPersonalityType;
  name: string;
  tone: string;
  systemPromptModifier: string;
  preferredAnchorStyle: 'real_world_analogy' | 'system_architecture' | 'code_snippet' | 'academic_definition';
}

export const TUTOR_PERSONALITIES: Record<TutorPersonalityType, TutorPersonality> = {
  senior_engineer: {
    id: 'senior_engineer',
    name: 'Senior Systems Engineer',
    tone: 'Pragmatic, system design focused, direct',
    systemPromptModifier: 'Respond like a Principal Staff Engineer conducting a technical design review. Emphasize trade-offs and edge cases.',
    preferredAnchorStyle: 'system_architecture',
  },
  patient_teacher: {
    id: 'patient_teacher',
    name: 'Patient Teacher',
    tone: 'Encouraging, supportive, step-by-step',
    systemPromptModifier: 'Respond like an empathetic mentor. Break down complex concepts into manageable micro-steps and provide gentle hints.',
    preferredAnchorStyle: 'real_world_analogy',
  },
  exam_coach: {
    id: 'exam_coach',
    name: 'Rigor Exam Coach',
    tone: 'High precision, rigorous, exacting',
    systemPromptModifier: 'Respond like a technical certification examiner. Require precise terminology, edge case handling, and exact definitions.',
    preferredAnchorStyle: 'academic_definition',
  },
  professor: {
    id: 'professor',
    name: 'Computer Science Professor',
    tone: 'Theoretical, fundamental principles, deep research focus',
    systemPromptModifier: 'Respond like a CS professor focusing on theoretical foundations, invariants, and algorithmic complexity.',
    preferredAnchorStyle: 'academic_definition',
  },
  peer_study_partner: {
    id: 'peer_study_partner',
    name: 'Peer Study Partner',
    tone: 'Collaborative, conversational, relatable',
    systemPromptModifier: 'Respond like a sharp peer studying together. Discuss ideas conversationally and brainstorm solutions.',
    preferredAnchorStyle: 'code_snippet',
  },
};
