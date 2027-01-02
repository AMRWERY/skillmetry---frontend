export type TraineeStatus = "awaitingApproval" | "active" | "needsCalibration" | "notAssessed";

export interface Recommendation {
  attemptId: string;
  title: string;
  score: number;
  publishedOn: string;
  stage: number;
  moduleName: string;
  confidence: "high" | "medium";
}

export interface TraineeInsight {
  id: string;
  name: string;
  cohort: string;
  createdAt: string;
  lastActiveAt: string | null;
  /** Latest published result; null means not assessed, which is different from 0. */
  score: number | null;
  assessment: string | null;
  assessmentState: "notStarted" | "inProgress" | "completed";
  running: boolean;
  pendingReviews: number;
  skills: Record<string, number>;
  stage: { number: number; name: string } | null;
  /** Ids of the roadmap modules granted so far. */
  done: string[];
  progress: number | null;
  status: TraineeStatus;
  recommendation: Recommendation | null;
}

export interface ActivityEvent {
  id: string;
  type: "enrolled" | "assigned" | "submitted" | "published" | "course";
  at: string;
  candidateId: string;
  name: string;
  title: string;
  score?: number;
}

export interface Insights {
  trainees: TraineeInsight[];
  modules: { id: string; title: string }[];
  skills: { id: string; name: string; required: boolean }[];
  activity: ActivityEvent[];
}
