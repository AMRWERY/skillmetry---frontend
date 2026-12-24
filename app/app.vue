<script lang="ts" setup>
const { locale, localeProperties } = useI18n();
const { theme } = storeToRefs(useUiStore());

useHead({
  htmlAttrs: {
    lang: () => locale.value,
    dir: () => localeProperties.value.dir ?? "ltr",
    "data-theme": () => theme.value,
  },
});
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
