<template>
  <section class="sm-card overflow-hidden">
    <Transition name="sm-reveal">
      <div
        v-if="selected.length"
        class="flex flex-wrap items-center gap-2 border-b border-border bg-primary-soft px-4 py-2"
      >
        <p class="me-auto text-xs font-semibold text-on-primary-soft">
          {{ t("trainees.bulk.selected", { n: selected.length }) }}
        </p>
        <button
          type="button"
          class="sm-btn sm-btn-primary min-h-7"
          @click="assigning = true"
        >
          {{ t("courses.assign") }}
        </button>
        <button
          type="button"
          class="sm-btn sm-btn-secondary min-h-7"
          @click="exportSelected"
        >
          {{ t("trainees.bulk.export") }}
        </button>
        <button
          type="button"
          class="sm-btn sm-btn-secondary min-h-7"
          @click="selected = []"
        >
          {{ t("trainees.bulk.clear") }}
        </button>
      </div>
    </Transition>

    <VEmptyState v-if="!rows.length" icon="material-symbols:group-outline" :message="emptyText" />

    <template v-else>
      <!-- Wide screens: table. Narrow screens: the stacked list below. -->
      <div class="hidden overflow-x-auto md:block">
        <table class="w-full min-w-[980px] text-xs">
          <thead
            class="border-b border-border bg-canvas text-content-secondary"
          >
            <tr>
              <th scope="col" class="w-10 px-4 py-3">
                <input
                  type="checkbox"
                  class="size-4 accent-primary"
                  :checked="allSelected"
                  :indeterminate="selected.length > 0 && !allSelected"
                  :aria-label="t('trainees.bulk.selectAll')"
                  @change="toggleAll"
                />
              </th>
              <th
                v-for="column in columns"
                :key="column"
                scope="col"
                class="px-3 py-3 font-semibold"
                :class="column === 'actions' ? 'text-end' : 'text-start'"
              >
                {{ t(`trainees.columns.${column}`) }}
              </th>
            </tr>
          </thead>
          <TransitionGroup
            tag="tbody"
            name="sm-list"
            class="divide-y divide-border"
          >
            <tr
              v-for="row in view.rows"
              :key="row.id"
              class="motion-color hover:bg-surface-hover"
            >
              <td class="px-4 py-3">
                <input
                  v-model="selected"
                  type="checkbox"
                  class="size-4 accent-primary"
                  :value="row.id"
                  :aria-label="t('trainees.bulk.select', { name: row.name })"
                />
              </td>
              <th scope="row" class="px-3 py-3 text-start">
                <nuxt-link-locale
                  :to="`/staff/trainees/${row.id}`"
                  class="inline-block rounded-lg hover:text-primary"
                >
                  <trainee-identity
                    :name="row.name"
                    :id="row.id"
                    :cohort="row.cohort"
                  />
                </nuxt-link-locale>
              </th>
              <td class="px-3 py-3">
                <template v-if="row.stage">
                  {{ t("common.stage", { n: row.stage.number }) }} ·
                  <bdi>{{ row.stage.name }}</bdi>
                </template>
                <span v-else class="text-content-secondary">{{
                  t("trainees.pendingBaseline")
                }}</span>
              </td>
              <td class="px-3 py-3">
                <bdi class="block">{{ row.assessment?.name ?? "—" }}</bdi>
                <span
                  v-if="row.assessment"
                  class="font-mono"
                  :class="scoreClass(row.assessment?.score ?? null)"
                >
                  <span v-if="row.assessment.score !== null"
                    ><span class="sm-num">{{ row.assessment.score }}%</span> ·
                  </span>
                  {{ t("cohort.matrix.artifacts", row.assessment) }}
                </span>
              </td>
              <td
                class="px-3 py-3 font-semibold"
                :class="signalClass(row.assessment?.score ?? null)"
              >
                {{ signal(row.assessment?.score ?? null) }}
              </td>
              <td class="px-3 py-3">
                <div class="flex items-center gap-2">
                  <VProgress
                    class="w-20"
                    :value="row.roadmapProgress ?? 0"
                    :label="t('trainees.progressFor', { name: row.name })"
                  />
                  <span class="sm-num font-mono">{{
                    row.roadmapProgress === null
                      ? "—"
                      : `${row.roadmapProgress}%`
                  }}</span>
                </div>
              </td>
              <td class="px-3 py-3">
                <VBadge :tone="statusTone[row.status]">{{
                  t(`status.${row.status}`)
                }}</VBadge>
              </td>
              <td class="px-3 py-3 font-mono">
                {{ formatAge(row.minutesSinceActivity, locale) }}
              </td>
              <td class="px-3 py-3 text-end">
                <nuxt-link-locale
                  :to="`/staff/trainees/${row.id}`"
                  class="sm-btn"
                  :class="actions[row.status].class"
                >
                  {{ t(`trainees.actions.${actions[row.status].key}`) }}
                </nuxt-link-locale>
              </td>
            </tr>
          </TransitionGroup>
        </table>
      </div>

      <TransitionGroup
        tag="ul"
        name="sm-list"
        class="divide-y divide-border md:hidden"
      >
        <li v-for="row in view.rows" :key="row.id" class="space-y-3 p-4 text-xs">
          <div class="flex flex-wrap items-start gap-3">
            <input
              v-model="selected"
              type="checkbox"
              class="mt-2 size-4 accent-primary"
              :value="row.id"
              :aria-label="t('trainees.bulk.select', { name: row.name })"
            />
            <nuxt-link-locale
              :to="`/staff/trainees/${row.id}`"
              class="me-auto min-w-44 flex-1 rounded-lg"
            >
              <trainee-identity
                :name="row.name"
                :id="row.id"
                :cohort="row.cohort"
              />
            </nuxt-link-locale>
            <VBadge :tone="statusTone[row.status]">{{
              t(`status.${row.status}`)
            }}</VBadge>
          </div>
          <dl class="grid grid-cols-2 gap-2">
            <div>
              <dt class="text-content-secondary">
                {{ t("trainees.columns.stage") }}
              </dt>
              <dd>
                <template v-if="row.stage"
                  >{{ t("common.stage", { n: row.stage.number }) }} ·
                  <bdi>{{ row.stage.name }}</bdi></template
                >
                <template v-else>{{ t("trainees.pendingBaseline") }}</template>
              </dd>
            </div>
            <div>
              <dt class="text-content-secondary">
                {{ t("trainees.columns.signal") }}
              </dt>
              <dd
                class="font-semibold"
                :class="signalClass(row.assessment?.score ?? null)"
              >
                {{ signal(row.assessment?.score ?? null) }}
              </dd>
            </div>
            <div>
              <dt class="text-content-secondary">
                {{ t("trainees.columns.progress") }}
              </dt>
              <dd class="sm-num font-mono">
                {{
                  row.roadmapProgress === null ? "—" : `${row.roadmapProgress}%`
                }}
              </dd>
            </div>
            <div>
              <dt class="text-content-secondary">
                {{ t("trainees.columns.assessment") }}
              </dt>
              <dd>
                <bdi class="block">{{ row.assessment?.name ?? "—" }}</bdi>
                <span
                  v-if="row.assessment"
                  class="font-mono"
                  :class="scoreClass(row.assessment?.score ?? null)"
                >
                  <span v-if="row.assessment.score !== null"
                    ><span class="sm-num">{{ row.assessment.score }}%</span> ·
                  </span>
                  {{ t("cohort.matrix.artifacts", row.assessment) }}
                </span>
              </dd>
            </div>
            <div>
              <dt class="text-content-secondary">
                {{ t("trainees.columns.activity") }}
              </dt>
              <dd class="font-mono">
                {{ formatAge(row.minutesSinceActivity, locale) }}
              </dd>
            </div>
          </dl>
          <nuxt-link-locale
            :to="`/staff/trainees/${row.id}`"
            class="sm-btn w-full"
            :class="actions[row.status].class"
          >
            {{ t(`trainees.actions.${actions[row.status].key}`) }}
          </nuxt-link-locale>
        </li>
      </TransitionGroup>
    </template>

    <div
      class="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-canvas px-5 py-3"
    >
      <p class="text-xs text-content-secondary">
        {{ t("common.showingTrainees", { n: view.rows.length, total }) }}
      </p>
      <VPagination v-if="view.pages > 1" v-model:page="page" :pages="view.pages" />
    </div>
    <assign-dialog v-model="assigning" :trainee-ids="selected" />
  </section>
</template>

<script lang="ts" setup>
import type { Trainee, TraineeStatus } from "~/types/candidates/trainee";

const { t, locale } = useI18n();

const props = defineProps<{
  rows: Trainee[];
  total: number;
  emptyText: string;
}>();

const columns = [
  "trainee",
  "stage",
  "assessment",
  "signal",
  "progress",
  "status",
  "activity",
  "actions",
];

const statusTone = {
  awaitingApproval: "warning",
  active: "success",
  needsCalibration: "danger",
  notAssessed: "neutral",
} as const;

const actions: Record<TraineeStatus, { key: string; class: string }> = {
  awaitingApproval: { key: "review", class: "sm-btn-primary" },
  needsCalibration: { key: "review", class: "sm-btn-primary" },
  active: { key: "inspect", class: "sm-btn-secondary" },
  notAssessed: { key: "inspect", class: "sm-btn-secondary" },
};

const signal = (score: number | null) =>
  score === null
    ? t("common.notAssessed")
    : t(`bands.${proficiencyBand(score)}`);

const signalClass = (score: number | null) =>
  score === null
    ? "text-content-secondary"
    : toneTextClass[proficiencyTone(score)];

const scoreClass = (score: number | null) => {
  if (score === null) return "text-content-secondary";
  return score < 40 ? "text-danger" : "text-primary";
};

const page = ref(1);
const view = computed(() => paginate(props.rows, page.value, PAGE_SIZE));

const exportSelected = () => {
  const chosen = props.rows.filter((row) => selected.value.includes(row.id));
  const headers = ["trainee", "stage", "assessment", "signal", "progress", "status"].map((key) => t(`trainees.columns.${key}`));
  const csv = toCsv(
    headers,
    chosen.map((row) => [row.name, row.stage?.number ?? null, row.assessment?.name ?? null, row.assessment?.score ?? null, row.roadmapProgress, t(`status.${row.status}`)]),
  );
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  link.download = `skillmetry-trainees-${todayIso()}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
};

const assigning = ref(false);

const selected = ref<string[]>([]);
// A row hidden by a filter must not stay selected for a bulk action.
watch(
  () => props.rows,
  (rows) =>
    (selected.value = selected.value.filter((id) =>
      rows.some((row) => row.id === id),
    )),
);

const allSelected = computed(
  () => props.rows.length > 0 && selected.value.length === props.rows.length,
);

const toggleAll = () => {
  selected.value = allSelected.value ? [] : props.rows.map((row) => row.id);
};
</script>