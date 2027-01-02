import type { Assignment, Course } from "@skillmetry/core/types/learning";

export type QuestionKind = "single" | "multiple" | "short";

/** Trainee-facing shape: it has no correct answer, rationale or evaluator note by design (PRD §7.2). */
export interface Question {
  id: string;
  kind: QuestionKind;
  section: string;
  prompt: string;
  code?: string;
  options?: string[];
}

export type AssessmentState = "open" | "submitted" | "published";

export interface Assessment {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  dueOn: string;
  questionCount: number;
  state: AssessmentState;
  score?: number;
  publishedOn?: string;
}

export interface PracticalTask {
  id: string;
  title: string;
  brief: string;
  dueOn: string;
  requirements: string[];
}

export interface SkillResult {
  skill: string;
  score: number | null;
  verified: number;
  expected: number;
  assessedOn?: string;
}

export type ModuleState = "done" | "current" | "locked";

export interface RoadmapModule {
  title: string;
  state: ModuleState;
  resources: string[];
}

export interface RoadmapStage {
  number: number;
  name: string;
  state: ModuleState;
  modules: RoadmapModule[];
}

export interface Feedback {
  title: string;
  date: string;
  body: string;
}

export interface TraineeAccount {
  id: string;
  cohort: string;
  evaluator: string;
  startedOn: string;
}

export type AssignedCourse = Assignment & { course: Course; overdue: boolean };

export interface TaskSubmission {
  repositoryUrl: string;
  previewUrl: string;
  notes: string;
  submittedOn: string;
}

export interface Attempt {
  startedAt: number;
  answers: Record<string, string[]>;
  flagged: string[];
  submittedAt?: number;
}

export interface ProfileDetails {
  cohort: string;
  startedOn: string;
}
