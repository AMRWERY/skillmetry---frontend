<template>
  <div class="mx-auto max-w-4xl px-4 py-8 sm:px-6">
    <page-heading :title="t('assessments.heading')" :lead="t('assessments.lead')" />

    <VSkeletonCards v-if="pending" :count="3" :lines="1" action />
    <p v-else-if="store.failure" class="sm-card p-5 text-sm text-danger" role="alert">
      {{ t("assessments.loadFailed") }}
    </p>
    <VEmptyState v-else-if="!store.assessments.length" class="sm-card" icon="material-symbols:quiz-outline" :message="t('assessments.empty')" />

    <ul v-else class="sm-stagger grid gap-4">
      <li
        v-for="item in store.assessments"
        :key="item.id"
        class="sm-card motion-interactive flex flex-wrap items-center justify-between gap-4 p-5"
      >
        <div class="min-w-0">
          <p v-if="item.retest" class="text-xs font-bold text-primary">{{ t("learning.retest.label") }}</p>
          <h2 class="text-base font-bold" dir="auto">{{ item.title }}</h2>
          <p class="mt-2 text-xs text-content-muted">
            {{
              t("assessments.meta", {
                minutes: item.minutes,
                count: item.questionCount,
                date: formatDate(item.dueOn, locale),
              })
            }}
          </p>
          <p v-if="item.retest?.state === 'scheduled'" class="mt-1 text-xs text-content-muted">
            {{
              item.retest.trigger.type === "date"
                ? t("learning.retest.opensOn", { date: formatDate(item.retest.trigger.opensOn, locale) })
                : t("learning.retest.courses", item.retest.progress)
            }}
          </p>
        </div>
        <div class="flex items-center gap-3">
          <VBadge v-if="item.retest" :tone="retestTones[item.retest.state]">{{
            t(`learning.retest.state.${item.retest.state}`)
          }}</VBadge>
          <VBadge v-else :tone="tones[item.state]">{{ t(`assessments.state.${item.state}`) }}</VBadge>
          <nuxt-link-locale
            v-if="store.isOpen(item)"
            :to="`/assessments/${item.id}`"
            class="sm-btn sm-btn-primary"
            >{{ t("home.open") }}</nuxt-link-locale
          >
          <nuxt-link-locale
            v-if="item.score !== undefined"
            to="/results"
            class="sm-btn sm-btn-secondary"
          >
            <span class="sm-num">{{ item.score }}%</span>
          </nuxt-link-locale>
        </div>
      </li>
    </ul>
  </div>
</template>

<script lang="ts" setup>
import type { RetestState } from "@skillmetry/core/types/learning";
import type { Tone } from "@skillmetry/ui/types/proficiency";
import type { AssessmentState } from "~/types/assessments/assessment";

const { t, locale } = useI18n();
const store = useAssessmentStore();
const pending = useCandidateWork();

const tones: Record<AssessmentState, Tone> = {
  open: "warning",
  submitted: "info",
  published: "success",
};

const retestTones: Record<RetestState, Tone> = {
  scheduled: "neutral",
  open: "warning",
  submitted: "info",
  published: "success",
};

useSeoMeta({
  title: () => t("assessments.seo.title"),
  ogTitle: () => t("assessments.seo.title"),
  description: () => t("assessments.seo.description"),
  ogDescription: () => t("assessments.seo.description"),
});

definePageMeta({
  middleware: "trainee",
});
</script>
