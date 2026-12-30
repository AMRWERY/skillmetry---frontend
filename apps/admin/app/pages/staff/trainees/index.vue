<template>
  <div class="sm-stagger space-y-5">
    <div class="flex flex-wrap items-start justify-between gap-4">
      <div class="max-w-2xl">
        <h1 class="text-3xl font-bold">{{ t("trainees.title") }}</h1>
        <p class="mt-1 text-[13px] text-content-secondary">
          {{ t("trainees.subtitle") }}
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-3">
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
        <button type="button" class="sm-btn sm-btn-primary" @click="notBuilt">
          <Icon name="material-symbols:person-add-outline" class="size-4" />
          {{ t("trainees.add") }}
        </button>
      </div>
    </div>

    <trainee-filters v-model="filters" :options="options" />

    <!-- Wrapper: keeps the page's entrance animation off the elements being swapped. -->
    <div>
      <Transition name="sm-swap" mode="out-in">
        <div
          v-if="viewState === 'loading'"
          class="sm-card space-y-3 p-4"
          aria-busy="true"
        >
          <span class="sr-only" role="status">{{ t("common.loading") }}</span>
          <div
            v-for="n in 5"
            :key="n"
            class="motion-pulse-soft h-14 rounded-lg bg-surface-hover"
          />
        </div>
        <trainee-table
          v-else
          :rows="rows"
          :total="viewState === 'empty' ? 0 : traineeTotal"
          :empty-text="
            viewState === 'empty' ? t('trainees.empty') : t('trainees.noMatch')
          "
        />
      </Transition>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { traineeTotal, trainees } from "~/mocks/trainee.mock";
import type { TraineeFilterValues } from "~/types/trainee";
import type { ViewState } from "@skillmetry/core/types/view-state";

const { t } = useI18n();

const { notBuilt } = useToastStore();

const viewStates: ViewState[] = ["populated", "loading", "empty"];

const viewState = ref<ViewState>("populated");

const filters = ref<TraineeFilterValues>({
  search: "",
  status: "all",
  evaluator: "all",
  stage: "all",
  cohort: "all",
});

const unique = (values: string[]) => [...new Set(values)].sort();

const stageKey = (stage: number | undefined) => String(stage ?? "pending");

const options = computed(() => {
  const withAll = (values: string[], label: (value: string) => string) => [
    { value: "all", label: t("common.all") },
    ...values.map((value) => ({ value, label: label(value) })),
  ];
  return {
    status: withAll(unique(trainees.map((x) => x.status)), (value) =>
      t(`status.${value}`),
    ),
    evaluator: withAll(
      unique(trainees.map((x) => x.evaluator ?? "none")),
      (value) => (value === "none" ? t("trainees.unassigned") : value),
    ),
    stage: withAll(
      unique(trainees.map((x) => stageKey(x.stage?.number))),
      (value) =>
        value === "pending"
          ? t("trainees.pendingBaseline")
          : t("common.stage", { n: value }),
    ),
    cohort: withAll(unique(trainees.map((x) => x.cohort)), (value) => value),
  };
});

const rows = computed(() => {
  if (viewState.value === "empty") return [];
  const { search, status, evaluator, stage, cohort } = filters.value;
  const query = search.trim().toLowerCase();
  const matches = (filter: string, value: string) =>
    filter === "all" || filter === value;
  return trainees.filter(
    (x) =>
      `${x.name} ${x.id}`.toLowerCase().includes(query) &&
      matches(status, x.status) &&
      matches(evaluator, x.evaluator ?? "none") &&
      matches(stage, stageKey(x.stage?.number)) &&
      matches(cohort, x.cohort),
  );
});

definePageMeta({ layout: "staff", crumbs: ["nav.trainees"] });

useSeoMeta({
  title: () => t("trainees.title"),
  ogTitle: () => t("trainees.title"),
  description: () => t("trainees.subtitle"),
  ogDescription: () => t("trainees.subtitle"),
});
</script>