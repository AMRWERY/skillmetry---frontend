<template>
  <div class="sm-stagger space-y-5">
    <page-heading :title="t('reviews.title')" :subtitle="t('reviews.subtitle')">
      <VRefreshButton :refresh="store.load" />
    </page-heading>

    <VSkeletonStats v-if="pending" :count="3" />
    <div v-else class="grid gap-4 sm:grid-cols-3">
      <VStatCard
        v-for="stat in stats"
        :key="stat.key"
        :label="t(`reviews.stats.${stat.key}.label`)"
        :value="stat.value"
        note=""
        :description="t(`reviews.stats.${stat.key}.description`)"
        :icon="stat.icon"
        :tone="stat.tone"
      />
    </div>

    <div class="sm-card flex flex-wrap items-center gap-3 p-4">
      <VSegmented
        v-model="state"
        :label="t('reviews.filters.state')"
        :options="
          states.map((value) => ({
            value,
            label: t(`reviews.filters.${value}`),
          }))
        "
      />
      <VSelect
        v-model="cohort"
        :label="t('reviews.filters.cohort')"
        :options="cohorts"
      />
      <label
        class="flex h-9 w-full items-center gap-2 rounded-lg border border-border bg-canvas px-3 sm:ms-auto sm:w-64"
      >
        <Icon
          name="material-symbols:search"
          class="size-4 text-content-secondary"
        />
        <span class="sr-only">{{ t("reviews.filters.search") }}</span>
        <input
          v-model="search"
          type="search"
          class="w-full bg-transparent text-xs"
          :placeholder="t('reviews.filters.search')"
        />
      </label>
    </div>

    <p v-if="store.failure" class="sm-card p-5 text-sm text-danger" role="alert">
      {{ t(authErrorKey(store.failure)) }}
    </p>
    <VSkeletonCards :count="4" :lines="1" action v-if="pending && !store.failure" />
    <template v-else>
      <review-table v-if="!store.failure" :rows="rows" />
    </template>
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const store = useReviewStore();

const states = ["all", "needsReview", "published"] as const;
const state = ref<(typeof states)[number]>("needsReview");
const cohort = ref("all");
const search = ref("");

const all = computed(() => store.rows.map((row) => ({ ...row, trainee: row.candidate })));

const rows = computed(() => {
  const query = search.value.trim().toLowerCase();
  return all.value.filter(
    (row) =>
      (state.value === "all" || row.state === state.value) &&
      (cohort.value === "all" || row.cohort === cohort.value) &&
      `${row.trainee} ${row.title}`.toLowerCase().includes(query),
  );
});

const cohorts = computed(() => [
  { value: "all", label: t("common.all") },
  ...[...new Set(store.rows.map((x) => x.cohort).filter(Boolean))]
    .sort()
    .map((value) => ({ value, label: value })),
]);

const stats = computed(() => {
  const scores = all.value.flatMap((row) => row.score ?? []);
  const average = scores.length
    ? `${Math.round(scores.reduce((sum, x) => sum + x, 0) / scores.length)}%`
    : "—";
  return [
    {
      key: "waiting",
      value: String(store.waiting),
      icon: "material-symbols:fact-check-outline",
      tone: "warning" as const,
    },
    {
      key: "published",
      value: String(all.value.length - store.waiting),
      icon: "material-symbols:check-circle-outline",
      tone: "success" as const,
    },
    {
      key: "average",
      value: average,
      icon: "material-symbols:analytics-outline",
      tone: "info" as const,
    },
  ];
});

const pending = useLoad(() => store.load());

definePageMeta({
  layout: "staff",
  crumbs: ["nav.reviewQueue"],
});

useSeoMeta({
  title: () => t("reviews.title"),
  ogTitle: () => t("reviews.title"),
  description: () => t("reviews.subtitle"),
  ogDescription: () => t("reviews.subtitle"),
});
</script>
