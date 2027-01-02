import type { AuthResult } from "@skillmetry/core/types/auth";
import type { ReviewDetail, ReviewDraft, ReviewRow } from "~/types/assessments/review";

/** Submitted attempts, from the API. Scores exist only once a review is published. */
export const useReviewStore = defineStore("review", () => {
  const base = `${useRuntimeConfig().public.apiBaseUrl}/admin/reviews`;
  const fail = useAdminFailure();
  // useRequestFetch sends the admin's cookie during server rendering.
  const request = useRequestFetch();
  const rows = ref<ReviewRow[]>([]);
  const current = ref<ReviewDetail | null>(null);
  const loaded = ref(false);
  /** Why the last load failed; "" when it did not. */
  const failure = ref("");

  const waiting = computed(() => rows.value.filter((item) => item.state === "needsReview").length);
  const byTrainee = (candidateId: string) => rows.value.filter((item) => item.candidateId === candidateId);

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
      rows.value = (await request<{ reviews: ReviewRow[] }>(base)).reviews;
      loaded.value = true;
    });

  const open = (id: string) => {
    current.value = null;
    return attempt(async () => {
      current.value = (await request<{ review: ReviewDetail }>(`${base}/${encodeURIComponent(id)}`)).review;
    });
  };

  const publish = async (id: string, draft: ReviewDraft): Promise<AuthResult> => {
    try {
      const path = `${base}/${encodeURIComponent(id)}`;
      current.value = (await atLeast($fetch<{ review: ReviewDetail }>(path, { method: "PUT", body: draft }))).review;
      await load();
      return { ok: true };
    } catch (error) {
      return fail(error);
    }
  };

  return { rows, current, loaded, failure, waiting, byTrainee, load, open, publish };
});
