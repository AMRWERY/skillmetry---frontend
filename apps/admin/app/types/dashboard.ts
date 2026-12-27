import type { Tone } from "@skillmetry/ui/types/proficiency";

export interface StageProgress {
  stage: number;
  area: "foundations" | "vueCore" | "pinia" | "nuxtSsr";
  completed: number;
  total: number;
}

export interface PendingReview {
  id: string;
  trainee: string;
  kind: "practical" | "theory";
  task: string;
  priority: "high" | "normal";
  status: "awaitingReview" | "calibration";
}

export interface Activity {
  id: string;
  type: "approved" | "submitted" | "calibration" | "enrolled";
  params: Record<string, string | number>;
  minutesAgo: number;
}

export interface SkillGap {
  skill: string;
  below: number;
  notAssessed: number;
  tone: Tone;
}

export interface DashboardData {
  totalTrainees: number;
  notAssessed: number;
  reviewsWaiting: number;
  stages: StageProgress[];
  reviews: PendingReview[];
  activity: Activity[];
  gaps: SkillGap[];
}
