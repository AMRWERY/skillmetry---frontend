<template>
  <div class="text-center">
    <h1 class="mt-4 text-3xl font-bold">{{ title }}</h1>
    <p class="mt-2 text-sm text-content-secondary">{{ lead }}</p>
  </div>
</template>

<script lang="ts" setup>
defineProps<{ icon: string; title: string; lead: string }>();
</script>
