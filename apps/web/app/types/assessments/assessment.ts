import type { RetestState, RetestTrigger } from "@skillmetry/core/types/learning";

export type QuestionType =
  | "single"
  | "multiple"
  | "trueFalse"
  | "codeOutput"
  | "short"
  | "debugging"
  | "practical";

/** Trainee-facing shape: it has no correct answer, rationale or evaluator note by design (PRD §7.2). */
export interface Question {
  id: string;
  type: QuestionType;
  section: string;
  prompt: string;
  code: string;
  codeLanguage: string;
  options: { id: string; text: string }[];
  /** What a practical task has to do. */
  requirements: string[];
}

export type AssessmentState = "open" | "submitted" | "published";

export interface RetestInfo {
  state: RetestState;
  trigger: RetestTrigger;
  progress: { done: number; total: number };
}

export interface Assessment {
  id: string;
  title: string;
  minutes: number;
  questionCount: number;
  dueOn: string;
  state: AssessmentState;
  /** Begun and not yet submitted. */
  started: boolean;
  score?: number;
  publishedOn?: string;
  retest?: RetestInfo;
}

export interface SkillScoreRow {
  skillId: string;
  name: string;
  score: number;
}

export interface SkillResult extends SkillScoreRow {
  assessedOn: string;
}

export interface Result {
  id: string;
  assessmentId: string;
  title: string;
  attempt: number;
  score: number;
  publishedOn: string;
  feedback: string;
  skills: SkillScoreRow[];
}
