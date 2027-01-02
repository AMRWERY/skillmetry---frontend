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

    <VEmptyState v-if="!stages.length || !stages[0]!.total" icon="material-symbols:route-outline" compact :message="t('dashboard.progress.empty')" />
    <ul v-else class="mt-5 space-y-4">
      <li v-for="item in stages" :key="item.stage">
        <div class="flex justify-between gap-3 text-xs">
          <p class="font-semibold">{{ t("common.stage", { n: item.stage }) }} · <bdi>{{ item.title }}</bdi></p>
          <span class="sm-num font-mono">{{ item.completed }} / {{ item.total }} · {{ percentOf(item.completed, item.total) }}%</span>
        </div>
        <VProgress class="mt-1.5" :value="percentOf(item.completed, item.total)" :label="item.title" />
      </li>
    </ul>
  </section>
</template>

<script lang="ts" setup>
import type { StageProgress } from "~/types/system/dashboard";

const { t } = useI18n();

defineProps<{ stages: StageProgress[]; notAssessed: number }>();
</script>
