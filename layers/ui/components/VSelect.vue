<template>
  <label class="relative inline-flex">
    <span class="sr-only">{{ label }}</span>
    <select
      v-model="model"
      class="sm-btn sm-btn-secondary w-full appearance-none justify-start pe-9 text-start"
    >
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
      >
        {{ label }}: {{ option.label }}
      </option>
    </select>
    <Icon
      name="material-symbols:keyboard-arrow-down"
      class="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-content-secondary"
    />
  </label>
</template>

<script lang="ts" setup>
import type { SelectOption } from "../types/select";

defineProps<{ label: string; options: SelectOption[] }>();

const model = defineModel<string>({ required: true });
</script>