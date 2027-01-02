<template>
  <div class="sm-stagger space-y-5">
    <page-heading :title="t('dashboard.title')" :subtitle="t('dashboard.subtitle')">
      <select v-model="cohort" class="sm-btn sm-btn-secondary" :aria-label="t('dashboard.filters.cohort')">
        <option value="">{{ t("dashboard.filters.allCohorts") }}</option>
        <option v-for="id in insights.cohorts" :key="id" :value="id">{{ t("cohort.name", { id }) }}</option>
      </select>
      <select v-model="days" class="sm-btn sm-btn-secondary" :aria-label="t('dashboard.filters.range')">
        <option v-for="value in [7, 30, 90]" :key="value" :value="value">{{ t("dashboard.filters.lastDays", { n: value }) }}</option>
      </select>
      <VRefreshButton :refresh="reload" />
    </page-heading>

    <p v-if="insights.failure" class="sm-card p-5 text-sm text-danger" role="alert">{{ t(authErrorKey(insights.failure)) }}</p>
    <dashboard-skeleton v-if="pending" />
    <div v-else class="space-y-5">
      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <VStatCard v-for="stat in stats" v-bind="stat" :key="stat.key" />
      </div>
      <div class="grid gap-5 xl:grid-cols-5">
        <trainee-progress-card class="xl:col-span-3" :stages="insights.stageProgress" :not-assessed="notAssessed" />
        <review-queue-card class="xl:col-span-2" :reviews="queue.slice(0, 4)" :total="queue.length" />
      </div>
      <div class="grid gap-5 xl:grid-cols-2">
        <activity-card :items="activity" />
        <skill-gap-card :gaps="insights.gaps" :total="insights.data.trainees.length" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const localePath = useLocalePath();
const insights = useInsightStore();
const reviews = useReviewStore();

const refresh = () => Promise.all([insights.load(), reviews.load()]);
const { pending, reload } = useLoad(refresh);

const cohort = ref("");
watch(cohort, (id) => {
  if (id) navigateTo(localePath(`/staff/cohorts/${encodeURIComponent(id)}`));
});

const days = ref(30);
const activity = computed(() =>
  insights.data.activity.filter((item) => Date.now() - Date.parse(item.at) <= days.value * 86_400_000).slice(0, 6),
);

/** Oldest first: the longest wait is marked first. */
const queue = computed(() =>
  reviews.rows.filter((item) => item.state === "needsReview").sort((a, b) => a.submittedOn.localeCompare(b.submittedOn)),
);

const notAssessed = computed(() => insights.data.trainees.filter((item) => item.score === null).length);

const stats = computed(() => {
  const all = insights.data.trainees;
  const recent = all.filter((item) => Date.now() - Date.parse(item.createdAt) <= 30 * 86_400_000).length;
  const assessed = all.length - notAssessed.value;
  const passing = all.filter((item) => item.score !== null && item.score >= 60).length;
  const count = (state: string) => all.filter((item) => item.assessmentState === state).length;
  const card = (key: string, icon: string, tone: "info" | "warning" | "success", value: string, note: string, description: string) => ({
    key,
    tone,
    value,
    note,
    description,
    icon: `material-symbols:${icon}`,
    label: t(`dashboard.stats.${key}.label`),
  });
  return [
    card("activeTrainees", "group-outline", "info", String(all.length), t("dashboard.stats.activeTrainees.note", { n: recent }), t("dashboard.stats.activeTrainees.description", { n: assessed })),
    card("inProgress", "terminal", "info", String(count("inProgress")), t("dashboard.stats.inProgress.note", { n: all.filter((item) => item.running).length }), t("dashboard.stats.inProgress.description", { n: count("notStarted") })),
    card("waiting", "fact-check-outline", "warning", String(queue.value.length), "", t("dashboard.stats.waiting.description")),
    card("passing", "route-outline", "success", assessed ? `${percentOf(passing, assessed)}%` : "—", assessed ? `${passing} / ${assessed}` : "", t("dashboard.stats.passing.description")),
  ];
});

definePageMeta({ layout: "staff", crumbs: ["nav.staffDashboard"] });

useSeoMeta({
  title: () => t("dashboard.title"),
  ogTitle: () => t("dashboard.title"),
  description: () => t("dashboard.subtitle"),
  ogDescription: () => t("dashboard.subtitle"),
});
</script>
