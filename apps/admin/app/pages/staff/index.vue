<template>
  <div class="sm-stagger space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-3xl font-bold">{{ t("dashboard.title") }}</h1>
        <p class="text-[13px] text-content-secondary">
          {{ t("dashboard.subtitle") }}
        </p>
      </div>
      <div class="flex flex-wrap gap-3">
        <select
          v-model="cohort"
          :class="selectClass"
          :aria-label="t('dashboard.filters.cohort')"
        >
          <option value="all">{{ t("dashboard.filters.allCohorts") }}</option>
          <option value="2026-Q4">
            {{ t("cohort.name", { id: "2026-Q4" }) }}
          </option>
        </select>
        <select :class="selectClass" :aria-label="t('dashboard.filters.range')">
          <option v-for="days in [30, 7, 90]" :key="days">
            {{ t("dashboard.filters.lastDays", { n: days }) }}
          </option>
        </select>
        <VSegmented
          v-model="viewState"
          :label="t('common.previewState')"
          :options="
            viewStates.map((value) => ({
              value,
              label: t(`common.states.${value}`),
            }))
          "
        />
      </div>
    </div>

    <!-- Wrapper: keeps the page's entrance animation off the elements being swapped. -->
    <div>
      <Transition name="sm-swap" mode="out-in">
        <dashboard-skeleton v-if="viewState === 'loading'" />
        <div v-else class="space-y-5">
          <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <VStatCard
              v-for="stat in stats"
              :key="stat.key"
              :label="stat.label"
              :value="stat.value"
              :note="stat.note"
              :description="stat.description"
              :icon="stat.icon"
              :tone="stat.tone"
            />
          </div>
          <div class="grid gap-5 xl:grid-cols-5">
            <trainee-progress-card
              class="xl:col-span-3"
              :stages="data.stages"
              :not-assessed="data.notAssessed"
            />
            <review-queue-card
              class="xl:col-span-2"
              :reviews="data.reviews"
              :total="data.reviewsWaiting"
            />
          </div>
          <div class="grid gap-5 xl:grid-cols-2">
            <activity-card :items="data.activity" />
            <skill-gap-card :gaps="data.gaps" :total="data.totalTrainees" />
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { dashboardMock } from "~/mocks/dashboard.mock";
import type { DashboardData } from "~/types/system/dashboard";

const { t } = useI18n();
const localePath = useLocalePath();

const viewStates = ["populated", "loading", "empty"] as const;

const viewState = ref<(typeof viewStates)[number]>("populated");

const cohort = ref("all");

watch(cohort, (id) => {
  if (id !== "all") navigateTo(localePath(`/staff/cohorts/${id}`));
});

const emptyData: DashboardData = {
  totalTrainees: 0,
  notAssessed: 0,
  reviewsWaiting: 0,
  stages: [],
  reviews: [],
  activity: [],
  gaps: [],
};

const isEmpty = computed(() => viewState.value === "empty");

const data = computed(() => (isEmpty.value ? emptyData : dashboardMock));

const stats = computed(() => {
  const cards = [
    {
      key: "activeTrainees",
      value: "48",
      icon: "group-outline",
      tone: "info" as const,
    },
    { key: "inProgress", value: "19", icon: "terminal", tone: "info" as const },
    {
      key: "waiting",
      value: "14",
      icon: "fact-check-outline",
      tone: "warning" as const,
    },
    {
      key: "onTrack",
      value: "81%",
      icon: "route-outline",
      tone: "success" as const,
    },
  ];
  return cards.map((card) => ({
    ...card,
    value: isEmpty.value ? "—" : card.value,
    icon: `material-symbols:${card.icon}`,
    label: t(`dashboard.stats.${card.key}.label`),
    note: isEmpty.value ? "" : t(`dashboard.stats.${card.key}.note`),
    description: isEmpty.value
      ? t("common.noData")
      : t(`dashboard.stats.${card.key}.description`),
  }));
});

const selectClass = "sm-btn sm-btn-secondary";

definePageMeta({ layout: "staff", crumbs: ["nav.staffDashboard"] });

useSeoMeta({
  title: () => t("dashboard.title"),
  ogTitle: () => t("dashboard.title"),
  description: () => t("dashboard.subtitle"),
  ogDescription: () => t("dashboard.subtitle"),
});
</script>