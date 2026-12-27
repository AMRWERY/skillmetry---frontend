<template>
  <div class="mx-auto max-w-3xl px-4 py-8 sm:px-6">
    <PageHeading :title="t('profile.heading')" :lead="t('profile.lead')" />

    <div class="sm-stagger grid gap-4">
      <section class="sm-card p-5">
        <div class="flex items-center gap-4">
          <span class="grid size-16 place-items-center rounded-2xl bg-primary-soft text-xl font-bold text-on-primary-soft">{{ initials(account.name) }}</span>
          <div class="min-w-0">
            <h2 class="text-lg font-bold">{{ account.name }}</h2>
            <p class="break-all text-sm text-content-secondary" dir="ltr">{{ account.email }}</p>
          </div>
        </div>
        <dl class="mt-5 grid gap-4 text-sm sm:grid-cols-2">
          <div v-for="row in details" :key="row.label">
            <dt class="text-xs text-content-secondary">{{ row.label }}</dt>
            <dd class="mt-0.5 font-semibold">{{ row.value }}</dd>
          </div>
        </dl>
      </section>

      <section class="sm-card flex flex-wrap items-center justify-between gap-3 p-5">
        <h2 class="text-sm font-bold">{{ t("profile.preferences") }}</h2>
        <div class="flex gap-2"><VToggleLocale /><VToggleTheme /></div>
      </section>

      <section class="sm-card flex flex-wrap items-center justify-between gap-3 p-5">
        <p class="text-xs text-content-secondary">{{ t("profile.demo") }}</p>
        <div class="flex flex-wrap gap-2">
          <button type="button" class="sm-btn sm-btn-secondary" @click="reset">{{ t("profile.reset") }}</button>
          <button type="button" class="sm-btn sm-btn-secondary" @click="signOut">
            <Icon name="material-symbols:logout" class="size-4 rtl:-scale-x-100" />{{ t("profile.signOut") }}
          </button>
        </div>
      </section>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { account } from "~/mocks/portal.mock";

const { t, locale } = useI18n();
const localePath = useLocalePath();
const auth = useAuthStore();
const attempt = useAttemptStore();
const task = useTaskStore();
const { show } = useToastStore();

definePageMeta({ middleware: "trainee" });

const details = computed(() => [
  { label: t("profile.id"), value: account.id },
  { label: t("profile.cohort"), value: account.cohort },
  { label: t("profile.evaluator"), value: account.evaluator },
  { label: t("profile.started"), value: formatDate(account.startedOn, locale.value) },
]);

const reset = () => {
  attempt.reset();
  task.reset();
  show(t("profile.resetDone"));
};
const signOut = async () => {
  auth.signOut();
  await navigateTo(localePath("/"));
};

useSeoMeta({
  title: () => t("profile.seo.title"),
  ogTitle: () => t("profile.seo.title"),
  description: () => t("profile.seo.description"),
  ogDescription: () => t("profile.seo.description"),
});
</script>
