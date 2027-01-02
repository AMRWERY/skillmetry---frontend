import type { Tone } from "@skillmetry/ui/types/proficiency";

export interface StageProgress {
  stage: number;
  title: string;
  completed: number;
  total: number;
}

export interface SkillGap {
  id: string;
  skill: string;
  below: number;
  notAssessed: number;
  tone: Tone;
}
