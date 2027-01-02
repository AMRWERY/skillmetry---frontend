<template>
  <section class="sm-card p-5">
    <div class="flex items-center justify-between gap-2">
      <h2 class="text-lg font-bold">{{ t("profile.roadmap.title") }}</h2>
      <span class="sm-num font-mono text-sm text-primary"
        >{{ roadmap.progress }}%</span
      >
    </div>
    <VProgress
      class="mt-3"
      :value="roadmap.progress"
      :label="t('profile.roadmap.title')"
    />
    <ol class="mt-3 grid grid-cols-3 gap-2 text-xs">
      <li
        v-for="stage in roadmap.stages"
        :key="stage.number"
        class="rounded-lg border p-2"
        :class="
          stage.number === current
            ? 'border-primary bg-primary-soft text-on-primary-soft'
            : 'border-transparent bg-canvas'
        "
        :aria-current="stage.number === current ? 'step' : undefined"
      >
        <p
          class="font-bold"
          :class="{ 'text-success': stage.number < current }"
        >
          {{ t("common.stage", { n: stage.number }) }}
          <template v-if="stage.number === current">
            · {{ t("profile.roadmap.now") }}</template
          >
        </p>
        <bdi>{{ stage.name }}</bdi>
      </li>
    </ol>
  </section>
</template>

<script lang="ts" setup>
import type { TraineeProfile } from "~/types/candidates/trainee";

const { t } = useI18n();

defineProps<{ roadmap: TraineeProfile["roadmap"]; current: number }>();
</script>