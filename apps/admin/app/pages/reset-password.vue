<template>
  <section>
    <AuthHeading
      icon="material-symbols:lock-reset"
      :title="t('auth.reset.title')"
      :lead="t('auth.reset.lead')"
    />

    <p v-if="done" class="mt-8 rounded-xl bg-success/15 p-4 text-sm" role="status">
      {{ t("auth.reset.done") }}
    </p>
    <NewPasswordForm
      v-else
      class="mt-8"
      :submit-label="t('auth.reset.submit')"
      @done="done = true"
    />

    <BackLink />
  </section>
</template>

<script lang="ts" setup>
const { t } = useI18n();

const done = ref(false);

definePageMeta({ layout: "auth" });

useSeoMeta({
  title: () => t("auth.reset.title"),
  ogTitle: () => t("auth.reset.title"),
  description: () => t("auth.reset.lead"),
  ogDescription: () => t("auth.reset.lead"),
});
</script>
