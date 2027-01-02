import type { RoadmapContent, RoadmapModuleDraft, VersionedDoc } from "@skillmetry/core/types/authoring";
import type { Recommendation } from "~/types/system/insights";

export type RoadmapDoc = VersionedDoc<RoadmapContent> & { isDefault: boolean };

export interface TraineeRoadmap {
  name: string;
  progress: number;
  stage: { number: number; id: string; name: string } | null;
  modules: (RoadmapModuleDraft & { state: "done" | "current" | "locked" })[];
}

export interface TraineeRoadmapView {
  roadmap: TraineeRoadmap | null;
  recommendation: Recommendation | null;
}
