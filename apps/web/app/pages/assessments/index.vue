<template>
  <div class="mx-auto max-w-4xl px-4 py-8 sm:px-6">
    <PageHeading
      :title="t('assessments.heading')"
      :lead="t('assessments.lead')"
    />

    <ul class="sm-stagger grid gap-4">
      <li
        v-for="item in rows"
        :key="item.id"
        class="sm-card motion-interactive flex flex-wrap items-center justify-between gap-4 p-5"
      >
        <div class="min-w-0">
          <h2 class="text-base font-bold" dir="auto">{{ item.title }}</h2>
          <p class="mt-1 text-sm text-content-secondary" dir="auto">
            {{ item.summary }}
          </p>
          <p class="mt-2 text-xs text-content-muted">
            {{
              t("assessments.meta", {
                minutes: item.minutes,
                count: item.questionCount,
                date: formatDate(item.dueOn, locale),
              })
            }}
          </p>
        </div>
        <div class="flex items-center gap-3">
          <VBadge :tone="tones[item.state]">{{
            t(`assessments.state.${item.state}`)
          }}</VBadge>
          <nuxt-link-locale
            v-if="item.state === 'open'"
            :to="`/assessments/${item.id}`"
            class="sm-btn sm-btn-primary"
            >{{ t("home.open") }}</nuxt-link-locale
          >
          <nuxt-link-locale
            v-else-if="item.state === 'published'"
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
import type { Tone } from "@skillmetry/ui/types/proficiency";
import { assessments } from "~/mocks/portal.mock";
import type { AssessmentState } from "~/types/portal";

const { t, locale } = useI18n();
const attempt = useAttemptStore();

const tones: Record<AssessmentState, Tone> = {
  open: "warning",
  submitted: "info",
  published: "success",
};

const rows = computed(() =>
  assessments.map((item) => ({
    ...item,
    state:
      item.state === "open" && attempt.submitted
        ? ("submitted" as const)
        : item.state,
  })),
);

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