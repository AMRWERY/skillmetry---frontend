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
        <TransitionGroup
          tag="tbody"
          name="sm-list"
          class="divide-y divide-border"
        >
          <tr v-if="!rows.length" key="empty">
            <td
              :colspan="columns.length"
             >
              <VEmptyState icon="material-symbols:group-outline" :message="t('cohort.matrix.empty')" />
            </td>
          </tr>
          <tr v-for="row in view.rows" :key="row.id" class="motion-color hover:bg-surface-hover">
            <th scope="row" class="px-4 py-3 text-start">
              <span class="block text-[13px] font-semibold" dir="auto">{{ row.name }}</span>
              <bdi class="font-mono font-normal text-content-secondary">{{ candidateCode(row.id) }}</bdi>
            </th>
            <td class="px-4 py-3">
              <template v-if="row.score !== null">
                <span class="sm-num font-mono text-[13px]">{{ row.score }}%</span>
                <span class="ms-2 font-semibold" :class="toneTextClass[proficiencyTone(row.score)]">{{ t(`bands.${proficiencyBand(row.score)}`) }}</span>
              </template>
              <VBadge v-else tone="neutral">{{ t("common.notAssessed") }}</VBadge>
            </td>
            <td class="px-4 py-3 text-content-secondary">
              {{ t("cohort.matrix.artifacts", { verified: required.filter((id) => row.skills[id] !== undefined).length, expected: required.length }) }}
            </td>
            <td class="px-4 py-3">
              <span v-if="row.stage" class="mb-1 block">{{ t("common.stage", { n: row.stage.number }) }} · <bdi>{{ row.stage.name }}</bdi></span>
              <VBadge :tone="statusTone[row.status]">{{ t(`status.${row.status}`) }}</VBadge>
            </td>
            <td class="px-4 py-3 text-end">
              <nuxt-link-locale :to="`/staff/trainees/${row.id}`" class="sm-btn" :class="row.status === 'active' || row.status === 'notAssessed' ? 'sm-btn-secondary' : 'sm-btn-primary'">
                {{ t(`cohort.matrix.actions.${row.status === 'active' || row.status === 'notAssessed' ? 'inspect' : 'review'}`) }}
              </nuxt-link-locale>
            </td>
          </tr>
        </TransitionGroup>
      </table>
    </div>

    <div
      class="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-canvas px-5 py-3"
    >
      <p class="text-xs text-content-secondary">
        {{ t("common.showingTrainees", { n: view.rows.length, total: rows.length }) }}
      </p>
      <VPagination v-if="view.pages > 1" v-model:page="page" :pages="view.pages" />
    </div>
  </section>
</template>

<script lang="ts" setup>
import type { TraineeInsight } from "~/types/system/insights";

const { t } = useI18n();

const props = defineProps<{ trainees: TraineeInsight[]; required: string[] }>();

const filters = ["all", "awaitingApproval", "notAssessed"] as const;

const filter = ref<(typeof filters)[number]>("all");

const matches: Record<(typeof filters)[number], (trainee: TraineeInsight) => boolean> = {
  all: () => true,
  awaitingApproval: (trainee) => trainee.status === "awaitingApproval",
  notAssessed: (trainee) => trainee.score === null,
};

const rows = computed(() => props.trainees.filter(matches[filter.value]));
const page = ref(1);
const view = computed(() => paginate(rows.value, page.value, PAGE_SIZE));
watch(filter, () => (page.value = 1));

const statusTone = {
  awaitingApproval: "warning",
  active: "success",
  needsCalibration: "danger",
  notAssessed: "neutral",
} as const;

const columns = ["trainee", "score", "coverage", "stage", "action"];
</script>
