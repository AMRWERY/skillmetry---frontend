import type { AuthResult } from "@skillmetry/core/types/auth";
import type { CandidateAssignment } from "~/types/assessments/assessment";
import type { Candidate, CandidateChanges, CandidateDetail } from "~/types/candidates/candidate";
import type { Trainee, TraineeFilterValues } from "~/types/candidates/trainee";

/** The registered candidates; their results and roadmap come from the insight store. */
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

  const insights = useInsightStore();
  const toRow = (item: Candidate): Trainee => {
    const facts = insights.find(item.id);
    return {
      id: item.id,
      name: item.name,
      cohort: item.cohort,
      stage: facts?.stage ?? null,
      assessment: facts?.assessment
        ? {
            name: facts.assessment,
            score: facts.score,
            verified: insights.required.filter((skill) => facts.skills[skill.id] !== undefined).length,
            expected: insights.required.length,
          }
        : null,
      roadmapProgress: facts?.progress ?? null,
      status: facts?.status ?? "notAssessed",
      minutesSinceActivity: Math.max(0, Math.round((Date.now() - Date.parse(item.lastActiveAt ?? item.createdAt)) / 60_000)),
    };
  };
  const rows = computed(() => candidates.value.map(toRow));

  /** The rows that pass the list's search box and filters. */
  const filtered = ({ search, status, stage, cohort }: TraineeFilterValues) => {
    const query = search.trim().toLowerCase();
    const matches = (filter: string, value: string) => filter === "all" || filter === value;
    return rows.value.filter(
      (row) =>
        `${row.name} ${candidateCode(row.id)}`.toLowerCase().includes(query) &&
        matches(status, row.status) &&
        matches(stage, String(row.stage?.number ?? "pending")) &&
        matches(cohort, row.cohort),
    );
  };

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
      const [list] = await Promise.all([request<{ candidates: Candidate[] }>(base), insights.load()]);
      candidates.value = list.candidates;
      loaded.value = true;
    });

  const open = (id: string) => {
    // Opening the same candidate again is a refresh: keep what is on screen meanwhile.
    if (current.value?.id !== id) {
      current.value = null;
      assignments.value = [];
    }
    return attempt(async () => {
      current.value = (await request<{ candidate: CandidateDetail }>(`${base}/${encodeURIComponent(id)}`)).candidate;
      assignments.value = (await request<{ assignments: CandidateAssignment[] }>(`${base}/${encodeURIComponent(id)}/assignments`)).assignments;
    });
  };

  const save = async (id: string, changes: CandidateChanges): Promise<AuthResult> => {
    try {
      const { candidate } = await atLeast($fetch<{ candidate: CandidateDetail }>(`${base}/${id}`, { method: "PATCH", body: changes }));
      current.value = candidate;
      return { ok: true };
    } catch (error) {
      return fail(error);
    }
  };

  const assign = async (id: string, assessmentId: string, dueOn: string): Promise<AuthResult> => {
    try {
      const body = { assessmentId, dueOn };
      assignments.value = (await atLeast($fetch<{ assignments: CandidateAssignment[] }>(`${base}/${id}/assignments`, { method: "POST", body }))).assignments;
      return { ok: true };
    } catch (error) {
      return fail(error);
    }
  };

  return { filtered, assignments, assign, candidates, rows, current, loaded, failure, load, open, save };
});
