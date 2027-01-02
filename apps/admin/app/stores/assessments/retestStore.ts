import type { AuthResult } from "@skillmetry/core/types/auth";
import type { RetestTrigger } from "@skillmetry/core/types/learning";
import type { ScheduledRetest } from "~/types/assessments/retest";

/** One candidate's re-tests at a time. */
export const useRetestStore = defineStore("retest", () => {
  const api = `${useRuntimeConfig().public.apiBaseUrl}/admin`;
  const fail = useAdminFailure();
  // useRequestFetch sends the admin's cookie during server rendering.
  const request = useRequestFetch();
  const retests = ref<ScheduledRetest[]>([]);
  const candidateId = ref("");

  const path = () => `${api}/candidates/${encodeURIComponent(candidateId.value)}/retests`;
  const refresh = async () => {
    retests.value = (await request<{ retests: ScheduledRetest[] }>(path())).retests;
  };

  const run = async (work: () => Promise<unknown>): Promise<AuthResult> => {
    try {
      await work();
      return { ok: true };
    } catch (error) {
      return fail(error);
    }
  };

  const load = (id: string) => {
    candidateId.value = id;
    retests.value = [];
    return run(refresh);
  };

  /** The one still waiting or running for an assigned assessment. */
  const pending = (assignmentId: string) =>
    retests.value.find((item) => item.assignmentId === assignmentId && item.state !== "published");

  const schedule = (assignmentId: string, trigger: RetestTrigger) =>
    run(async () => {
      await atLeast($fetch(path(), { method: "POST", body: { assignmentId, trigger } }));
      await refresh();
    });

  const reschedule = (id: string, trigger: RetestTrigger) =>
    run(async () => {
      await atLeast($fetch(`${api}/retests/${encodeURIComponent(id)}`, { method: "PUT", body: { trigger } }));
      await refresh();
    });

  const cancel = (id: string) =>
    run(async () => {
      await atLeast($fetch(`${api}/retests/${encodeURIComponent(id)}`, { method: "DELETE" }));
      await refresh();
    });

  return { retests, load, pending, schedule, reschedule, cancel };
});
