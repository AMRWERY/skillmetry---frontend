<template>
  <div class="mx-auto max-w-5xl px-4 py-8 sm:px-6">
    <page-heading :title="t('profile.heading')" :lead="t('profile.lead')" />

    <div class="sm-stagger grid items-start gap-5 lg:grid-cols-[20rem_1fr]">
      <VProfileIdentity :name="profile.name" :email="profile.email" :src="profile.avatar" :save="profile.setAvatar" />

      <div class="grid gap-5">
        <profile-editor />

        <VChangePasswordForm :change="auth.changeOwnPassword" @changed="signedOut" />

        <section class="sm-card p-5">
          <h2 class="text-sm font-bold">{{ t("profile.details") }}</h2>
          <VSkeletonRegion v-if="pending" class="mt-4 grid gap-3 sm:grid-cols-3">
            <VSkeleton v-for="n in 3" :key="n" class="h-24 rounded-xl" />
          </VSkeletonRegion>
          <dl v-else class="mt-4 grid gap-3 sm:grid-cols-3">
            <div
              v-for="row in details"
              :key="row.label"
              class="rounded-xl border border-border bg-canvas p-4"
            >
              <Icon :name="row.icon" class="size-5 text-primary" />
              <dt class="mt-3 text-xs text-content-secondary">
                {{ row.label }}
              </dt>
              <dd class="mt-0.5 text-sm font-bold" dir="auto">
                {{ row.value }}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const { t, locale } = useI18n();
const localePath = useLocalePath();
const auth = useAuthStore();
const profile = useProfileStore();
const { show } = useToastStore();

const { pending } = useLoad(profile.loadDetails);

const signedOut = async () => {
  show(t("auth.account.done"));
  await navigateTo(localePath("/auth/sign-in"));
};

const details = computed(() => [
  {
    label: t("profile.id"),
    icon: "material-symbols:badge-outline",
    value: auth.user ? candidateCode(auth.user.id) : "—",
  },
  {
    label: t("profile.cohort"),
    icon: "material-symbols:group-outline",
    value: profile.details?.cohort || "—",
  },
  {
    label: t("profile.started"),
    icon: "material-symbols:calendar-month-outline",
    value: profile.details
      ? formatDate(profile.details.startedOn, locale.value)
      : "—",
  },
]);

useSeoMeta({
  title: () => t("profile.seo.title"),
  ogTitle: () => t("profile.seo.title"),
  description: () => t("profile.seo.description"),
  ogDescription: () => t("profile.seo.description"),
});

definePageMeta({
  middleware: "trainee",
});
</script>