export interface SkillCoverageItem {
  skill: string;
  /** Null when nobody in the cohort has been assessed on it. */
  score: number | null;
  assessed: number;
  notAssessed: number;
}
