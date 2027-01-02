<template>
  <div class="sm-stagger space-y-5">
    <page-heading
      :title="t('settings.title')"
      :subtitle="t('settings.subtitle')"
    />

    <div class="grid items-start gap-5 lg:grid-cols-2">
      <section class="sm-card grid gap-3 p-4">
        <h2 class="text-sm font-bold">{{ t("settings.appearance") }}</h2>
        <VSegmented v-model="themeChoice" :label="t('settings.appearance')" :options="themeOptions" class="justify-self-start" />
        <h2 class="mt-2 text-sm font-bold">{{ t("settings.language") }}</h2>
        <VSegmented v-model="language" :label="t('settings.language')" :options="languageOptions" class="justify-self-start" />
      </section>

      <form class="sm-card grid gap-3 p-4" novalidate @submit.prevent="save">
        <h2 class="text-sm font-bold">{{ t("settings.organization") }}</h2>
        <label class="grid gap-1 text-xs font-semibold">
          {{ t("settings.organizationName") }}
          <input v-model="organization" class="sm-input" dir="auto" maxlength="80" />
          <span v-if="error" class="text-danger" role="alert">{{ t("settings.organizationError") }}</span>
        </label>
        <h2 class="mt-2 text-sm font-bold">{{ t("settings.notifications") }}</h2>
        <label v-for="(_, key) in notifications" :key="key" class="flex items-center gap-2 text-xs font-semibold">
          <input v-model="notifications[key]" type="checkbox" role="switch" />
          {{ t(`settings.notify.${key}`) }}
        </label>
        <button type="submit" class="sm-btn sm-btn-primary justify-self-end">{{ t("common.save") }}</button>
      </form>

      <section
        v-for="key in ['security', 'retention']"
        :key="key"
        class="sm-card p-4"
      >
        <h2 class="text-sm font-bold">{{ t(`settings.${key}.title`) }}</h2>
        <p class="mt-1 text-xs text-content-secondary">
          {{ t(`settings.${key}.body`) }}
        </p>
      </section>
    </div>
  </div>
</template>

<script lang="ts" setup>
const { t, locale, setLocale } = useI18n();
const ui = useUiStore();
const store = useSettingsStore();
const { show } = useToastStore();

const themeOptions = computed(() =>
  (["dark", "light"] as const).map((value) => ({
    value,
    label: t(`settings.theme.${value}`),
  })),
);
const themeChoice = computed({
  get: () => ui.theme,
  set: (value) => {
    if (value !== ui.theme) ui.toggleTheme();
  },
});

// Language names are written in their own language.
const languageOptions = [
  { value: "en" as const, label: "English" },
  { value: "ar" as const, label: "العربية" },
];
const language = computed({
  get: () => locale.value as "en" | "ar",
  set: (value) => void setLocale(value),
});

const organization = ref(store.organization);
const notifications = ref({ ...store.notifications });
const error = ref(false);

const save = () => {
  error.value = !store.save({ organization: organization.value, notifications: notifications.value });
  if (!error.value) show(t("common.saved"));
};

definePageMeta({ layout: "staff", crumbs: ["nav.settings"], key: "settings" });

useSeoMeta({
  title: () => t("settings.title"),
  ogTitle: () => t("settings.title"),
  description: () => t("settings.subtitle"),
  ogDescription: () => t("settings.subtitle"),
});
</script>
