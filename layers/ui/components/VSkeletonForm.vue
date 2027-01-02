<template>
  <VSkeletonRegion class="sm-card space-y-4 p-5">
    <div v-for="field in fields ?? 4" :key="field" class="space-y-2">
      <VSkeleton class="h-3 w-24" />
      <VSkeleton class="h-10 w-full" />
    </div>
    <VSkeleton class="ms-auto h-9 w-24" />
  </VSkeletonRegion>
</template>

<script lang="ts" setup>
defineProps<{ fields?: number }>();
</script>
