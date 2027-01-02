<template>
  <div class="flex items-center gap-2.5">
    <span
      class="grid size-8 shrink-0 place-items-center rounded-full bg-primary-soft text-[11px] font-bold text-on-primary-soft"
      aria-hidden="true"
    >
      {{ initials(name) }}
    </span>
    <span>
      <span class="block text-[13px] font-semibold">{{ name }}</span>
      <span
        class="block whitespace-nowrap font-mono text-[11px] font-normal text-content-secondary"
      >
        <bdi>{{ candidateCode(id) }}</bdi><template v-if="cohort"> · <bdi>{{ cohort }}</bdi></template>
      </span>
    </span>
  </div>
</template>

<script lang="ts" setup>
defineProps<{ name: string; id: string; cohort: string }>();
</script>