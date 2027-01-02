import type { AuthResult } from "@skillmetry/core/types/auth";
import type { ReviewDetail } from "~/types/assessments/review";
import type { ActivityEvent } from "~/types/system/insights";
import type { TraineeRoadmapView } from "~/types/learning/roadmap";

/** One candidate's roadmap, suggestion and history. */
export const useTraineeRoadmapStore = defineStore("traineeRoadmap", () => {
  const base = `${useRuntimeConfig().public.apiBaseUrl}/admin/candidates`;
  const fail = useAdminFailure();
  const view = ref<TraineeRoadmapView>({ roadmap: null, recommendation: null });
  const activity = ref<ActivityEvent[]>([]);
  const candidateId = ref("");
  /** What the candidate was told about their latest published attempt. */
  const feedback = ref<{ title: string; body: string } | null>(null);
  const reviews = `${useRuntimeConfig().public.apiBaseUrl}/admin/reviews`;
  const url = (rest: string) => `${base}/${encodeURIComponent(candidateId.value)}${rest}`;

  const run = async (work: () => Promise<void>): Promise<AuthResult> => {
    try {
      await work();
      return { ok: true };
    } catch (error) {
      return fail(error);
    }
  };

  const load = (id: string) => {
    if (candidateId.value !== id) {
      view.value = { roadmap: null, recommendation: null };
      activity.value = [];
      feedback.value = null;
    }
    candidateId.value = id;
    return run(async () => {
      const [next, history] = await Promise.all([
        $fetch<TraineeRoadmapView>(url("/roadmap")),
        $fetch<{ activity: ActivityEvent[] }>(url("/activity")),
      ]);
      view.value = next;
      activity.value = history.activity;
    });
  };

  const setDone = (done: string[]) =>
    run(async () => {
      view.value = await atLeast($fetch<TraineeRoadmapView>(url("/roadmap"), { method: "PUT", body: { done } }));
    });

  const decide = (attemptId: string, decision: "approve" | "hold") =>
    run(async () => {
      const path = url("/roadmap/decision");
      view.value = await atLeast($fetch<TraineeRoadmapView>(path, { method: "POST", body: { attemptId, decision } }));
    });

  const loadFeedback = (attemptId: string | undefined) => {
    if (!attemptId) {
      feedback.value = null;
      return Promise.resolve<AuthResult>({ ok: true });
    }
    return run(async () => {
      const { review } = await $fetch<{ review: ReviewDetail }>(`${reviews}/${encodeURIComponent(attemptId)}`);
      feedback.value = review.feedback ? { title: review.title, body: review.feedback } : null;
    });
  };

  return { view, activity, feedback, load, loadFeedback, setDone, decide };
});
