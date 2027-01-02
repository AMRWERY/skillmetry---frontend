<template>
  <section>
    <VAuthHeading icon="material-symbols:key-outline" :title="t('auth.forgot.title')" :lead="t('auth.forgot.admin')" />
    <code class="mt-8 block rounded-xl border border-border bg-canvas p-4 text-sm" dir="ltr">npm run admin:password</code>
    <VBackLink />
  </section>
</template>

<script lang="ts" setup>
const { t } = useI18n();

definePageMeta({ layout: "auth" });

useSeoMeta({
  title: () => t("auth.forgot.title"),
  ogTitle: () => t("auth.forgot.title"),
  description: () => t("auth.forgot.admin"),
  ogDescription: () => t("auth.forgot.admin"),
});
</script>
