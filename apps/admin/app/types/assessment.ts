import type { AssessmentContent, VersionedDoc } from "@skillmetry/core/types/authoring";
import type { AuthResult } from "@skillmetry/core/types/auth";

export type AssessmentDoc = VersionedDoc<AssessmentContent> & {
  /** Assigned to every new candidate. */
  isDefault: boolean;
};

/** A save that may have created something. */
export type SaveResult = AuthResult & { id?: string };

export interface CandidateAssignment {
  id: string;
  assessmentId: string;
  version: number;
  name: string;
  dueOn: string;
  assignedAt: string;
}
