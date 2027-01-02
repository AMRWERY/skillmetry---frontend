<template>
  <div class="sm-stagger space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <nuxt-link-locale to="/staff/trainees" class="inline-flex items-center gap-1 text-xs font-semibold text-primary">
        <Icon name="material-symbols:arrow-back" class="sm-arrow-back size-4 rtl:-scale-x-100" />
        {{ t("profile.back") }}
      </nuxt-link-locale>
      <VRefreshButton :refresh="reload" />
    </div>

    <template v-if="pending">
      <VSkeletonRegion class="sm-card flex items-center gap-4 p-5">
        <VSkeleton class="size-16 rounded-2xl" />
        <div class="flex-1 space-y-2">
          <VSkeleton class="h-7 w-56" />
          <VSkeleton class="h-3 w-40" />
          <VSkeleton class="h-3 w-32" />
        </div>
        <VSkeleton class="h-9 w-64" />
      </VSkeletonRegion>
      <VSkeleton class="h-10 w-full max-w-xl" />
      <div class="grid gap-5 lg:grid-cols-2">
        <VSkeletonPanel :rows="3" />
        <VSkeletonPanel :rows="3" />
        <VSkeletonPanel :rows="4" bars />
        <VSkeletonPanel :rows="4" />
      </div>
    </template>
    <p v-else-if="!candidate" class="sm-card p-10 text-center text-sm text-danger" role="alert">
      {{ t(authErrorKey(store.failure)) }}
    </p>
    <template v-else>
      <profile-header :candidate="candidate" />

      <VTabs v-model="tab" :tabs="tabs" :label="t('profile.tabs.label')" />

      <!-- Wrapper: keeps the page's entrance animation off the elements being swapped. -->
      <div>
        <Transition name="sm-swap" mode="out-in">
          <div :id="`panel-${tab}`" :key="tab" role="tabpanel" :aria-labelledby="`tab-${tab}`" class="space-y-5">
            <template v-if="tab === 'assessments'">
              <trainee-assignments />
              <trainee-tests :trainee-id="candidate.id" />
            </template>
            <trainee-courses v-else-if="tab === 'courses'" :trainee-id="candidate.id" />
            <skill-snapshot v-else-if="tab === 'skills'" :skills="skillItems" />
            <trainee-modules v-else-if="tab === 'roadmap'" />
            <trainee-timeline v-else-if="tab === 'activity'" :events="events" />
            <template v-else>
              <profile-recommendation />
              <div class="grid items-start gap-5 lg:grid-cols-2">
                <recent-submission :submission="submissions[0]" />
                <roadmap-progress-card />
                <skill-snapshot :skills="skillItems" />
                <trainee-timeline :events="events.slice(0, 5)" />
              </div>
              <trainee-notes :name="candidate.name" :note="candidate.note" />
            </template>
          </div>
        </Transition>
      </div>
    </template>
  </div>
</template>

<script lang="ts" setup>
import type { TabItem } from "@skillmetry/ui/types/tab";
import type { SkillSnapshotItem, TimelineEvent } from "~/types/candidates/trainee";

const { t } = useI18n();
const route = useRoute();
const store = useCandidateStore();
const reviews = useReviewStore();
const courses = useCourseStore();
const retests = useRetestStore();
const skills = useSkillStore();
const insights = useInsightStore();
const roadmap = useTraineeRoadmapStore();
const setCrumb = useCrumbTitle();

const id = String(route.params.id);
const candidate = computed(() => (store.current?.id === id ? store.current : null));

const refresh = async () => {
  const [result] = await Promise.all([
    store.open(id),
    reviews.load(),
    courses.load(),
    retests.load(id),
    skills.load(),
    insights.load(),
    roadmap.load(id),
  ]);
  if (!result.ok && result.code === "NOT_FOUND") showError(createError({ statusCode: 404, fatal: true }));
  setCrumb(store.current?.name);
  const latest = submissions.value.find((item) => item.state === "published");
  await roadmap.loadFeedback(latest?.id);
};
const { pending, reload } = useLoad(refresh);

const tab = ref("overview");

/** Newest first. */
const submissions = computed(() => [...reviews.byTrainee(id)].sort((a, b) => b.submittedOn.localeCompare(a.submittedOn) || b.attempt - a.attempt));

const skillItems = computed<SkillSnapshotItem[]>(() => {
  const scores = insights.find(id)?.skills ?? {};
  return insights.data.skills
    .filter((skill) => skill.required || scores[skill.id] !== undefined)
    .map((skill) => ({
      id: skill.id,
      skill: skill.name,
      score: scores[skill.id] ?? null,
      attemptId: submissions.value.find((item) => item.skills.some((entry) => entry.skillId === skill.id))?.id,
    }));
});

const tones: Record<string, TimelineEvent["tone"]> = { published: "success", submitted: "primary" };
const events = computed<TimelineEvent[]>(() =>
  roadmap.activity.map((item) => ({
    id: item.id,
    title: t(`dashboard.activity.${item.type}`, { name: item.name, title: item.title }),
    date: item.at.slice(0, 10),
    detail: item.score === undefined ? item.name : t("profile.submission.score", { score: item.score }),
    tone: tones[item.type] ?? "neutral",
  })),
);

const tabs = computed<TabItem[]>(() =>
  ["overview", "assessments", "courses", "skills", "roadmap", "activity"].map((value) => ({
    value,
    label: t(`profile.tabs.${value}`),
    count: value === "assessments" ? reviews.byTrainee(id).length : undefined,
  })),
);

definePageMeta({ layout: "staff", crumbs: ["nav.trainees"] });

const title = () => candidate.value?.name ?? t("trainees.title");
useSeoMeta({
  title,
  ogTitle: title,
  description: () => t("profile.seoDescription", { name: title() }),
  ogDescription: () => t("profile.seoDescription", { name: title() }),
});
</script>
