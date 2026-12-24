<template>
  <section class="sm-card p-5">
    <div class="flex items-center justify-between gap-2">
      <div>
        <h2 class="text-lg font-bold">{{ t("dashboard.activity.title") }}</h2>
        <p class="text-xs text-content-secondary">
          {{ t("dashboard.activity.subtitle") }}
        </p>
      </div>
      <span class="font-mono text-xs text-content-secondary">{{
        t("dashboard.activity.live")
      }}</span>
    </div>

    <p v-if="!items.length" class="mt-4 text-sm text-content-secondary">
      {{ t("dashboard.activity.empty") }}
    </p>
    <ul v-else class="mt-2 divide-y divide-border">
      <li v-for="item in items" :key="item.id" class="flex gap-3 py-3">
        <span
          class="grid size-8 shrink-0 place-items-center rounded-full"
          :class="appearance[item.type].class"
        >
          <Icon
            :name="`material-symbols:${appearance[item.type].icon}`"
            class="size-4"
          />
        </span>
        <div class="min-w-0 flex-1">
          <p class="text-[13px]">
            {{ t(`dashboard.activity.${item.type}.title`, item.params) }}
          </p>
          <p class="text-xs text-content-secondary">
            {{ t(`dashboard.activity.${item.type}.detail`, item.params) }}
          </p>
        </div>
        <time
          class="whitespace-nowrap font-mono text-xs text-content-secondary"
          >{{ formatAge(item.minutesAgo) }}</time
        >
      </li>
    </ul>
  </section>
</template>

<script lang="ts" setup>
import type { Activity } from "~/types/dashboard";

defineProps<{ items: Activity[] }>();

const { t, locale } = useI18n();
const relativeTime = computed(
  () =>
    new Intl.RelativeTimeFormat(`${locale.value}-u-nu-latn`, {
      style: "narrow",
    }),
);
const formatAge = (minutes: number) =>
  minutes < 60
    ? relativeTime.value.format(-minutes, "minute")
    : relativeTime.value.format(-Math.round(minutes / 60), "hour");

const appearance: Record<Activity["type"], { icon: string; class: string }> = {
  approved: {
    icon: "check-circle-outline",
    class: "bg-success/15 text-success",
  },
  submitted: { icon: "code", class: "bg-primary-soft text-on-primary-soft" },
  calibration: { icon: "tune", class: "bg-warning/18 text-warning" },
  enrolled: {
    icon: "assignment-add-outline",
    class: "bg-surface-hover text-content-secondary",
  },
};
</script>