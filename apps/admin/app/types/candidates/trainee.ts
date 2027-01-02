export type { TraineeStatus } from "~/types/system/insights";
import type { TraineeStatus } from "~/types/system/insights";

export interface Trainee {
  id: string;
  name: string;
  cohort: string;
  /** null until the candidate has a roadmap stage. */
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
  id: string;
  skill: string;
  /** null means not assessed, which is different from a score of 0. */
  score: number | null;
  /** The latest published attempt that measured this skill. */
  attemptId?: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  detail: string;
  tone: "primary" | "success" | "neutral";
}
