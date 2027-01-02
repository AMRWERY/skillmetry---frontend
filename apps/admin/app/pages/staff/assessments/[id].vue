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
  <assessment-builder v-else />
</template>

<script lang="ts" setup>
const questions = useQuestionStore();
const assessments = useAssessmentStore();
const { pending } = useLoad(() => Promise.all([questions.load(), assessments.load()]));

definePageMeta({
  layout: "staff",
  crumbs: ["nav.assessmentBuilder"],
  key: (route) => route.path,
});
</script>
