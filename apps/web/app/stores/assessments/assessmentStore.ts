import type { Assessment, Result, SkillResult } from "~/types/assessments/assessment";

/** What was assigned to this candidate, and the results published so far. */
export const useAssessmentStore = defineStore("assessment", () => {
  const base = `${useRuntimeConfig().public.apiBaseUrl}/me`;
  const fail = useCandidateFailure();
  // useRequestFetch sends the candidate's cookie during server rendering.
  const request = useRequestFetch();
  const assessments = ref<Assessment[]>([]);
  const results = ref<Result[]>([]);
  const skills = ref<SkillResult[]>([]);
  /** Why the last load failed; "" when it did not. */
  const failure = ref("");

  const find = (id: string) => assessments.value.find((item) => item.id === id);
  /** Waiting to be taken: a first try or an open re-test. */
  const isOpen = (item: Assessment) => item.state === "open" || item.retest?.state === "open";

  const load = async () => {
    try {
      const [list, published] = await Promise.all([
        request<{ assessments: Assessment[] }>(`${base}/assessments`),
        request<{ results: Result[]; skills: SkillResult[] }>(`${base}/results`),
      ]);
      assessments.value = list.assessments;
      results.value = published.results;
      skills.value = published.skills;
      failure.value = "";
    } catch (error) {
      failure.value = fail(error).code;
    }
  };

  const reset = () => {
    assessments.value = [];
    results.value = [];
    skills.value = [];
  };

  return { assessments, results, skills, failure, find, isOpen, load, reset };
});
