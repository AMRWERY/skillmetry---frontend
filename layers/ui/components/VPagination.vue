<template>
  <!-- Without `pages`, only the first page exists until the list comes from the API. -->
  <nav class="flex flex-wrap gap-2" :aria-label="t('common.pagination')">
    <button
      type="button"
      class="sm-btn sm-btn-secondary min-h-7"
      :disabled="!pages || page <= 1"
      @click="page--"
    >
      {{ t("common.prev") }}
    </button>
    <button
      v-for="number in pages ?? 3"
      :key="number"
      type="button"
      class="sm-btn min-h-7"
      :class="number === page ? 'sm-btn-primary' : 'sm-btn-secondary'"
      :aria-current="number === page ? 'page' : undefined"
      :disabled="!pages && number !== 1"
      @click="page = number"
    >
      {{ number }}
    </button>
    <button
      type="button"
      class="sm-btn sm-btn-secondary min-h-7"
      :disabled="!pages || page >= pages"
      @click="page++"
    >
      {{ t("common.next") }}
    </button>
  </nav>
</template>

<script lang="ts" setup>
const { t } = useI18n();

defineProps<{ pages?: number }>();

const page = defineModel<number>("page", { default: 1 });
</script>
