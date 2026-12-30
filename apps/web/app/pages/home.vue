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
          <p class="mt-1 text-sm text-content-secondary" dir="auto">
            {{ next.summary }}
          </p>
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
        <p v-else class="mt-3 text-sm">{{ t("home.allDone") }}</p>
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

      <article class="sm-card p-5">
        <h2 class="text-xs font-semibold text-content-secondary">
          {{ t("home.task") }}
        </h2>
        <ul class="mt-2 grid gap-3">
          <li v-for="task in tasks" :key="task.id">
            <p class="text-sm font-bold" dir="auto">{{ task.title }}</p>
            <VBadge
              class="mt-2"
              :tone="taskStore.get(retestStore.keyFor(task.id)) ? 'info' : 'warning'"
            >
              {{
                taskStore.get(retestStore.keyFor(task.id))
                  ? t("task.awaiting")
                  : t("task.due", { date: formatDate(task.dueOn, locale) })
              }}
            </VBadge>
            <nuxt-link-locale
              :to="`/tasks/${task.id}`"
              class="sm-btn sm-btn-secondary mt-4 flex w-fit"
              >{{ t("home.open") }}</nuxt-link-locale
            >
          </li>
        </ul>
      </article>

      <article class="sm-card p-5 lg:col-span-2">
        <h2 class="text-xs font-semibold text-content-secondary">
          {{ t("home.feedback", { name: account.evaluator }) }}
        </h2>
        <div v-for="item in feedback" :key="item.title" class="mt-2">
          <p class="text-sm font-bold" dir="auto">{{ item.title }}</p>
          <p
            class="mt-1 text-sm leading-relaxed text-content-secondary"
            dir="auto"
          >
            {{ item.body }}
          </p>
          <p class="mt-2 text-xs text-content-muted">
            {{ formatDate(item.date, locale) }}
          </p>
        </div>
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
        <p v-else class="mt-2 text-sm">{{ t("home.noCourses") }}</p>
        <p v-if="nextRetest" class="mt-3 text-xs text-content-secondary">
          {{ t("learning.retest.label") }} ·
          <bdi>{{ titleOf(nextRetest.testId) }}</bdi> ·
          {{ t(`learning.retest.state.${nextRetest.state}`) }}
        </p>
        <nuxt-link-locale to="/courses" class="sm-btn sm-btn-secondary mt-4">{{
          t("home.viewCourses")
        }}</nuxt-link-locale>
      </article>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {
  account,
  assessments,
  feedback,
  roadmapProgress,
  stages,
  tasks,
} from "~/mocks/portal.mock";

const { t, locale } = useI18n();
const attempt = useAttemptStore();
const profile = useProfileStore();
const taskStore = useTaskStore();

const retestStore = useRetestStore();
const courseStore = useCourseStore();

const next = computed(() =>
  assessments.find((item) => item.state === "open" && !attempt.isSubmitted(item.id)),
);

const openCourses = computed(() =>
  courseStore.rows.filter((row) => row.status !== "done").slice(0, 3),
);
const nextRetest = computed(() =>
  retestStore.rows.find((row) => row.state !== "published"),
);
const titleOf = (testId: string) =>
  [...assessments, ...tasks].find((item) => item.id === testId)?.title ?? testId;

const stage = stages.find((item) => item.state === "current");

useSeoMeta({
  title: () => t("home.seo.title"),
  ogTitle: () => t("home.seo.title"),
  description: () => t("home.seo.description"),
  ogDescription: () => t("home.seo.description"),
});

definePageMeta({
  middleware: "trainee",
});
</script>