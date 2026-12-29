<template>
  <label
    class="flex h-9 w-full items-center gap-2 rounded-lg border border-border bg-canvas px-3 sm:w-64"
  >
    <Icon name="material-symbols:search" class="size-4 text-content-secondary" />
    <span class="sr-only">{{ label }}</span>
    <input
      v-model="model"
      type="search"
      class="w-full bg-transparent text-xs"
      :placeholder="label"
    />
  </label>
</template>

<script lang="ts" setup>
defineProps<{ label: string }>();

const model = defineModel<string>({ required: true });
</script>
