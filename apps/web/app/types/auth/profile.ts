export interface ProfileDetails {
  cohort: string;
  startedOn: string;
  /** A data URL, or "" for none. */
  avatar: string;
}

export interface TraineeAccount {
  id: string;
  cohort: string;
  evaluator: string;
  startedOn: string;
}
