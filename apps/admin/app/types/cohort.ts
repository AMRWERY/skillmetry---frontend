export type Track = "vue" | "nuxt";

export type StageStatus =
  | "awaitingApproval"
  | "approved"
  | "needsCalibration"
  | "pendingBaseline";

export interface CohortTrainee {
  id: string;
  name: string;
  track: Track;
  /** null means not assessed, which is different from a score of 0. */
  score: number | null;
  artifacts: { verified: number; expected: number };
  stage: { number: number; name: string } | null;
  status: StageStatus;
}

export interface SkillCoverageItem {
  skill: string;
  score: number;
  assessed: number;
  notAssessed: number;
}