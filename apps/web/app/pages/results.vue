<template>
  <div class="mx-auto max-w-4xl px-4 py-8 sm:px-6">
    <page-heading :title="t('results.heading')" :lead="t('results.lead')" />

    <section class="sm-card p-5">
      <h2 class="text-sm font-bold">{{ t("results.skills") }}</h2>
      <ul class="sm-stagger mt-4 grid gap-5">
        <li v-for="item in skills" :key="item.skill">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <p class="text-sm font-semibold" dir="ltr">{{ item.skill }}</p>
            <p class="flex items-center gap-2">
              <template v-if="item.score !== null">
                <VBadge :tone="proficiencyTone(item.score)">{{
                  t(`bands.${proficiencyBand(item.score)}`)
                }}</VBadge>
                <span class="sm-num text-sm font-bold">{{ item.score }}%</span>
              </template>
              <VBadge v-else tone="neutral">{{
                t("common.notAssessed")
              }}</VBadge>
            </p>
          </div>
          <VProgress
            v-if="item.score !== null"
            class="mt-2"
            :value="item.score"
            :label="item.skill"
          />
          <p class="mt-2 text-xs text-content-muted">
            {{
              t("results.evidence", {
                verified: item.verified,
                expected: item.expected,
                coverage: percentOf(item.verified, item.expected),
              })
            }}
            <template v-if="item.assessedOn">
              · {{ formatDate(item.assessedOn, locale) }}</template
            >
          </p>
        </li>
      </ul>
    </section>

    <p class="mt-4 rounded-lg bg-info/15 p-4 text-sm">
      {{ t("results.pending", { name: account.evaluator }) }}
    </p>

    <section class="sm-card mt-4 p-5">
      <h2 class="text-sm font-bold">{{ t("results.published") }}</h2>
      <ul class="mt-3 divide-y divide-border">
        <li
          v-for="item in published"
          :key="item.id"
          class="flex items-center justify-between gap-3 py-3"
        >
          <div>
            <p class="text-sm font-semibold" dir="auto">{{ item.title }}</p>
            <p v-if="item.publishedOn" class="text-xs text-content-muted">
              {{ formatDate(item.publishedOn, locale) }}
            </p>
          </div>
          <span class="sm-num text-lg font-bold">{{ item.score }}%</span>
        </li>
      </ul>
    </section>

    <section v-for="item in compared" :key="item.testId" class="sm-card mt-4 p-5">
      <h2 class="text-sm font-bold">
        {{ t("comparison.heading") }} · <bdi>{{ item.title }}</bdi>
      </h2>
      <VScoreComparison class="mt-3" :rows="item.rows" />
    </section>

    <section class="sm-card mt-4 p-5">
      <h2 class="text-sm font-bold">{{ t("results.feedback") }}</h2>
      <article v-for="item in feedback" :key="item.title" class="mt-3">
        <h3 class="text-sm font-semibold" dir="auto">{{ item.title }}</h3>
        <p
          class="mt-1 text-sm leading-relaxed text-content-secondary"
          dir="auto"
        >
          {{ item.body }}
        </p>
      </article>
    </section>
  </div>
</template>

<script lang="ts" setup>
import {
  account,
  assessments,
  comparisons,
  feedback,
  skills,
} from "~/mocks/portal.mock";

const { t, locale } = useI18n();

const published = assessments.filter((item) => item.state === "published");

const compared = comparisons.map((item) => ({
  testId: item.testId,
  title: assessments.find((x) => x.id === item.testId)?.title ?? item.testId,
  rows: compareScores(item.first, item.latest),
}));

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