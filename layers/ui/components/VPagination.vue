<template>
  <!-- Only the first page exists until lists come from the API. -->
  <nav class="flex gap-2" :aria-label="t('common.pagination')">
    <button type="button" class="sm-btn sm-btn-secondary min-h-7" disabled>
      {{ t("common.prev") }}
    </button>
    <button
      type="button"
      class="sm-btn sm-btn-primary min-h-7"
      aria-current="page"
    >
      1
    </button>
    <button
      v-for="page in [2, 3]"
      :key="page"
      type="button"
      class="sm-btn sm-btn-secondary min-h-7"
      disabled
    >
      {{ page }}
    </button>
    <button type="button" class="sm-btn sm-btn-secondary min-h-7" disabled>
      {{ t("common.next") }}
    </button>
  </nav>
</template>

<script lang="ts" setup>
const { t } = useI18n();
</script>