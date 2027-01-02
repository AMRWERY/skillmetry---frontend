/** Shared by both apps. Only trainee-safe shapes, plus marking inputs that carry no answers by themselves. */
/** An id from the skills catalog, which the admin can add to. */
export type SkillId = string;

export type CourseKind = "course" | "video" | "article" | "docs";
export type AssignmentStatus = "notStarted" | "inProgress" | "done";

export interface Course {
  id: string;
  title: string;
  kind: CourseKind;
  url: string;
  skill: SkillId;
  minutes: number;
  description: string;
}

export interface Assignment {
  id: string;
  courseId: string;
  traineeId: string;
  reason: string;
  assignedOn: string;
  dueOn: string;
  status: AssignmentStatus;
}

export type RetestTrigger =
  | { type: "date"; opensOn: string }
  | { type: "courses"; assignmentIds: string[] };

export type RetestState = "scheduled" | "open" | "submitted" | "published";

export interface Retest {
  id: string;
  traineeId: string;
  testId: string;
  trigger: RetestTrigger;
  /** The trainee has begun it, so it can no longer lock again. */
  started?: boolean;
  submittedOn?: string;
  publishedOn?: string;
}

export type RubricCriterion =
  | "correctness"
  | "structure"
  | "reactivity"
  | "readability"
  | "accessibility"
  | "errors";

export interface MarkableQuestion {
  id: string;
  kind: "single" | "multiple" | "short";
  skills: SkillId[];
  weight: number;
  correct?: string[];
}

export interface ScoredItem {
  skills: SkillId[];
  weight: number;
  /** 0..1, or null while unmarked. */
  fraction: number | null;
}

export interface SkillScore {
  skill: SkillId;
  score: number | null;
}

export interface SkillDelta {
  skill: SkillId;
  first: number | null;
  latest: number | null;
  change: number | null;
}
