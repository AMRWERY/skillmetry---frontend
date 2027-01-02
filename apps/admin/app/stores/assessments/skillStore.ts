import type { AuthResult } from "@skillmetry/core/types/auth";
import type { CatalogSkill } from "@skillmetry/core/types/authoring";

/** The skill catalog, kept by the API. */
export const useSkillStore = defineStore("skill", () => {
  const base = `${useRuntimeConfig().public.apiBaseUrl}/admin/skills`;
  const fail = useAdminFailure();
  // useRequestFetch sends the admin's cookie when a page loads this during server rendering.
  const request = useRequestFetch();
  const skills = ref<CatalogSkill[]>([]);
  const loaded = ref(false);
  /** Why the catalog could not be loaded; "" when it was. */
  const failure = ref("");

  const nameOf = (id: string) => skills.value.find((item) => item.id === id)?.name ?? id;

  const load = async () => {
    try {
      skills.value = (await request<{ skills: CatalogSkill[] }>(base)).skills;
      loaded.value = true;
      failure.value = "";
    } catch (error) {
      const result = await fail(error);
      if (!result.ok) failure.value = result.code;
    }
  };

  /** An empty id creates a skill. */
  const save = async (input: CatalogSkill): Promise<AuthResult> => {
    const issues = skillIssues(input, skills.value);
    if (issues.length) {
      return { ok: false, code: "VALIDATION", fieldErrors: Object.fromEntries(issues.map((issue) => [issue, issue])) };
    }
    const { id, ...body } = input;
    const before = skills.value.find((item) => item.id === id);
    try {
      const { skill } = await atLeast($fetch<{ skill: CatalogSkill }>(id ? `${base}/${id}` : base, {
        method: id ? "PUT" : "POST",
        body,
      }));
      const index = skills.value.findIndex((item) => item.id === skill.id);
      if (index === -1) skills.value.push(skill);
      else skills.value[index] = skill;
      useAuditStore().record(before ? "updated" : "created", "skill", skill.name, before, skill);
      return { ok: true };
    } catch (error) {
      return fail(error);
    }
  };

  return { skills, loaded, failure, nameOf, load, save };
});
