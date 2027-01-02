<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    <page-heading
      :title="t('home.greeting', { name: profile.name.split(' ')[0] })"
      :lead="t('home.lead')"
    />

    <div class="sm-stagger grid gap-4 lg:grid-cols-3">
      <article class="sm-card p-5 lg:col-span-2">
        <h2 class="text-xs font-semibold text-content-secondary">
          {{ t("home.next") }}
        </h2>
        <template v-if="next">
          <p class="mt-2 text-lg font-bold" dir="auto">{{ next.title }}</p>
          <p class="mt-3 text-xs text-content-muted">
            {{
              t("assessments.meta", {
                minutes: next.minutes,
                count: next.questionCount,
                date: formatDate(next.dueOn, locale),
              })
            }}
          </p>
          <nuxt-link-locale
            :to="`/assessments/${next.id}`"
            class="sm-btn sm-btn-primary mt-4"
            >{{ t("home.open") }}</nuxt-link-locale
          >
        </template>
        <VEmptyState v-else icon="material-symbols:task-alt" compact :message="t('home.allDone')" />
      </article>

      <article class="sm-card p-5">
        <h2 class="text-xs font-semibold text-content-secondary">
          {{ t("home.roadmap") }}
        </h2>
        <p class="sm-num mt-2 text-3xl font-bold">{{ roadmapProgress }}%</p>
        <VProgress
          class="mt-2"
          :value="roadmapProgress"
          :label="t('home.roadmap')"
        />
        <p v-if="stage" class="mt-3 text-xs text-content-secondary">
          {{ t("common.stage", { n: stage.number }) }} ·
          <span dir="ltr">{{ stage.name }}</span>
        </p>
        <nuxt-link-locale to="/roadmap" class="sm-btn sm-btn-secondary mt-4">{{
          t("home.viewRoadmap")
        }}</nuxt-link-locale>
      </article>

      <article v-if="feedback" class="sm-card p-5 lg:col-span-2">
        <h2 class="text-xs font-semibold text-content-secondary">
          {{ t("home.feedback") }}
        </h2>
        <p class="mt-2 text-sm font-bold" dir="auto">{{ feedback.title }}</p>
        <p class="mt-1 text-sm leading-relaxed text-content-secondary" dir="auto">
          {{ feedback.feedback }}
        </p>
        <p class="mt-2 text-xs text-content-muted">
          {{ formatDate(feedback.publishedOn, locale) }}
        </p>
      </article>

      <article class="sm-card p-5 lg:col-span-3">
        <h2 class="text-xs font-semibold text-content-secondary">
          {{ t("home.courses") }}
        </h2>
        <ul v-if="openCourses.length" class="mt-2 divide-y divide-border">
          <li
            v-for="row in openCourses"
            :key="row.id"
            class="flex flex-wrap items-center justify-between gap-2 py-2"
          >
            <p class="text-sm font-bold" dir="auto">{{ row.course.title }}</p>
            <VBadge :tone="row.overdue ? 'danger' : 'neutral'">{{
              row.overdue
                ? t("learning.overdue")
                : t("learning.due", { date: formatDate(row.dueOn, locale) })
            }}</VBadge>
          </li>
        </ul>
        <VEmptyState v-else icon="material-symbols:menu-book-outline" compact :message="t('home.noCourses')" />
        <p v-if="nextRetest" class="mt-3 text-xs text-content-secondary">
          {{ t("learning.retest.label") }} ·
          <bdi>{{ nextRetest.title }}</bdi> ·
          {{ t(`learning.retest.state.${nextRetest.retest!.state}`) }}
        </p>
        <nuxt-link-locale to="/courses" class="sm-btn sm-btn-secondary mt-4">{{
          t("home.viewCourses")
        }}</nuxt-link-locale>
      </article>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { roadmapProgress, stages } from "~/mocks/portal.mock";

const { t, locale } = useI18n();
const profile = useProfileStore();
const store = useAssessmentStore();
const courseStore = useCourseStore();

const next = computed(() => store.assessments.find(store.isOpen));
const feedback = computed(() => store.results.find((item) => item.feedback));
const openCourses = computed(() =>
  courseStore.rows.filter((row) => row.status !== "done").slice(0, 3),
);
const nextRetest = computed(() => store.assessments.find((item) => item.retest));

const stage = stages.find((item) => item.state === "current");

useSeoMeta({
  title: () => t("home.seo.title"),
  ogTitle: () => t("home.seo.title"),
  description: () => t("home.seo.description"),
  ogDescription: () => t("home.seo.description"),
});

definePageMeta({
  middleware: ["trainee", "candidate-work"],
});
</script>