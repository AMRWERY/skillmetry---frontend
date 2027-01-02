export type TraineeStatus =
  | "awaitingApproval"
  | "active"
  | "needsCalibration"
  | "notAssessed";

export interface Trainee {
  id: string;
  name: string;
  cohort: string;
  /** null until the baseline diagnostic places the trainee. */
  stage: { number: number; name: string } | null;
  /** null until the candidate has been given an assessment. */
  assessment: {
    name: string;
    score: number | null;
    verified: number;
    expected: number;
  } | null;
  roadmapProgress: number | null;
  status: TraineeStatus;
  minutesSinceActivity: number;
}

export interface TraineeFilterValues {
  search: string;
  status: string;
  stage: string;
  cohort: string;
}

export interface SkillSnapshotItem {
  skill: string;
  /** null means not assessed, which is different from a score of 0. */
  score: number | null;
  verified: number;
  expected: number;
  /** Shown instead of an evidence link while there is nothing to link to. */
  awaitingStage?: number;
}

export interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  detail: string;
  tone: "primary" | "success" | "neutral";
}

export interface TraineeProfile {
  email: string;
  startedOn: string;
  currentStage: { number: number; name: string };
  assessmentCount: number;
  recommendation: {
    stage: number;
    title: string;
    signal: number;
    confidence: "high" | "medium" | "low";
    reason: string;
    generatedOn: string;
    rubric: string;
  };
  roadmap: { progress: number; stages: { number: number; name: string }[] };
  submission: {
    title: string;
    submittedOn: string;
    passed: number;
    total: number;
    score: number;
  };
  skills: SkillSnapshotItem[];
  timeline: TimelineEvent[];
  feedback: { title: string; date: string; body: string };
  privateNote: { author: string; date: string; body: string };
}