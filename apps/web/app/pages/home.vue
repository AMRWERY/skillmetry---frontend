<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    <PageHeading
      :title="t('home.greeting', { name: account.name.split(' ')[0] })"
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
              :tone="taskStore.submission ? 'info' : 'warning'"
            >
              {{
                taskStore.submission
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
const taskStore = useTaskStore();

const next = computed(() =>
  assessments.find((item) => item.state === "open" && !attempt.submitted),
);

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