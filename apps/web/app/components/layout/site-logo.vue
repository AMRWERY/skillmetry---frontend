<template>
  <NuxtLinkLocale to="/" class="flex items-center gap-2 font-bold">
    <img src="/svg/skillmetry-mark-animated.svg" alt="" class="size-8" width="32" height="32" />
    <span class="text-base">{{ t("app.name") }}</span>
  </NuxtLinkLocale>
</template>

<script lang="ts" setup>
const { t } = useI18n();
</script>
