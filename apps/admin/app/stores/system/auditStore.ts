import type { AuditEntry } from "@skillmetry/core/types/admin";

/** What the admin did, as the server recorded it. */
export const useAuditStore = defineStore("audit", () => {
  const url = `${useRuntimeConfig().public.apiBaseUrl}/admin/audit`;
  const fail = useAdminFailure();
  const entries = ref<AuditEntry[]>([]);
  /** Why the log could not be loaded; "" when it was. */
  const failure = ref("");

  const load = async () => {
    try {
      entries.value = (await $fetch<{ entries: AuditEntry[] }>(url)).entries;
      failure.value = "";
    } catch (error) {
      const result = await fail(error);
      if (!result.ok) failure.value = result.code;
    }
  };

  return { entries, failure, load };
});
