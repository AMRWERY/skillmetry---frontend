<template>
  <div class="sm-stagger space-y-5">
    <page-heading :title="t('adminProfile.title')" :subtitle="t('adminProfile.subtitle')" />

    <VSkeletonRegion v-if="pending" class="sm-card grid max-w-sm justify-items-center gap-3 p-6">
      <VSkeleton class="size-24 rounded-full" />
      <VSkeleton class="h-4 w-28" />
      <VSkeleton class="h-5 w-40" />
      <VSkeleton class="h-3 w-48" />
    </VSkeletonRegion>
    <VProfileIdentity v-else class="max-w-sm" :name="auth.user?.name ?? ''" :email="auth.user?.email ?? ''" :src="profile.avatar" :save="profile.setAvatar" />
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const auth = useAuthStore();
const profile = useProfileStore();
const { pending } = useLoad(profile.load);

definePageMeta({ layout: "staff", crumbs: ["nav.profile"] });

useSeoMeta({
  title: () => t("adminProfile.title"),
  ogTitle: () => t("adminProfile.title"),
  description: () => t("adminProfile.subtitle"),
  ogDescription: () => t("adminProfile.subtitle"),
});
</script>
