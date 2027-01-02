import type {
  MarkableQuestion,
  RubricCriterion,
  SkillId,
} from "@skillmetry/core/types/learning";

export type TestKind = "quiz" | "task";
export type AttemptState = "needsReview" | "published";

export interface StaffQuestion extends MarkableQuestion {
  prompt: string;
  code?: string;
  options?: string[];
}

export interface TestDefinition {
  id: string;
  title: string;
  kind: TestKind;
  skills: SkillId[];
  /** Empty for a practical task, which is scored with the rubric. */
  questions: StaffQuestion[];
}

export interface ReviewDraft {
  marks: Record<string, number>;
  rubric: Partial<Record<RubricCriterion, number>>;
  comments: Partial<Record<RubricCriterion, string>>;
  feedback: string;
}

export interface TaskWork {
  repositoryUrl: string;
  previewUrl: string;
  notes: string;
}

export interface TestAttempt {
  id: string;
  testId: string;
  traineeId: string;
  /** 1 for the first try, higher for a re-test. */
  attempt: number;
  submittedOn: string;
  state: AttemptState;
  answers: Record<string, string[]>;
  work?: TaskWork;
  review?: ReviewDraft & { publishedOn: string };
}
