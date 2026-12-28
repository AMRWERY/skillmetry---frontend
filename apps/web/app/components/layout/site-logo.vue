<template>
  <nuxt-link-locale to="/" class="flex items-center gap-2 font-bold">
    <img
      src="/svg/skillmetry-mark-animated.svg"
      alt=""
      class="size-8"
      width="32"
      height="32"
    />
    <span class="text-base">{{ t("app.name") }}</span>
  </nuxt-link-locale>
</template>

<script lang="ts" setup>
const { t } = useI18n();
</script>