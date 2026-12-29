import type { RoadmapContent, RoadmapIssue } from "../types/authoring.ts";
import { isPositive, isWebUrl } from "./validate.ts";

export function roadmapIssues(content: RoadmapContent): RoadmapIssue[] {
  const issues: RoadmapIssue[] = [];
  const filled = (lines: string[]) => lines.some((line) => line.trim());
  if (!content.name.trim()) issues.push({ code: "name" });
  if (!content.modules.length) issues.push({ code: "noModules" });

  content.modules.forEach((module, index) => {
    const add = (code: RoadmapIssue["code"]) => issues.push({ code, moduleId: module.id });
    const earlier = content.modules.slice(0, index).map((item) => item.id);
    if (!module.title.trim()) add("title");
    if (!filled(module.objectives)) add("objectives");
    if (!isPositive(module.effortHours)) add("effort");
    if (!filled(module.lessons) && !filled(module.tasks)) add("work");
    if (!filled(module.criteria)) add("criteria");
    if (module.prerequisiteIds.some((id) => !earlier.includes(id))) add("prerequisiteOrder");
    if (module.resources.some((item) => !item.title.trim() || !isWebUrl(item.url.trim()))) add("url");
  });
  return issues;
}
