<template>
  <!-- One card: a heading, then rows of text, each with a bar if `bars`. -->
  <VSkeletonRegion class="sm-card p-5">
    <VSkeleton class="h-5 w-40" />
    <div class="mt-4 space-y-4">
      <div v-for="row in rows ?? 4" :key="row" class="space-y-2">
        <div class="flex justify-between gap-4">
          <VSkeleton class="h-3 w-2/5" />
          <VSkeleton class="h-3 w-12" />
        </div>
        <VSkeleton v-if="bars" class="h-2 w-full" />
      </div>
    </div>
  </VSkeletonRegion>
</template>

<script lang="ts" setup>
defineProps<{ rows?: number; bars?: boolean }>();
</script>
