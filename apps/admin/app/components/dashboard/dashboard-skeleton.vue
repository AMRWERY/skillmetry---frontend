<template>
  <div class="space-y-5" aria-busy="true">
    <span class="sr-only" role="status">{{ t("common.loading") }}</span>
    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div
        v-for="n in 4"
        :key="n"
        class="sm-card motion-pulse-soft h-28 bg-surface-hover"
      />
    </div>
    <div class="grid gap-5 xl:grid-cols-5">
      <div
        class="sm-card motion-pulse-soft h-96 bg-surface-hover xl:col-span-3"
      />
      <div
        class="sm-card motion-pulse-soft h-96 bg-surface-hover xl:col-span-2"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();
</script>