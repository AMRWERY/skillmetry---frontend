<template>
  <div class="sm-stagger space-y-6">
    <div class="flex flex-wrap items-start justify-between gap-4">
      <div class="max-w-2xl">
        <h1 class="text-3xl font-bold">{{ t("cohort.title") }}</h1>
        <p class="mt-1 text-[13px] text-content-secondary">
          {{ t("cohort.subtitle") }}
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <VSegmented
          v-model="track"
          :label="t('cohort.tracks.label')"
          :options="
            tracks.map((value) => ({
              value,
              label: t(`cohort.tracks.${value}`),
            }))
          "
        />
        <button type="button" class="sm-btn sm-btn-primary" @click="notBuilt">
          <Icon name="material-symbols:add" class="size-4" />
          {{ t("cohort.newAssessment") }}
        </button>
      </div>
    </div>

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

    <div class="grid items-start gap-5 xl:grid-cols-3">
      <trainee-matrix
        class="min-w-0 xl:col-span-2"
        :trainees="visibleTrainees"
        :total="cohortSize"
      />
      <div class="space-y-5">
        <stage-recommendation :trainee="recommended" @approve="approveStage" />

        <skill-coverage-card :items="skillCoverage" :total="cohortSize" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { cohortSize, cohortTrainees, skillCoverage } from "~/mocks/cohort.mock";
import type { Track } from "~/types/candidates/cohort";

const { t } = useI18n();

const { show, notBuilt } = useToastStore();

const tracks = ["all", "vue", "nuxt"] as const;

const track = ref<"all" | Track>("all");

const trainees = ref(structuredClone(cohortTrainees));
const visibleTrainees = computed(() =>
  trainees.value.filter(
    (trainee) => track.value === "all" || trainee.track === track.value,
  ),
);

const recommended = computed(() => trainees.value[0]!);

const approveStage = () => {
  recommended.value.status = "approved";
  show(t("cohort.recommendation.approvedDemo"));
};

const stats = computed(() =>
  [
    {
      key: "readiness",
      value: "78.4%",
      icon: "analytics-outline",
      tone: "success" as const,
    },
    {
      key: "pending",
      value: "14",
      icon: "fact-check-outline",
      tone: "info" as const,
    },
    {
      key: "approvals",
      value: "7",
      icon: "verified-user-outline",
      tone: "warning" as const,
    },
    {
      key: "gaps",
      value: "9",
      icon: "pending-actions",
      tone: "neutral" as const,
    },
  ].map((card) => ({
    ...card,
    icon: `material-symbols:${card.icon}`,
    label: t(`cohort.stats.${card.key}.label`),
    note: t(`cohort.stats.${card.key}.note`),
    description: t(`cohort.stats.${card.key}.description`),
  })),
);

definePageMeta({ layout: "staff", crumbs: ["cohort.name", "nav.overview"] });

useSeoMeta({
  title: () => t("cohort.title"),
  ogTitle: () => t("cohort.title"),
  description: () => t("cohort.subtitle"),
  ogDescription: () => t("cohort.subtitle"),
});
</script>