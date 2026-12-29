<template>
  <div class="flex flex-wrap items-start justify-between gap-4">
    <div class="max-w-2xl">
      <h1 class="text-3xl font-bold">{{ title }}</h1>
      <p class="mt-1 text-[13px] text-content-secondary">{{ subtitle }}</p>
    </div>
    <div class="flex flex-wrap gap-2"><slot /></div>
  </div>
</template>

<script lang="ts" setup>
defineProps<{ title: string; subtitle: string }>();
</script>
