<template>
  <div class="sm-stagger space-y-5">
    <page-heading :title="t('settings.title')" :subtitle="t('settings.subtitle')" />

    <p v-if="store.failure" class="sm-card p-5 text-sm text-danger" role="alert">{{ t(authErrorKey(store.failure)) }}</p>

    <div class="grid gap-5 lg:grid-cols-2">
      <VSkeletonForm v-if="pending" :fields="1" />
      <form v-else class="sm-card flex flex-col gap-4 p-5" novalidate @submit.prevent="run('save', save)">
        <header class="flex items-center gap-3">
          <span :class="badge" aria-hidden="true"><Icon name="material-symbols:apartment" class="size-5" /></span>
          <h2 class="text-sm font-bold">{{ t("settings.organization") }}</h2>
        </header>
        <label class="grid gap-1.5 text-xs font-semibold">
          {{ t("settings.organizationName") }}
          <input v-model="organization" class="sm-input" dir="auto" maxlength="80" />
          <span v-if="error" class="text-danger" role="alert">{{ t("settings.organizationError") }}</span>
        </label>
        <button type="submit" class="sm-btn sm-btn-primary mt-auto self-end" :disabled="!!busy">
          <VLoadingSpinner v-if="busy" />{{ busy ? t("busy.saving") : t("common.save") }}
        </button>
      </form>

      <!-- Two equal rows, as tall together as the card beside them. -->
      <div class="grid grid-rows-2 gap-5">
        <section v-for="card in notices" :key="card.key" class="sm-card flex flex-col gap-3 p-5">
          <header class="flex items-center gap-3">
            <span :class="badge" aria-hidden="true"><Icon :name="card.icon" class="size-5" /></span>
            <h2 class="text-sm font-bold">{{ t(`settings.${card.key}.title`) }}</h2>
          </header>
          <p class="text-sm leading-relaxed text-content-secondary">{{ t(`settings.${card.key}.body`) }}</p>
        </section>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const store = useSettingsStore();
const { show } = useToastStore();
const { busy, run } = useBusy();

const badge = "grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-on-primary-soft";
const notices = [
  { key: "security", icon: "material-symbols:shield-outline" },
  { key: "retention", icon: "material-symbols:database-outline" },
];

const organization = ref("");
const error = ref(false);
const { pending } = useLoad(async () => {
  await store.load();
  organization.value = store.organization;
});

const save = async () => {
  error.value = !organization.value.trim();
  if (error.value) return;
  const result = await store.save(organization.value);
  show(result.ok ? t("common.saved") : t(authErrorKey(result.code)));
};

definePageMeta({ layout: "staff", crumbs: ["nav.settings"], key: "settings" });

useSeoMeta({
  title: () => t("settings.title"),
  ogTitle: () => t("settings.title"),
  description: () => t("settings.subtitle"),
  ogDescription: () => t("settings.subtitle"),
});
</script>
