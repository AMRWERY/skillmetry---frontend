<template>
  <nuxt-link-locale to="/" class="flex shrink-0 items-center gap-2 font-bold">
    <img
      src="/svg/skillmetry-mark-animated.svg"
      alt=""
      class="size-8"
      width="32"
      height="32"
    />
    <!-- The mark alone on the narrowest phones; the name stays readable to screen readers. -->
    <span class="sr-only text-base min-[400px]:not-sr-only">{{ t("app.name") }}</span>
  </nuxt-link-locale>
</template>

<script lang="ts" setup>
const { t } = useI18n();
</script>