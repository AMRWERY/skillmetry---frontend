<template>
  <VSkeletonRegion v-if="pending" class="space-y-5">
    <VSkeleton class="h-9 w-64" />
    <div class="grid gap-5 lg:grid-cols-[1fr_18rem]">
      <div class="space-y-4">
        <VSkeletonForm :fields="2" />
        <VSkeletonPanel :rows="4" />
      </div>
      <VSkeletonPanel :rows="5" />
    </div>
  </VSkeletonRegion>
  <roadmap-builder v-else />
</template>

<script lang="ts" setup>
const { pending } = useLoad(useRoadmapStore().load);

definePageMeta({ layout: "staff", crumbs: ["nav.roadmaps"], key: (route) => route.path });
</script>
