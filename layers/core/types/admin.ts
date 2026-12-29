import type { SkillId } from "./learning.ts";

export type UserRole = "admin" | "evaluator" | "trainee";
export type UserStatus = "active" | "deactivated";
export type InviteState = "accepted" | "pending" | "expired";

export interface StaffUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  invite: InviteState;
  lastSignIn?: string;
}

export interface UserChange {
  role?: UserRole;
  status?: UserStatus;
}
export type UserGuard = "lastAdmin" | "self" | null;
export type InviteIssue = "name" | "email" | "duplicate";

export type AuditEntity =
  | "skill"
  | "question"
  | "assessment"
  | "roadmap"
  | "user"
  | "settings"
  | "review";

export type AuditAction =
  | "created"
  | "updated"
  | "published"
  | "archived"
  | "statusChanged"
  | "invited"
  | "roleChanged"
  | "deactivated"
  | "reactivated"
  | "inviteResent";

export interface AuditEntry {
  id: string;
  /** ISO date and time. */
  at: string;
  actor: string;
  action: AuditAction;
  entity: AuditEntity;
  target: string;
  requestId: string;
  before?: Record<string, unknown>;
  after?: Record<string, unknown>;
}

export interface Page<T> {
  rows: T[];
  page: number;
  pages: number;
}

export type AssessmentProgress = "notStarted" | "inProgress" | "completed";
export type RoadmapBucket = "notStarted" | "under50" | "over50" | "done";

export interface ReportTrainee {
  id: string;
  name: string;
  cohort: string;
  evaluator: string | null;
  stage: number | null;
  /** null means not assessed, which is different from a score of 0. */
  skills: Record<SkillId, number | null>;
  roadmapProgress: number | null;
  assessment: AssessmentProgress;
  pendingReviews: number;
  activeOn: string;
}

export interface ReportFilters {
  /** "" leaves that end of the range open. */
  from: string;
  to: string;
  cohort: string;
  evaluator: string;
  stage: string;
  skill: string;
}

export interface ReportSummary {
  pipeline: { notAssessed: number; inProgress: number; assessed: number };
  pendingReviews: number;
  gaps: { skill: SkillId; below: number; notAssessed: number }[];
  stages: { stage: number; count: number }[];
  roadmap: { bucket: RoadmapBucket; count: number }[];
  assessments: { state: AssessmentProgress; count: number }[];
}

export interface ReportBar {
  key: string;
  label: string;
  value: number;
}

export interface NotificationSettings {
  assignment: boolean;
  review: boolean;
  feedback: boolean;
  dueDate: boolean;
}
