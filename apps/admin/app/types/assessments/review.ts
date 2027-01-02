import type { RubricCriterion, SkillId } from "@skillmetry/core/types/learning";

export type TestKind = "quiz" | "task";
export type AttemptState = "needsReview" | "published";

/** One submitted attempt in the review queue. */
export interface ReviewRow {
  id: string;
  candidateId: string;
  candidate: string;
  cohort: string;
  assignmentId: string;
  assessmentId: string;
  title: string;
  kind: TestKind;
  /** 1 for the first try, higher for a re-test. */
  attempt: number;
  submittedOn: string;
  state: AttemptState;
  /** Null until the review is published. */
  score: number | null;
  skills: { skillId: SkillId; score: number }[];
}

export type ReviewQuestionType =
  | "single"
  | "multiple"
  | "trueFalse"
  | "codeOutput"
  | "short"
  | "debugging"
  | "practical";

/** A question as it was asked, with its answer key. Admin only. */
export interface ReviewQuestion {
  id: string;
  type: ReviewQuestionType;
  section: string;
  prompt: string;
  code: string;
  options: { id: string; text: string }[];
  answer: string[];
  points: number;
  skills: { skillId: SkillId; weight: number }[];
  requirements: string[];
  criteria: string[];
}

export interface Rubric {
  marks: Partial<Record<RubricCriterion, number>>;
  comments: Partial<Record<RubricCriterion, string>>;
}

export interface ReviewDraft {
  /** 0–4 for each written answer. */
  marks: Record<string, number>;
  /** One rubric for each practical task. */
  rubrics: Record<string, Rubric>;
  feedback: string;
}

export interface ReviewDetail extends ReviewRow, ReviewDraft {
  questions: ReviewQuestion[];
  answers: Record<string, string[]>;
  publishedOn?: string;
}

export interface TaskWork {
  repositoryUrl: string;
  previewUrl: string;
  notes: string;
}
