<template>
  <VSkeletonRegion v-if="pending" class="space-y-5">
    <VSkeleton class="h-9 w-64" />
    <div class="grid gap-5 lg:grid-cols-[1fr_20rem]">
      <VSkeletonForm :fields="5" />
      <VSkeletonForm :fields="4" />
    </div>
  </VSkeletonRegion>
  <question-editor v-else />
</template>

<script lang="ts" setup>
const { pending } = useLoad(useQuestionStore().load);

definePageMeta({
  layout: "staff",
  crumbs: ["nav.questionBank"],
  key: (route) => String(route.params.id),
});
</script>
