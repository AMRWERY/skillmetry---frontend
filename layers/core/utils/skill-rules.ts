import type { CatalogSkill, SkillIssue } from "../types/authoring.ts";

const isPercent = (value: number) => Number.isInteger(value) && value >= 0 && value <= 100;

function loops(skill: CatalogSkill, all: CatalogSkill[]): boolean {
  const seen = new Set<string>();
  const queue = [...skill.prerequisiteIds];
  while (queue.length) {
    const id = queue.pop()!;
    if (id === skill.id) return true;
    if (seen.has(id)) continue;
    seen.add(id);
    queue.push(...(all.find((item) => item.id === id)?.prerequisiteIds ?? []));
  }
  return false;
}

export function skillIssues(skill: CatalogSkill, all: CatalogSkill[]): SkillIssue[] {
  const issues: SkillIssue[] = [];
  const name = skill.name.trim().toLowerCase();
  if (!name) issues.push("name");
  else if (all.some((item) => item.id !== skill.id && item.name.trim().toLowerCase() === name))
    issues.push("duplicate");
  if (
    !isPercent(skill.theoryWeight) ||
    !isPercent(skill.practicalWeight) ||
    skill.theoryWeight + skill.practicalWeight !== 100
  )
    issues.push("weights");
  if (!isPercent(skill.minCoverage)) issues.push("coverage");
  if (loops(skill, all)) issues.push("cycle");
  return issues;
}
