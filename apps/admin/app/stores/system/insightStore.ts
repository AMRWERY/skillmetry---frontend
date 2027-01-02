import type { AuthResult } from "@skillmetry/core/types/auth";
import type { ReportTrainee } from "@skillmetry/core/types/admin";
import type { SkillCoverageItem } from "~/types/candidates/cohort";
import type { SkillGap, StageProgress } from "~/types/system/dashboard";
import type { Insights, TraineeInsight } from "~/types/system/insights";

/** Facts about every candidate. The dashboard, cohorts, reports and candidate screens are all views of it. */
export const useInsightStore = defineStore("insight", () => {
  const url = `${useRuntimeConfig().public.apiBaseUrl}/admin/insights`;
  const fail = useAdminFailure();
  const data = ref<Insights>({ trainees: [], modules: [], skills: [], activity: [] });
  const loaded = ref(false);
  /** Why the last load failed; "" when it did not. */
  const failure = ref("");

  const load = async (): Promise<AuthResult> => {
    try {
      data.value = await $fetch<Insights>(url);
      loaded.value = true;
      failure.value = "";
      return { ok: true };
    } catch (error) {
      const result = await fail(error);
      if (!result.ok) failure.value = result.code;
      return result;
    }
  };

  const find = (id: string) => data.value.trainees.find((item) => item.id === id);
  /** Required skills are what a candidate is expected to have been assessed on. */
  const required = computed(() => data.value.skills.filter((skill) => skill.required));

  const cohorts = computed(() => [...new Set(data.value.trainees.flatMap((item) => item.cohort || []))].sort());
  const inCohort = (cohort: string) => data.value.trainees.filter((item) => item.cohort === cohort);

  /** How many candidates have each roadmap module granted. */
  const stageProgress = computed<StageProgress[]>(() =>
    data.value.modules.map((module, index) => ({
      stage: index + 1,
      title: module.title,
      completed: data.value.trainees.filter((item) => item.done.includes(module.id)).length,
      total: data.value.trainees.length,
    })),
  );

  /** Required skills somebody is still weak in, or has not been assessed on. */
  const gaps = computed<SkillGap[]>(() =>
    required.value
      .map((skill) => {
        const trainees = data.value.trainees;
        const below = trainees.filter((item) => (item.skills[skill.id] ?? 60) < 60).length;
        const notAssessed = trainees.filter((item) => item.skills[skill.id] === undefined).length;
        const tone: SkillGap["tone"] = below ? "warning" : "info";
        return { id: skill.id, skill: skill.name, below, notAssessed, tone };
      })
      .filter((gap) => gap.below + gap.notAssessed > 0)
      .sort((a, b) => b.below + b.notAssessed - (a.below + a.notAssessed)),
  );

  const coverage = (trainees: TraineeInsight[]): SkillCoverageItem[] =>
    required.value.map((skill) => {
      const scores = trainees.flatMap((item) => item.skills[skill.id] ?? []);
      return {
        skill: skill.name,
        score: scores.length ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length) : null,
        assessed: scores.length,
        notAssessed: trainees.length - scores.length,
      };
    });

  const reportRows = computed<ReportTrainee[]>(() =>
    data.value.trainees.map((item) => ({
      id: item.id,
      name: item.name,
      cohort: item.cohort,
      stage: item.stage?.number ?? null,
      skills: Object.fromEntries(data.value.skills.map((skill) => [skill.id, item.skills[skill.id] ?? null])),
      roadmapProgress: item.progress,
      assessment: item.assessmentState,
      pendingReviews: item.pendingReviews,
      activeOn: (item.lastActiveAt ?? item.createdAt).slice(0, 10),
    })),
  );

  return { data, loaded, failure, required, cohorts, stageProgress, gaps, reportRows, load, find, inCohort, coverage };
});
