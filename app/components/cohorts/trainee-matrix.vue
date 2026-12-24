<template>
  <section class="sm-card overflow-hidden">
    <div class="flex flex-wrap items-center justify-between gap-3 p-5">
      <div>
        <h2 class="text-lg font-bold">{{ t("cohort.matrix.title") }}</h2>
        <p class="text-xs text-content-secondary">
          {{ t("cohort.matrix.subtitle") }}
        </p>
      </div>
      <div
        class="flex flex-wrap gap-2"
        role="group"
        :aria-label="t('cohort.matrix.filter')"
      >
        <button
          v-for="key in filters"
          :key="key"
          type="button"
          class="sm-btn min-h-7 rounded-full"
          :class="
            filter === key
              ? 'bg-primary-soft text-on-primary-soft'
              : 'sm-btn-secondary'
          "
          :aria-pressed="filter === key"
          @click="filter = key"
        >
          {{ t(`cohort.matrix.filters.${key}`, { n: trainees.length }) }}
        </button>
      </div>
    </div>

    <div class="overflow-x-auto">
      <table class="w-full min-w-[680px] text-start text-xs">
        <thead class="border-y border-border bg-canvas text-content-secondary">
          <tr>
            <th
              v-for="column in columns"
              :key="column"
              scope="col"
              class="px-4 py-3 font-semibold"
              :class="column === 'action' ? 'text-end' : 'text-start'"
            >
              {{ t(`cohort.matrix.columns.${column}`) }}
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border">
          <tr v-if="!rows.length">
            <td
              :colspan="columns.length"
              class="px-4 py-8 text-center text-content-secondary"
            >
              {{ t("cohort.matrix.empty") }}
            </td>
          </tr>
          <tr
            v-for="row in rows"
            :key="row.id"
            class="motion-color hover:bg-surface-hover"
          >
            <th scope="row" class="px-4 py-3 text-start">
              <span class="block text-[13px] font-semibold">{{
                row.name
              }}</span>
              <span class="font-mono font-normal text-content-secondary">
                <bdi>{{ row.id }}</bdi> ·
                {{ t(`cohort.trackShort.${row.track}`) }}
              </span>
            </th>
            <td class="px-4 py-3">
              <template v-if="row.score !== null">
                <span class="sm-num font-mono text-[13px]"
                  >{{ row.score }}%</span
                >
                <span
                  class="ms-2 font-semibold"
                  :class="toneTextClass[proficiencyTone(row.score)]"
                >
                  {{ t(`bands.${proficiencyBand(row.score)}`) }}
                </span>
              </template>
              <VBadge v-else tone="neutral">{{
                t("common.notAssessed")
              }}</VBadge>
            </td>
            <td class="px-4 py-3">
              <button
                v-if="row.artifacts.verified"
                type="button"
                class="inline-flex cursor-pointer items-center gap-1 font-semibold text-primary"
                @click="notBuilt"
              >
                {{ t("cohort.matrix.artifacts", row.artifacts) }}
                <Icon
                  name="material-symbols:open-in-new"
                  class="size-3.5 rtl:-scale-x-100"
                />
              </button>
              <span v-else class="text-content-secondary">{{
                t("cohort.matrix.artifacts", row.artifacts)
              }}</span>
            </td>
            <td class="px-4 py-3">
              <template v-if="row.stage && row.status !== 'pendingBaseline'">
                <span class="mb-1 block"
                  >{{ t("common.stage", { n: row.stage.number }) }} ·
                  <bdi>{{ row.stage.name }}</bdi></span
                >
                <VBadge :tone="statusTone[row.status]">{{
                  t(`status.${row.status}`)
                }}</VBadge>
              </template>
              <span v-else class="text-content-secondary">{{
                t("status.pendingBaseline")
              }}</span>
            </td>
            <td class="px-4 py-3 text-end">
              <button
                type="button"
                class="sm-btn"
                :class="actions[row.status].class"
                @click="notBuilt"
              >
                {{ t(`cohort.matrix.actions.${actions[row.status].key}`) }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div
      class="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-canvas px-5 py-3"
    >
      <p class="text-xs text-content-secondary">
        {{ t("cohort.matrix.showing", { n: rows.length, total }) }}
      </p>
      <!-- Only the first page exists until the list comes from the API. -->
      <nav class="flex gap-2" :aria-label="t('cohort.matrix.pagination')">
        <button type="button" class="sm-btn sm-btn-secondary min-h-7" disabled>
          {{ t("common.prev") }}
        </button>
        <button
          type="button"
          class="sm-btn sm-btn-primary min-h-7"
          aria-current="page"
        >
          1
        </button>
        <button
          v-for="page in [2, 3]"
          :key="page"
          type="button"
          class="sm-btn sm-btn-secondary min-h-7"
          disabled
        >
          {{ page }}
        </button>
        <button type="button" class="sm-btn sm-btn-secondary min-h-7" disabled>
          {{ t("common.next") }}
        </button>
      </nav>
    </div>
  </section>
</template>

<script lang="ts" setup>
import type { CohortTrainee, StageStatus } from "~/types/cohort";

const { t } = useI18n();
const props = defineProps<{ trainees: CohortTrainee[]; total: number }>();

const { notBuilt } = useToastStore();

const filters = ["all", "awaitingApproval", "notAssessed"] as const;
const filter = ref<(typeof filters)[number]>("all");

const matches: Record<
  (typeof filters)[number],
  (trainee: CohortTrainee) => boolean
> = {
  all: () => true,
  awaitingApproval: (trainee) => trainee.status === "awaitingApproval",
  notAssessed: (trainee) => trainee.score === null,
};
const rows = computed(() => props.trainees.filter(matches[filter.value]));

const statusTone = {
  awaitingApproval: "warning",
  approved: "success",
  needsCalibration: "danger",
} as const;

const actions: Record<StageStatus, { key: string; class: string }> = {
  awaitingApproval: { key: "review", class: "sm-btn-primary" },
  needsCalibration: { key: "review", class: "sm-btn-primary" },
  approved: { key: "inspect", class: "sm-btn-secondary" },
  pendingBaseline: { key: "assignLab", class: "sm-btn-secondary" },
};

const columns = ["trainee", "score", "coverage", "stage", "action"];
</script>