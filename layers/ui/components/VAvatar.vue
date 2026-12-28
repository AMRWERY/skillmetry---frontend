<template>
  <span
    class="grid shrink-0 place-items-center overflow-hidden bg-primary-soft font-bold text-on-primary-soft"
  >
    <img v-if="src" :src="src" alt="" class="size-full object-cover" />
    <template v-else>{{ initials(name) }}</template>
  </span>
</template>

<script lang="ts" setup>
defineProps<{ name: string; src?: string }>();
</script>
