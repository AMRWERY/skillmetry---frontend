<template>
  <article class="sm-card motion-interactive p-4 hover:border-border-strong">
    <div class="flex items-center justify-between gap-2">
      <h2 class="text-xs font-semibold text-content-secondary">{{ label }}</h2>
      <Icon
        :name="icon"
        class="size-5"
        :class="
          tone === 'neutral' ? 'text-content-secondary' : toneTextClass[tone]
        "
      />
    </div>
    <p class="mt-2 flex flex-wrap items-baseline justify-between gap-x-3">
      <span class="sm-num text-2xl font-bold">{{ value }}</span>
      <span class="text-xs font-semibold" :class="toneTextClass[tone]">{{
        note
      }}</span>
    </p>
    <p class="mt-2 text-xs text-content-secondary">{{ description }}</p>
  </article>
</template>

<script lang="ts" setup>
import type { Tone } from "../types/proficiency";

defineProps<{
  label: string;
  value: string;
  note: string;
  description: string;
  icon: string;
  tone: Tone;
}>();
</script>