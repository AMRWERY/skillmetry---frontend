<template>
  <div class="sm-card flex flex-wrap items-center justify-between gap-3 p-4">
    <label
      class="flex h-9 w-full items-center gap-2 rounded-lg border border-border bg-canvas px-3 sm:w-64"
    >
      <Icon
        name="material-symbols:search"
        class="size-4 text-content-secondary"
      />
      <span class="sr-only">{{ t("trainees.filters.search") }}</span>
      <input
        v-model="filters.search"
        type="search"
        class="w-full bg-transparent text-xs"
        :placeholder="t('trainees.filters.search')"
      />
    </label>
    <div
      class="grid w-full grid-cols-1 gap-2 sm:grid-cols-2 lg:w-[680px] lg:grid-cols-4"
    >
      <VSelect
        v-model="filters.status"
        :label="t('trainees.columns.status')"
        :options="options.status"
      />
      
      <VSelect
        v-model="filters.evaluator"
        :label="t('trainees.filters.evaluator')"
        :options="options.evaluator"
      />

      <VSelect
        v-model="filters.stage"
        :label="t('trainees.filters.stage')"
        :options="options.stage"
      />

      <VSelect
        v-model="filters.cohort"
        :label="t('trainees.filters.cohort')"
        :options="options.cohort"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { SelectOption } from "@skillmetry/ui/types/select";
import type { TraineeFilterValues } from "~/types/trainee";

const { t } = useI18n();

defineProps<{
  options: Record<"status" | "evaluator" | "stage" | "cohort", SelectOption[]>;
}>();

const filters = defineModel<TraineeFilterValues>({ required: true });
</script>