<template>
  <div class="sm-stagger space-y-5">
    <div class="max-w-2xl">
      <h1 class="text-3xl font-bold">{{ t("reviews.title") }}</h1>
      <p class="mt-1 text-[13px] text-content-secondary">
        {{ t("reviews.subtitle") }}
      </p>
    </div>

    <div class="grid gap-4 sm:grid-cols-3">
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

    <review-table :rows="rows" />
  </div>
</template>

<script lang="ts" setup>
import { trainees } from "~/mocks/trainee.mock";

const { t } = useI18n();
const store = useReviewStore();

const states = ["all", "needsReview", "published"] as const;
const state = ref<(typeof states)[number]>("needsReview");
const cohort = ref("all");
const search = ref("");

const all = computed(() =>
  store.attempts
    .map((attempt) => {
      const test = store.testOf(attempt.testId)!;
      const trainee = trainees.find((x) => x.id === attempt.traineeId);
      return {
        id: attempt.id,
        title: test.title,
        kind: test.kind,
        trainee: trainee?.name ?? attempt.traineeId,
        cohort: trainee?.cohort ?? "",
        attempt: attempt.attempt,
        submittedOn: attempt.submittedOn,
        state: attempt.state,
        score: store.results(attempt.id).overall,
      };
    })
    .sort((a, b) => b.submittedOn.localeCompare(a.submittedOn)),
);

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
  ...[...new Set(trainees.map((x) => x.cohort))]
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

definePageMeta({ layout: "staff", crumbs: ["nav.reviewQueue"] });

useSeoMeta({
  title: () => t("reviews.title"),
  ogTitle: () => t("reviews.title"),
  description: () => t("reviews.subtitle"),
  ogDescription: () => t("reviews.subtitle"),
});
</script>
