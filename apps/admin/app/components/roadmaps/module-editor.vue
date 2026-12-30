<template>
  <section class="sm-card grid gap-4 p-4">
    <div class="grid gap-3 sm:grid-cols-[1fr_9rem]">
      <label class="grid gap-1 text-xs font-semibold">
        {{ t("roadmaps.form.moduleTitle") }}
        <input v-model="module.title" class="sm-input" dir="auto" maxlength="100" />
      </label>
      <label class="grid gap-1 text-xs font-semibold">
        {{ t("roadmaps.form.effort") }}
        <input v-model.number="module.effortHours" type="number" min="1" class="sm-input w-full" />
      </label>
    </div>
    <line-list-field v-model="module.objectives" :label="t('roadmaps.form.objectives')" />
    <fieldset v-if="others.length" class="grid gap-1">
      <legend class="mb-1 text-xs font-semibold">{{ t("roadmaps.form.prerequisites") }}</legend>
      <label v-for="other in others" :key="other.id" class="flex items-center gap-2 text-xs">
        <input v-model="module.prerequisiteIds" type="checkbox" :value="other.id" />
        <bdi>{{ other.title || t("common.untitled") }}</bdi>
      </label>
    </fieldset>
    <line-list-field v-model="module.lessons" :label="t('roadmaps.form.lessons')" />
    <resource-list-field v-model="module.resources" />
    <line-list-field v-model="module.tasks" :label="t('roadmaps.form.tasks')" />
    <label class="grid gap-1 text-xs font-semibold">
      {{ t("roadmaps.form.checkpoint") }}
      <input v-model="module.checkpoint" class="sm-input" dir="auto" />
    </label>
    <line-list-field v-model="module.criteria" :label="t('roadmaps.form.criteria')" />
  </section>
</template>

<script lang="ts" setup>
import type { RoadmapModuleDraft } from "@skillmetry/core/types/authoring";

const { t } = useI18n();

defineProps<{ others: RoadmapModuleDraft[] }>();

const module = defineModel<RoadmapModuleDraft>({ required: true });
</script>
