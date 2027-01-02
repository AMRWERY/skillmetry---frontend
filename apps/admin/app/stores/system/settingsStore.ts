import type { AuthResult } from "@skillmetry/core/types/auth";

export const useSettingsStore = defineStore("settings", () => {
  const url = `${useRuntimeConfig().public.apiBaseUrl}/admin/settings`;
  const fail = useAdminFailure();
  const organization = ref("");
  /** Why the settings could not be loaded; "" when they were. */
  const failure = ref("");

  const load = async () => {
    try {
      organization.value = (await $fetch<{ settings: { organization: string } }>(url)).settings.organization;
      failure.value = "";
    } catch (error) {
      const result = await fail(error);
      if (!result.ok) failure.value = result.code;
    }
  };

  const save = async (name: string): Promise<AuthResult> => {
    try {
      const body = { organization: name.trim() };
      organization.value = (await atLeast($fetch<{ settings: { organization: string } }>(url, { method: "PUT", body }))).settings.organization;
      return { ok: true };
    } catch (error) {
      return fail(error);
    }
  };

  return { organization, failure, load, save };
});
