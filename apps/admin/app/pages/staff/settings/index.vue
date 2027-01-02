<template>
  <div class="sm-stagger space-y-5">
    <page-heading
      :title="t('settings.title')"
      :subtitle="t('settings.subtitle')"
    />

    <!-- Three equal cards: the grid stretches them to one height. -->
    <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      <form class="sm-card flex flex-col gap-4 p-5 md:col-span-2 xl:col-span-1" novalidate @submit.prevent="save">
        <header class="flex items-center gap-3">
          <span class="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-on-primary-soft" aria-hidden="true">
            <Icon name="material-symbols:apartment" class="size-5" />
          </span>
          <h2 class="text-sm font-bold">{{ t("settings.organization") }}</h2>
        </header>
        <label class="grid gap-1.5 text-xs font-semibold">
          {{ t("settings.organizationName") }}
          <input v-model="organization" class="sm-input" dir="auto" maxlength="80" />
          <span v-if="error" class="text-danger" role="alert">{{ t("settings.organizationError") }}</span>
        </label>
        <fieldset class="grid gap-1">
          <legend class="mb-1 text-xs font-bold">{{ t("settings.notifications") }}</legend>
          <label
            v-for="(_, key) in notifications"
            :key="key"
            class="motion-color flex min-h-9 cursor-pointer items-center gap-3 rounded-lg px-2 text-xs font-semibold hover:bg-surface-hover"
          >
            <input v-model="notifications[key]" type="checkbox" role="switch" class="size-4 accent-primary" />
            {{ t(`settings.notify.${key}`) }}
          </label>
        </fieldset>
        <button type="submit" class="sm-btn sm-btn-primary mt-auto self-end">{{ t("common.save") }}</button>
      </form>

      <section v-for="card in notices" :key="card.key" class="sm-card flex flex-col gap-4 p-5">
        <header class="flex items-center gap-3">
          <span class="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-on-primary-soft" aria-hidden="true">
            <Icon :name="card.icon" class="size-5" />
          </span>
          <h2 class="text-sm font-bold">{{ t(`settings.${card.key}.title`) }}</h2>
        </header>
        <p class="text-sm leading-relaxed text-content-secondary">{{ t(`settings.${card.key}.body`) }}</p>
      </section>
    </div>
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const store = useSettingsStore();
const { show } = useToastStore();

const notices = [
  { key: "security", icon: "material-symbols:shield-outline" },
  { key: "retention", icon: "material-symbols:database-outline" },
];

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
