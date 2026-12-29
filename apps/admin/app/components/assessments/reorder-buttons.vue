<template>
  <span class="inline-flex gap-1">
    <button type="button" :class="button" :disabled="index === 0" :aria-label="t('common.moveUp')" @click="$emit('move', -1)">
      <Icon name="material-symbols:arrow-upward" class="size-4" />
    </button>
    <button type="button" :class="button" :disabled="index === count - 1" :aria-label="t('common.moveDown')" @click="$emit('move', 1)">
      <Icon name="material-symbols:arrow-downward" class="size-4" />
    </button>
    <button type="button" :class="button" :aria-label="t('common.remove')" @click="$emit('remove')">
      <Icon name="material-symbols:close" class="size-4" />
    </button>
  </span>
</template>

<script lang="ts" setup>
const { t } = useI18n();

defineProps<{ index: number; count: number }>();
defineEmits<{ move: [delta: -1 | 1]; remove: [] }>();

const button = "sm-btn sm-btn-secondary min-h-7 px-1.5";
</script>
