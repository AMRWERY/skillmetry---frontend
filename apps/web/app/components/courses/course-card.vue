<template>
  <article class="sm-card p-5">
    <div class="flex flex-wrap items-start justify-between gap-2">
      <div class="min-w-0">
        <p class="text-xs font-bold text-primary">
          {{ t(`learning.kind.${row.course.kind}`) }} ·
          <bdi>{{ skillNames[row.course.skill] ?? row.course.skill }}</bdi>
        </p>
        <h2 class="text-base font-bold" dir="auto">{{ row.course.title }}</h2>
      </div>
      <VBadge :tone="row.overdue ? 'danger' : tones[row.status]">{{
        row.overdue ? t("learning.overdue") : t(`learning.status.${row.status}`)
      }}</VBadge>
    </div>
    <p class="mt-1 text-sm text-content-secondary" dir="auto">
      {{ row.course.description }}
    </p>
    <p class="mt-3 rounded-lg bg-info/15 p-3 text-sm">
      <span class="block font-semibold">{{ t("courses.why") }}</span>
      <span class="block" dir="auto">{{ row.reason }}</span>
    </p>
    <p class="mt-2 text-xs text-content-muted">
      {{ t("learning.due", { date: formatDate(row.dueOn, locale) }) }} ·
      {{ t("learning.minutes", { n: row.course.minutes }) }}
    </p>
    <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
      <VSegmented
        :model-value="row.status"
        :options="options"
        :label="t('courses.statusFor', { title: row.course.title })"
        @update:model-value="$emit('status', $event)"
      />
      <a
        :href="row.course.url"
        target="_blank"
        rel="noopener noreferrer"
        class="sm-btn sm-btn-primary"
      >
        <Icon name="material-symbols:open-in-new" class="sm-arrow-diag size-4 rtl:-scale-x-100" />
        {{ t("courses.open") }}
      </a>
    </div>
  </article>
</template>

<script lang="ts" setup>
import type { AssignmentStatus } from "@skillmetry/core/types/learning";
import type { Tone } from "@skillmetry/ui/types/proficiency";
import type { AssignedCourse } from "~/types/learning/course";

const { t, locale } = useI18n();

defineProps<{ row: AssignedCourse }>();

defineEmits<{ status: [value: AssignmentStatus] }>();

const tones: Record<AssignmentStatus, Tone> = {
  notStarted: "neutral",
  inProgress: "info",
  done: "success",
};

const options = computed(() =>
  (["notStarted", "inProgress", "done"] as const).map((value) => ({
    value,
    label: t(`learning.status.${value}`),
  })),
);
</script>
