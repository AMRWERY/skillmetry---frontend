<template>
  <VSkeletonRegion v-if="pending" class="space-y-5">
    <VSkeleton class="h-4 w-32" />
    <VSkeleton class="h-9 w-72" />
    <div class="grid gap-5 lg:grid-cols-[1fr_20rem]">
      <div class="space-y-4">
        <VSkeletonPanel :rows="4" />
        <VSkeletonPanel :rows="4" />
      </div>
      <VSkeletonPanel :rows="5" bars />
    </div>
  </VSkeletonRegion>
  <review-editor v-else />
</template>

<script lang="ts" setup>
const route = useRoute();
const store = useReviewStore();
const skills = useSkillStore();
const setCrumb = useCrumbTitle();
const { pending } = useLoad(async () => {
  const [result] = await Promise.all([store.open(String(route.params.id)), skills.load()]);
  if (!result.ok && result.code === "NOT_FOUND") showError(createError({ statusCode: 404, fatal: true }));
  setCrumb(store.current?.title);
});

definePageMeta({
  layout: "staff",
  crumbs: ["nav.reviewQueue"],
});
</script>
