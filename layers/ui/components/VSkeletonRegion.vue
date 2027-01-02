<template>
  <!-- Wraps a skeleton so it is announced once. -->
  <div aria-busy="true">
    <span class="sr-only" role="status">{{ t("common.loading") }}</span>
    <slot />
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();
</script>
