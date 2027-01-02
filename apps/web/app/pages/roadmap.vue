<template>
  <div class="mx-auto max-w-3xl px-4 py-8 sm:px-6">
    <page-heading :title="t('roadmap.heading')" :lead="t('roadmap.lead')">
      <p class="sm-num text-3xl font-bold">{{ roadmapProgress }}%</p>
    </page-heading>
    <VProgress :value="roadmapProgress" :label="t('roadmap.heading')" />

    <ol class="sm-stagger mt-8 grid gap-6">
      <li
        v-for="stage in stages"
        :key="stage.number"
        class="relative border-s-2 ps-6"
        :class="stage.state === 'locked' ? 'border-border' : 'border-primary'"
      >
        <span
          class="absolute -start-[9px] top-1 size-4 rounded-full border-2 border-canvas"
          :class="dot[stage.state]"
          aria-hidden="true"
        />
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-base font-bold">
            {{ t("common.stage", { n: stage.number }) }} ·
            <span dir="ltr">{{ stage.name }}</span>
          </h2>
          <VBadge :tone="tones[stage.state]">{{
            t(`roadmap.state.${stage.state}`)
          }}</VBadge>
        </div>
        <p
          v-if="stage.state === 'locked'"
          class="mt-1 text-xs text-content-muted"
        >
          {{ t("roadmap.locked", { name: account.evaluator }) }}
        </p>

        <ul class="mt-3 grid gap-2">
          <li v-for="module in stage.modules" :key="module.title">
            <details class="sm-card group" :open="module.state === 'current'">
              <summary
                class="motion-color flex min-h-11 cursor-pointer list-none items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold hover:bg-surface-hover"
              >
                <Icon
                  :name="icons[module.state]"
                  class="size-5 shrink-0"
                  :class="iconTone[module.state]"
                />
                <span class="flex-1" dir="auto">{{ module.title }}</span>
                <Icon
                  name="material-symbols:expand-more"
                  class="motion-color size-5 text-content-secondary group-open:rotate-180"
                />
              </summary>
              <div class="motion-fade-in border-t border-border px-4 py-3">
                <ul
                  v-if="module.resources.length"
                  class="grid gap-1 text-xs text-content-secondary"
                  dir="ltr"
                >
                  <li v-for="resource in module.resources" :key="resource">
                    {{ resource }}
                  </li>
                </ul>
                <p v-else class="text-xs text-content-muted">
                  {{ t("roadmap.later") }}
                </p>
              </div>
            </details>
          </li>
        </ul>
      </li>
    </ol>
  </div>
</template>

<script lang="ts" setup>
import type { Tone } from "@skillmetry/ui/types/proficiency";
import { account, roadmapProgress, stages } from "~/mocks/portal.mock";
import type { ModuleState } from "~/types/learning/roadmap";

const { t } = useI18n();

const tones: Record<ModuleState, Tone> = {
  done: "success",
  current: "info",
  locked: "neutral",
};

const dot: Record<ModuleState, string> = {
  done: "bg-success",
  current: "bg-primary",
  locked: "bg-border-strong",
};

const icons: Record<ModuleState, string> = {
  done: "material-symbols:check-circle",
  current: "material-symbols:play-circle-outline",
  locked: "material-symbols:lock-outline",
};
const iconTone: Record<ModuleState, string> = {
  done: "text-success",
  current: "text-primary",
  locked: "text-content-muted",
};

useSeoMeta({
  title: () => t("roadmap.seo.title"),
  ogTitle: () => t("roadmap.seo.title"),
  description: () => t("roadmap.seo.description"),
  ogDescription: () => t("roadmap.seo.description"),
});

definePageMeta({
  middleware: "trainee",
});
</script>