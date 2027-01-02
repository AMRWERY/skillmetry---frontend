<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    <page-heading
      :title="t('home.greeting', { name: profile.name.split(' ')[0] })"
      :lead="t('home.lead')"
    />

    <div v-if="pending" class="grid gap-4 lg:grid-cols-3">
      <VSkeletonPanel class="lg:col-span-2" :rows="3" />
      <VSkeletonPanel :rows="2" bars />
      <VSkeletonPanel class="lg:col-span-3" :rows="3" />
    </div>

    <div v-else class="sm-stagger grid gap-4 lg:grid-cols-3">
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
        <template v-if="roadmap">
          <p class="sm-num mt-2 text-3xl font-bold">{{ roadmap.progress }}%</p>
          <VProgress class="mt-2" :value="roadmap.progress" :label="t('home.roadmap')" />
          <p v-if="roadmap.stage" class="mt-3 text-xs text-content-secondary">
            {{ t("common.stage", { n: roadmap.stage.number }) }} · <bdi>{{ roadmap.stage.name }}</bdi>
          </p>
        </template>
        <VEmptyState v-else icon="material-symbols:route-outline" compact :message="t('roadmap.empty')" />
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
const { t, locale } = useI18n();
const profile = useProfileStore();
const store = useAssessmentStore();
const courseStore = useCourseStore();
const roadmapStore = useRoadmapStore();
const roadmap = computed(() => roadmapStore.roadmap);
const pending = useCandidateWork(roadmapStore.load);

const next = computed(() => store.assessments.find(store.isOpen));
const feedback = computed(() => store.results.find((item) => item.feedback));
const openCourses = computed(() =>
  courseStore.rows.filter((row) => row.status !== "done").slice(0, 3),
);
const nextRetest = computed(() => store.assessments.find((item) => item.retest));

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