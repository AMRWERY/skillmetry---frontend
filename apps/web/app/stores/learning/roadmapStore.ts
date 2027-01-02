import type { Roadmap } from "~/types/learning/roadmap";

/** The signed-in candidate's roadmap; the admin moves them through it. */
export const useRoadmapStore = defineStore("roadmap", () => {
  const url = `${useRuntimeConfig().public.apiBaseUrl}/me/roadmap`;
  const fail = useCandidateFailure();
  /** Null while none is published. */
  const roadmap = ref<Roadmap | null>(null);
  /** Why the last load failed; "" when it did not. */
  const failure = ref("");

  const load = async () => {
    try {
      roadmap.value = (await $fetch<{ roadmap: Roadmap | null }>(url)).roadmap;
      failure.value = "";
    } catch (error) {
      failure.value = fail(error).code;
    }
  };

  const reset = () => {
    roadmap.value = null;
  };

  return { roadmap, failure, load, reset };
});
