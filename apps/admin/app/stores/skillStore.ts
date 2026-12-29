import type { CatalogSkill } from "@skillmetry/core/types/authoring";
import { catalogSkills } from "~/mocks/skill.mock";

export const useSkillStore = defineStore("skill", () => {
  const skills = ref<CatalogSkill[]>(structuredClone(catalogSkills));

  const nameOf = (id: string) => skills.value.find((item) => item.id === id)?.name ?? id;

  const save = (input: CatalogSkill) => {
    if (skillIssues(input, skills.value).length) return false;
    const skill = { ...input, name: input.name.trim(), prerequisiteIds: [...input.prerequisiteIds] };
    const index = skills.value.findIndex((item) => item.id === skill.id);
    const before = index === -1 ? undefined : skills.value[index];
    useAuditStore().record(before ? "updated" : "created", "skill", skill.name, before, skill);
    if (before) skills.value[index] = skill;
    else skills.value.push(skill);
    return true;
  };

  return { skills, nameOf, save };
});
