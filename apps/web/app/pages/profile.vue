<template>
  <div class="mx-auto max-w-3xl px-4 py-8 sm:px-6">
    <page-heading :title="t('profile.heading')" :lead="t('profile.lead')" />

    <div class="sm-stagger grid gap-4">
      <profile-editor />

      <section class="sm-card p-5">
        <dl class="grid gap-4 text-sm sm:grid-cols-2">
          <div v-for="row in details" :key="row.label">
            <dt class="text-xs text-content-secondary">{{ row.label }}</dt>
            <dd class="mt-0.5 font-semibold">{{ row.value }}</dd>
          </div>
        </dl>
      </section>

      <section
        class="sm-card flex flex-wrap items-center justify-between gap-3 p-5"
      >
        <p class="text-xs text-content-secondary">{{ t("profile.demo") }}</p>
        <div class="flex flex-wrap gap-2">
          <button type="button" class="sm-btn sm-btn-secondary" @click="reset">
            {{ t("profile.reset") }}
          </button>
          <button
            type="button"
            class="sm-btn sm-btn-secondary"
            @click="signOut"
          >
            <Icon
              name="material-symbols:logout"
              class="sm-arrow size-4 rtl:-scale-x-100"
            />{{ t("profile.signOut") }}
          </button>
        </div>
      </section>
    </div>
  </div>
</template>

<script lang="ts" setup>
const { t, locale } = useI18n();
const localePath = useLocalePath();
const auth = useAuthStore();
const attempt = useAttemptStore();
const task = useTaskStore();
const course = useCourseStore();
const profile = useProfileStore();
const { show } = useToastStore();

onMounted(profile.loadDetails);

const details = computed(() => [
  { label: t("profile.id"), value: auth.user ? candidateCode(auth.user.id) : "—" },
  { label: t("profile.cohort"), value: profile.details?.cohort || "—" },
  {
    label: t("profile.started"),
    value: profile.details ? formatDate(profile.details.startedOn, locale.value) : "—",
  },
]);

const reset = () => {
  attempt.reset();
  task.reset();
  course.reset();
  profile.reset();
  show(t("profile.resetDone"));
};
const signOut = async () => {
  const result = await auth.signOut();
  if (!result.ok) return show(t(authErrorKey(result.code)));
  await navigateTo(localePath("/"));
};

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