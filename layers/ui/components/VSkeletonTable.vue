<template>
  <VSkeletonRegion class="sm-card overflow-hidden">
    <div class="flex gap-4 border-b border-border bg-canvas px-4 py-3">
      <VSkeleton v-for="column in columns ?? 5" :key="column" class="h-3 flex-1" />
    </div>
    <div class="divide-y divide-border">
      <div v-for="row in rows ?? 5" :key="row" class="flex gap-4 px-4 py-4">
        <VSkeleton v-for="column in columns ?? 5" :key="column" class="h-4 flex-1" />
      </div>
    </div>
  </VSkeletonRegion>
</template>

<script lang="ts" setup>
defineProps<{ columns?: number; rows?: number }>();
</script>
