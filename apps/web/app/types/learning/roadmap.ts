import type { RoadmapModuleDraft } from "@skillmetry/core/types/authoring";

export type ModuleState = "done" | "current" | "locked";

export type RoadmapModule = RoadmapModuleDraft & { state: ModuleState };

export interface Roadmap {
  name: string;
  progress: number;
  stage: { number: number; id: string; name: string } | null;
  modules: RoadmapModule[];
}
