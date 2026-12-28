<template>
  <div
    class="h-2 overflow-hidden rounded-full bg-surface-hover"
    role="progressbar"
    :aria-label="label"
    :aria-valuenow="value"
    aria-valuemin="0"
    aria-valuemax="100"
  >
    <div
      class="motion-progress h-full rounded-full"
      :class="
        tone === 'warning'
          ? 'bg-warning'
          : 'bg-linear-to-r from-[#7667F7] to-[#42D6E8] rtl:bg-linear-to-l'
      "
      :style="{ width: `${value}%` }"
    />
  </div>
</template>

<script lang="ts" setup>
defineProps<{ value: number; label: string; tone?: "brand" | "warning" }>();
</script>