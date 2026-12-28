<template>
  <fieldset class="flex flex-wrap items-center gap-2">
    <legend class="sr-only">{{ label }}</legend>
    <label
      v-for="mark in [0, 1, 2, 3, 4]"
      :key="mark"
      class="sm-num motion-color grid size-9 cursor-pointer place-items-center rounded-lg border text-xs font-bold has-focus-visible:outline-2 has-focus-visible:outline-primary"
      :class="[
        model === mark
          ? 'border-primary bg-primary-soft text-on-primary-soft'
          : 'border-border text-content-secondary hover:bg-surface-hover',
        disabled && 'cursor-default',
      ]"
    >
      <input
        v-model="model"
        type="radio"
        class="sr-only"
        :name="name"
        :value="mark"
        :disabled="disabled"
      />
      {{ mark }}
    </label>
  </fieldset>
</template>

<script lang="ts" setup>
defineProps<{ name: string; label: string; disabled?: boolean }>();

const model = defineModel<number | undefined>({ required: true });
</script>
