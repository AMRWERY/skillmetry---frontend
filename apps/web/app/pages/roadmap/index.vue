<template>
  <div class="mx-auto max-w-3xl px-4 py-8 sm:px-6">
    <page-heading :title="t('roadmap.heading')" :lead="t('roadmap.lead')">
      <p v-if="!pending && roadmap" class="sm-num text-3xl font-bold">{{ roadmap.progress }}%</p>
    </page-heading>

    <VSkeletonRegion v-if="pending" class="grid gap-6">
      <VSkeleton class="h-2 w-full" />
      <div v-for="stage in 3" :key="stage" class="space-y-3 border-s-2 border-border ps-6">
        <VSkeleton class="h-5 w-56" />
        <VSkeleton class="h-12 w-full" />
      </div>
    </VSkeletonRegion>
    <p v-else-if="store.failure" class="sm-card p-5 text-sm text-danger" role="alert">{{ t("assessments.loadFailed") }}</p>
    <VEmptyState v-else-if="!roadmap" class="sm-card" icon="material-symbols:route-outline" :message="t('roadmap.empty')" />
    <template v-else>
      <VProgress :value="roadmap.progress" :label="t('roadmap.heading')" />

      <ol class="sm-stagger mt-8 grid gap-6">
        <li v-for="(module, index) in roadmap.modules" :key="module.id" class="relative border-s-2 ps-6" :class="module.state === 'locked' ? 'border-border' : 'border-primary'">
          <span class="absolute -start-[9px] top-1 size-4 rounded-full border-2 border-canvas" :class="dot[module.state]" aria-hidden="true" />
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-base font-bold">{{ t("common.stage", { n: index + 1 }) }} · <bdi>{{ module.title }}</bdi></h2>
            <VBadge :tone="tones[module.state]">{{ t(`roadmap.state.${module.state}`) }}</VBadge>
          </div>
          <p v-if="module.state === 'locked'" class="mt-1 text-xs text-content-muted">{{ t("roadmap.locked") }}</p>

          <details v-else class="sm-card group mt-3" :open="module.state === 'current'">
            <summary class="motion-color flex min-h-11 cursor-pointer list-none items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold hover:bg-surface-hover">
              <Icon :name="icons[module.state]" class="size-5 shrink-0" :class="iconTone[module.state]" />
              <span class="flex-1">{{ t("roadmap.details", { hours: module.effortHours }) }}</span>
              <Icon name="material-symbols:expand-more" class="motion-color size-5 text-content-secondary group-open:rotate-180" />
            </summary>
            <div class="motion-fade-in space-y-3 border-t border-border px-4 py-3 text-xs">
              <template v-for="key in lists" :key="key">
                <div v-if="module[key].length">
                  <h3 class="font-bold">{{ t(`roadmap.sections.${key}`) }}</h3>
                  <ul class="mt-1 grid gap-1 text-content-secondary">
                    <li v-for="line in module[key]" :key="line" dir="auto">{{ line }}</li>
                  </ul>
                </div>
              </template>
              <div v-if="module.resources.length">
                <h3 class="font-bold">{{ t("roadmap.sections.resources") }}</h3>
                <ul class="mt-1 grid gap-1">
                  <li v-for="resource in module.resources" :key="resource.url">
                    <a :href="resource.url" target="_blank" rel="noopener noreferrer" class="font-semibold text-primary" dir="auto">{{ resource.title }}</a>
                  </li>
                </ul>
              </div>
              <div v-if="module.checkpoint">
                <h3 class="font-bold">{{ t("roadmap.sections.checkpoint") }}</h3>
                <p class="mt-1 text-content-secondary" dir="auto">{{ module.checkpoint }}</p>
              </div>
            </div>
          </details>
        </li>
      </ol>
    </template>
  </div>
</template>

<script lang="ts" setup>
import type { Tone } from "@skillmetry/ui/types/proficiency";
import type { ModuleState } from "~/types/learning/roadmap";

const { t } = useI18n();
const store = useRoadmapStore();
const roadmap = computed(() => store.roadmap);
const { pending } = useLoad(store.load);

const lists = ["objectives", "lessons", "tasks", "criteria"] as const;

const tones: Record<ModuleState, Tone> = { done: "success", current: "info", locked: "neutral" };
const dot: Record<ModuleState, string> = { done: "bg-success", current: "bg-primary", locked: "bg-border-strong" };
const icons: Record<ModuleState, string> = {
  done: "material-symbols:check-circle",
  current: "material-symbols:play-circle-outline",
  locked: "material-symbols:lock-outline",
};
const iconTone: Record<ModuleState, string> = { done: "text-success", current: "text-primary", locked: "text-content-muted" };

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
