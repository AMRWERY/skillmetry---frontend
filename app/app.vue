<template>
  <NuxtLoadingIndicator color="linear-gradient(90deg, #7667F7, #42D6E8)" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script lang="ts" setup>
const { t, locale, localeProperties } = useI18n();
const { theme } = storeToRefs(useUiStore());

// Defaults for every page; each page adds its own title and description.
useSeoMeta({
  description: () => t("app.description"),
  ogDescription: () => t("app.description"),
  ogSiteName: "Skillmetry",
  ogType: "website",
  ogLocale: () => localeProperties.value.language?.replace("-", "_"),
  twitterCard: "summary",
  // Internal tool holding trainee records: keep it out of search engines.
  robots: "noindex, nofollow",
});

useHead({
  titleTemplate: (title) => (title && title !== "Skillmetry" ? `${title} · Skillmetry` : "Skillmetry"),
  htmlAttrs: {
    lang: () => locale.value,
    dir: () => localeProperties.value.dir ?? "ltr",
    "data-theme": () => theme.value,
  },
});
</script>