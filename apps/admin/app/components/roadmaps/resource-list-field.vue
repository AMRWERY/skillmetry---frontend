<template>
  <fieldset class="grid gap-2">
    <legend class="mb-1 text-xs font-semibold">{{ t("roadmaps.form.resources") }}</legend>
    <div v-for="(resource, index) in resources" :key="index" class="flex flex-wrap gap-2">
      <input v-model="resource.title" class="sm-input min-w-0 flex-1 basis-32" dir="auto" :placeholder="t('roadmaps.form.resourceTitle')" :aria-label="t('roadmaps.form.resourceTitle')" />
      <input v-model="resource.url" type="url" class="sm-input min-w-0 flex-[2] basis-40" dir="ltr" placeholder="https://" :aria-label="t('roadmaps.form.resourceUrl')" />
      <button type="button" class="sm-btn sm-btn-secondary px-2" :aria-label="t('common.remove')" @click="resources.splice(index, 1)">
        <Icon name="material-symbols:close" class="size-4" />
      </button>
    </div>
    <button type="button" class="sm-btn sm-btn-secondary justify-self-start" @click="resources.push({ title: '', url: '' })">
      {{ t("roadmaps.form.addResource") }}
    </button>
  </fieldset>
</template>

<script lang="ts" setup>
import type { RoadmapResource } from "@skillmetry/core/types/authoring";

const { t } = useI18n();

const resources = defineModel<RoadmapResource[]>({ required: true });
</script>
