<template>
  <div class="sm-stagger space-y-5">
    <div class="flex flex-wrap items-start justify-between gap-4">
      <div class="max-w-2xl">
        <h1 class="text-3xl font-bold">{{ t("trainees.title") }}</h1>
        <p class="mt-1 text-[13px] text-content-secondary">
          {{ t("trainees.subtitle") }}
        </p>
      </div>
      <VRefreshButton :refresh="reload" />
    </div>

    <trainee-filters v-model="filters" :options="options" />

    <!-- Wrapper: keeps the page's entrance animation off the elements being swapped. -->
    <div>
      <Transition name="sm-swap" mode="out-in">
        <p v-if="store.failure" class="sm-card p-10 text-center text-sm text-danger" role="alert">
          {{ t(authErrorKey(store.failure)) }}
        </p>
        <VSkeletonTable v-else-if="pending" :columns="7" :rows="6" />
        <trainee-table
          v-else
          :rows="rows"
          :total="store.rows.length"
          :empty-text="store.rows.length ? t('trainees.noMatch') : t('trainees.empty')"
        />
      </Transition>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { TraineeFilterValues } from "~/types/candidates/trainee";

const { t } = useI18n();

const store = useCandidateStore();
const { pending, reload } = useLoad(store.load);

const route = useRoute();
const filters = ref<TraineeFilterValues>({
  search: String(route.query.q ?? ""),
  status: "all",
  stage: "all",
  cohort: "all",
});

watch(
  () => route.query.q,
  (q) => (filters.value.search = String(q ?? "")),
);

const unique = (values: string[]) => [...new Set(values)].sort();

const stageKey = (stage: number | undefined) => String(stage ?? "pending");

const options = computed(() => {
  const withAll = (values: string[], label: (value: string) => string) => [
    { value: "all", label: t("common.all") },
    ...values.map((value) => ({ value, label: label(value) })),
  ];
  return {
    status: withAll(unique(store.rows.map((x) => x.status)), (value) =>
      t(`status.${value}`),
    ),
    stage: withAll(
      unique(store.rows.map((x) => stageKey(x.stage?.number))),
      (value) =>
        value === "pending"
          ? t("trainees.pendingBaseline")
          : t("common.stage", { n: value }),
    ),
    cohort: withAll(unique(store.rows.map((x) => x.cohort).filter(Boolean)), (value) => value),
  };
});

const rows = computed(() => store.filtered(filters.value));

definePageMeta({ layout: "staff", crumbs: ["nav.trainees"] });

useSeoMeta({
  title: () => t("trainees.title"),
  ogTitle: () => t("trainees.title"),
  description: () => t("trainees.subtitle"),
  ogDescription: () => t("trainees.subtitle"),
});
</script>