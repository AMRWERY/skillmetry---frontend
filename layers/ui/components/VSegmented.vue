<template>
  <div
    class="inline-flex gap-1 rounded-xl border border-border bg-canvas p-1"
    role="group"
    :aria-label="label"
  >
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      class="sm-btn min-h-7 px-3"
      :class="
        model === option.value
          ? 'border-border bg-surface text-content'
          : 'text-content-secondary'
      "
      :aria-pressed="model === option.value"
      @click="model = option.value"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<script lang="ts" setup generic="T extends string">
defineProps<{ options: { value: T; label: string }[]; label: string }>();

const model = defineModel<T>({ required: true });
</script>