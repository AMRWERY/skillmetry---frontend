<template>
  <div class="sm-stagger space-y-6">
    <page-heading :title="t('cohort.title')" :subtitle="t('cohort.subtitle')">
      <VRefreshButton :refresh="reload" />
      <nuxt-link-locale to="/staff/assessments" class="sm-btn sm-btn-primary">
        <Icon name="material-symbols:add" class="size-4" />{{ t("cohort.newAssessment") }}
      </nuxt-link-locale>
    </page-heading>

    <p v-if="insights.failure" class="sm-card p-5 text-sm text-danger" role="alert">{{ t(authErrorKey(insights.failure)) }}</p>
    <template v-if="pending">
      <VSkeletonStats />
      <div class="grid items-start gap-5 xl:grid-cols-3">
        <VSkeletonTable class="xl:col-span-2" :columns="5" />
        <div class="space-y-5">
          <VSkeletonPanel :rows="3" />
          <VSkeletonPanel :rows="4" bars />
        </div>
      </div>
    </template>
    <template v-else>
      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <VStatCard v-for="stat in stats" v-bind="stat" :key="stat.key" />
      </div>

      <div class="grid items-start gap-5 xl:grid-cols-3">
        <trainee-matrix class="min-w-0 xl:col-span-2" :trainees="trainees" :required="insights.required.map((skill) => skill.id)" />
        <div class="space-y-5">
          <stage-recommendation :trainee="recommended" @decide="decide" />
          <skill-coverage-card :items="insights.coverage(trainees)" :total="trainees.length" />
        </div>
      </div>
    </template>
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const route = useRoute();
const insights = useInsightStore();
const roadmap = useTraineeRoadmapStore();
const { show } = useToastStore();
const { pending, reload } = useLoad(insights.load);

const trainees = computed(() => insights.inCohort(String(route.params.id)));
const recommended = computed(() => trainees.value.find((item) => item.recommendation) ?? null);

const decide = async (decision: "approve" | "hold") => {
  const trainee = recommended.value;
  if (!trainee?.recommendation) return;
  const { attemptId } = trainee.recommendation;
  const loaded = await roadmap.load(trainee.id);
  const result = loaded.ok ? await roadmap.decide(attemptId, decision) : loaded;
  await insights.load();
  show(result.ok ? t(`profile.recommendation.${decision}Done`) : t(authErrorKey(result.code)));
};

const stats = computed(() => {
  const all = trainees.value;
  const scores = all.flatMap((item) => item.score ?? []);
  const missing = all.reduce((sum, item) => sum + insights.required.filter((skill) => item.skills[skill.id] === undefined).length, 0);
  const card = (key: string, icon: string, tone: "success" | "info" | "warning" | "neutral", value: string) => ({
    key,
    tone,
    value,
    note: "",
    icon: `material-symbols:${icon}`,
    label: t(`cohort.stats.${key}.label`),
    description: t(`cohort.stats.${key}.description`),
  });
  return [
    card("readiness", "analytics-outline", "success", scores.length ? `${Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)}%` : "—"),
    card("pending", "fact-check-outline", "info", String(all.reduce((sum, item) => sum + item.pendingReviews, 0))),
    card("approvals", "verified-user-outline", "warning", String(all.filter((item) => item.recommendation).length)),
    card("gaps", "pending-actions", "neutral", String(missing)),
  ];
});

definePageMeta({ layout: "staff", crumbs: ["cohort.name", "nav.overview"] });

useSeoMeta({
  title: () => t("cohort.title"),
  ogTitle: () => t("cohort.title"),
  description: () => t("cohort.subtitle"),
  ogDescription: () => t("cohort.subtitle"),
});
</script>
