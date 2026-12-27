<template>
  <span
    class="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold text-content"
    :class="toneClass[tone]"
  >
    <span
      class="size-1.5 rounded-full bg-current"
      :class="toneTextClass[tone]"
      aria-hidden="true"
    />
    <slot />
  </span>
</template>

<script lang="ts" setup>
import type { Tone } from "../types/proficiency";

defineProps<{ tone: Tone }>();

const toneClass: Record<Tone, string> = {
  success: "bg-success/15",
  warning: "bg-warning/18",
  danger: "bg-danger/15",
  info: "bg-info/15",
  neutral: "bg-surface-hover",
};
</script>