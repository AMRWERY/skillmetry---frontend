import type { RoadmapContent } from "@skillmetry/core/types/authoring";
import { roadmapDocs } from "~/mocks/roadmap.mock";

export const useRoadmapStore = defineStore("roadmap", () => {
  const { docs, find, add, saveContent, publish, startDraft } = useVersionedDocs<RoadmapContent>(
    roadmapDocs,
    "roadmap",
    (content) => !roadmapIssues(content).length,
  );

  const create = () => add({ name: "", modules: [] });

  return { docs, find, create, saveContent, publish, startDraft };
});
