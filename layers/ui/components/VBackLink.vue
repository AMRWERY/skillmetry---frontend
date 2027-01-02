<template>
  <nuxt-link-locale
    to="/auth/sign-in"
    class="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-primary"
  >
    <Icon
      name="material-symbols:arrow-back"
      class="sm-arrow-back size-4 rtl:-scale-x-100"
    />
    {{ t("auth.back") }}
  </nuxt-link-locale>
</template>

<script lang="ts" setup>
const { t } = useI18n();
</script>