import type { AuthResult } from "@skillmetry/core/types/auth";
import type { CandidateAssignment } from "~/types/assessment";
import type { Candidate, CandidateChanges, CandidateDetail } from "~/types/candidate";
import type { Trainee } from "~/types/trainee";

/** The registered candidates. Stage, assessment and progress stay empty until those parts exist. */
export const useCandidateStore = defineStore("candidate", () => {
  const base = `${useRuntimeConfig().public.apiBaseUrl}/admin/candidates`;
  const fail = useAdminFailure();
  // useRequestFetch sends the admin's cookie during server rendering.
  const request = useRequestFetch();
  const candidates = ref<Candidate[]>([]);
  const current = ref<CandidateDetail | null>(null);
  const assignments = ref<CandidateAssignment[]>([]);
  const loaded = ref(false);
  /** Why the last load failed; "" when it did not. */
  const failure = ref("");

  const toRow = (item: Candidate): Trainee => ({
    id: item.id,
    name: item.name,
    cohort: item.cohort,
    stage: null,
    assessment: null,
    roadmapProgress: null,
    status: "notAssessed",
    minutesSinceActivity: Math.max(0, Math.round((Date.now() - Date.parse(item.lastActiveAt ?? item.createdAt)) / 60_000)),
  });
  const rows = computed(() => candidates.value.map(toRow));

  const attempt = async (work: () => Promise<void>): Promise<AuthResult> => {
    try {
      await work();
      failure.value = "";
      return { ok: true };
    } catch (error) {
      const result = await fail(error);
      if (!result.ok) failure.value = result.code;
      return result;
    }
  };

  const load = () =>
    attempt(async () => {
      candidates.value = (await request<{ candidates: Candidate[] }>(base)).candidates;
      loaded.value = true;
    });

  const open = (id: string) => {
    current.value = null;
    assignments.value = [];
    return attempt(async () => {
      current.value = (await request<{ candidate: CandidateDetail }>(`${base}/${encodeURIComponent(id)}`)).candidate;
      assignments.value = (await request<{ assignments: CandidateAssignment[] }>(`${base}/${encodeURIComponent(id)}/assignments`)).assignments;
    });
  };

  const save = async (id: string, changes: CandidateChanges): Promise<AuthResult> => {
    try {
      const { candidate } = await $fetch<{ candidate: CandidateDetail }>(`${base}/${id}`, { method: "PATCH", body: changes });
      current.value = candidate;
      return { ok: true };
    } catch (error) {
      return fail(error);
    }
  };

  const assign = async (id: string, assessmentId: string, dueOn: string): Promise<AuthResult> => {
    try {
      const body = { assessmentId, dueOn };
      assignments.value = (await $fetch<{ assignments: CandidateAssignment[] }>(`${base}/${id}/assignments`, { method: "POST", body })).assignments;
      return { ok: true };
    } catch (error) {
      return fail(error);
    }
  };

  return { assignments, assign, candidates, rows, current, loaded, failure, load, open, save };
});
