export interface Candidate {
  id: string;
  name: string;
  email: string;
  cohort: string;
  createdAt: string;
  lastActiveAt: string | null;
}

export interface CandidateDetail extends Candidate {
  /** Private to the admin. */
  note: { body: string; updatedAt: string } | null;
}

export type CandidateChanges = { cohort?: string; note?: string };
