<template>
  <section class="sm-card p-5">
    <div class="flex flex-wrap items-start justify-between gap-2">
      <div>
        <h2 class="text-lg font-bold">{{ t("dashboard.progress.title") }}</h2>
        <p class="text-xs text-content-secondary">
          {{ t("dashboard.progress.subtitle") }}
        </p>
      </div>
      <VBadge tone="neutral">{{
        t("dashboard.progress.notAssessed", { n: notAssessed })
      }}</VBadge>
    </div>

    <div
      class="mt-5 rounded-xl border border-border bg-canvas p-4 ps-12"
      aria-hidden="true"
    >
      <div class="relative mt-3 h-32 border-b border-border-strong">
        <div
          v-for="line in gridLines"
          :key="line"
          class="absolute inset-x-0 border-t border-dashed border-border"
          :style="{ bottom: `${line}%` }"
        >
          <span
            class="sm-num absolute -start-9 -top-2 text-[10px] text-content-secondary"
            >{{ line }}%</span
          >
        </div>
        <div class="absolute inset-0 flex items-end justify-around">
          <div
            v-for="(item, index) in stages"
            :key="item.stage"
            class="motion-fade-in w-14 rounded-t-md"
            :class="barColors[index % barColors.length]"
            :style="{ height: `${percentOf(item.completed, item.total)}%` }"
          />
        </div>
      </div>
      <div
        class="mt-2 flex justify-around text-center text-[11px] font-semibold text-content-secondary"
      >
        <span v-for="item in stages" :key="item.stage">
          {{ t("common.stage", { n: item.stage }) }} ·
          <span class="sm-num"
            >{{ percentOf(item.completed, item.total) }}%</span
          >
        </span>
      </div>
    </div>

    <dl class="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div v-for="item in stages" :key="item.stage">
        <dt class="text-xs font-semibold text-content-secondary">
          {{ t(`dashboard.progress.areas.${item.area}`) }}
        </dt>
        <dd class="sm-num font-mono text-sm">
          {{ item.completed }} / {{ item.total }}
        </dd>
      </div>
    </dl>
  </section>
</template>

<script lang="ts" setup>
import type { StageProgress } from "~/types/system/dashboard";

const { t } = useI18n();

defineProps<{ stages: StageProgress[]; notAssessed: number }>();

const barColors = [
  "bg-[#7667F7]",
  "bg-[#8A7EF8]",
  "bg-[#A78BFA]",
  "bg-[#42D6E8]",
];

const gridLines = [100, 66, 33, 0];
</script>