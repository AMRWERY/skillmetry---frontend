<template>
  <VSkeletonRegion class="grid gap-4 sm:grid-cols-2" :class="(count ?? 4) === 3 ? 'sm:grid-cols-3' : 'xl:grid-cols-4'">
    <div v-for="card in count ?? 4" :key="card" class="sm-card flex items-start justify-between gap-3 p-5">
      <div class="flex-1 space-y-3">
        <VSkeleton class="h-3 w-24" />
        <VSkeleton class="h-8 w-16" />
        <VSkeleton class="h-3 w-32" />
      </div>
      <VSkeleton class="size-9" />
    </div>
  </VSkeletonRegion>
</template>

<script lang="ts" setup>
defineProps<{ count?: number }>();
</script>
