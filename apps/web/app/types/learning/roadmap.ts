export type ModuleState = "done" | "current" | "locked";

export interface RoadmapModule {
  title: string;
  state: ModuleState;
  resources: string[];
}

export interface RoadmapStage {
  number: number;
  name: string;
  state: ModuleState;
  modules: RoadmapModule[];
}
