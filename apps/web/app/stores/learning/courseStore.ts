import type { AuthResult } from "@skillmetry/core/types/auth";
import type { AssignmentStatus } from "@skillmetry/core/types/learning";
import type { AssignedCourse } from "~/types/learning/course";

type Received = Omit<AssignedCourse, "overdue">;

export const useCourseStore = defineStore("course", () => {
  const base = `${useRuntimeConfig().public.apiBaseUrl}/me/courses`;
  const fail = useCandidateFailure();
  // useRequestFetch sends the candidate's cookie during server rendering.
  const request = useRequestFetch();
  const assignments = ref<Received[]>([]);
  /** Why the last load failed; "" when it did not. */
  const failure = ref("");

  /** Unfinished first, then by due date. */
  const rows = computed<AssignedCourse[]>(() => {
    const today = todayIso();
    return assignments.value
      .map((item) => ({ ...item, overdue: isOverdue(item, today) }))
      .sort(
        (a, b) =>
          Number(a.status === "done") - Number(b.status === "done") ||
          a.dueOn.localeCompare(b.dueOn),
      );
  });

  const load = async () => {
    try {
      assignments.value = (await request<{ assignments: Received[] }>(base)).assignments;
      failure.value = "";
    } catch (error) {
      failure.value = fail(error).code;
    }
  };

  const setStatus = async (id: string, status: AssignmentStatus): Promise<AuthResult> => {
    try {
      const path = `${base}/${encodeURIComponent(id)}`;
      assignments.value = (await $fetch<{ assignments: Received[] }>(path, { method: "PATCH", body: { status } })).assignments;
      return { ok: true };
    } catch (error) {
      return fail(error);
    }
  };

  const reset = () => {
    assignments.value = [];
  };

  return { rows, failure, load, setStatus, reset };
});
