export type TraineeStatus = "awaitingApproval" | "active" | "needsCalibration" | "notAssessed";

export interface Trainee {
  id: string;
  name: string;
  cohort: string;
  /** null until the baseline diagnostic places the trainee. */
  stage: { number: number; name: string } | null;
  assessment: { name: string; score: number | null; verified: number; expected: number };
  roadmapProgress: number | null;
  evaluator: string | null;
  status: TraineeStatus;
  minutesSinceActivity: number;
}

export interface TraineeFilterValues {
  search: string;
  status: string;
  evaluator: string;
  stage: string;
  cohort: string;
}
