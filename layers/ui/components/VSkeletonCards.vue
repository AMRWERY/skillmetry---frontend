<template>
  <!-- A stack (or grid) of cards, each a title, some lines and a button. Set the grid with a class. -->
  <VSkeletonRegion class="grid gap-4">
    <div v-for="card in count ?? 3" :key="card" class="sm-card flex flex-wrap items-center justify-between gap-4 p-5">
      <div class="min-w-0 flex-1 space-y-2">
        <VSkeleton class="h-4 w-1/2" />
        <VSkeleton v-for="line in lines ?? 2" :key="line" class="h-3 w-3/4" />
      </div>
      <VSkeleton v-if="action" class="h-9 w-20" />
    </div>
  </VSkeletonRegion>
</template>

<script lang="ts" setup>
defineProps<{ count?: number; lines?: number; action?: boolean }>();
</script>
