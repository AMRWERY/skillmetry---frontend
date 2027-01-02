<template>
  <div class="mx-auto max-w-4xl px-4 py-8 sm:px-6">
    <page-heading :title="t('results.heading')" :lead="t('results.lead')" />

    <div v-if="pending" class="grid gap-4">
      <VSkeletonPanel :rows="3" bars />
      <VSkeletonPanel :rows="3" />
    </div>
    <template v-else>
    <p v-if="store.failure" class="sm-card p-5 text-sm text-danger" role="alert">
      {{ t("assessments.loadFailed") }}
    </p>
    <p v-if="waiting" class="mb-4 rounded-lg bg-info/15 p-4 text-sm">{{ t("results.pending") }}</p>
    <VEmptyState v-if="!store.failure && !store.results.length" class="sm-card" icon="material-symbols:bar-chart" :message="t('results.empty')" />

    <template v-else-if="store.results.length">
      <section class="sm-card p-5">
        <h2 class="text-sm font-bold">{{ t("results.skills") }}</h2>
        <ul class="sm-stagger mt-4 grid gap-5">
          <li v-for="item in store.skills" :key="item.skillId">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <p class="text-sm font-semibold" dir="auto">{{ item.name }}</p>
              <p class="flex items-center gap-2">
                <VBadge :tone="proficiencyTone(item.score)">{{
                  t(`bands.${proficiencyBand(item.score)}`)
                }}</VBadge>
                <span class="sm-num text-sm font-bold">{{ item.score }}%</span>
              </p>
            </div>
            <VProgress class="mt-2" :value="item.score" :label="item.name" />
            <p class="mt-2 text-xs text-content-muted">{{ formatDate(item.assessedOn, locale) }}</p>
          </li>
        </ul>
      </section>

      <section class="sm-card mt-4 p-5">
        <h2 class="text-sm font-bold">{{ t("results.published") }}</h2>
        <ul class="mt-3 divide-y divide-border">
          <li v-for="item in store.results" :key="item.id" class="flex items-center justify-between gap-3 py-3">
            <div>
              <p class="text-sm font-semibold" dir="auto">{{ item.title }}</p>
              <p class="text-xs text-content-muted">{{ formatDate(item.publishedOn, locale) }}</p>
              <p v-if="item.feedback" class="mt-1 text-sm leading-relaxed text-content-secondary" dir="auto">
                {{ item.feedback }}
              </p>
            </div>
            <span class="sm-num text-lg font-bold">{{ item.score }}%</span>
          </li>
        </ul>
      </section>

      <section v-for="item in compared" :key="item.id" class="sm-card mt-4 p-5">
        <h2 class="text-sm font-bold">{{ t("comparison.heading") }} · <bdi>{{ item.title }}</bdi></h2>
        <VScoreComparison class="mt-3" :rows="item.rows" :names="item.names" />
      </section>
    </template>
    </template>
  </div>
</template>

<script lang="ts" setup>
const { t, locale } = useI18n();
const store = useAssessmentStore();
const pending = useCandidateWork();

const waiting = computed(() =>
  store.assessments.some((item) => item.state === "submitted" || item.retest?.state === "submitted"),
);

/** The first and the latest published try of every assessment taken more than once. */
const compared = computed(() =>
  store.assessments.flatMap((assessment) => {
    const tries = store.results
      .filter((item) => item.assessmentId === assessment.id)
      .sort((a, b) => a.attempt - b.attempt);
    if (tries.length < 2) return [];
    const [first, latest] = [tries[0]!, tries.at(-1)!];
    const scores = (skills: typeof first.skills) => skills.map((item) => ({ skill: item.skillId, score: item.score }));
    const names = Object.fromEntries([...first.skills, ...latest.skills].map((item) => [item.skillId, item.name]));
    return [{ id: assessment.id, title: assessment.title, names, rows: compareScores(scores(first.skills), scores(latest.skills)) }];
  }),
);

useSeoMeta({
  title: () => t("results.seo.title"),
  ogTitle: () => t("results.seo.title"),
  description: () => t("results.seo.description"),
  ogDescription: () => t("results.seo.description"),
});

definePageMeta({
  middleware: "trainee",
});
</script>
