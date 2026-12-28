<template>
  <header class="mb-6 flex flex-wrap items-end justify-between gap-3">
    <div>
      <h1 class="text-2xl font-bold sm:text-3xl">{{ title }}</h1>
      <p v-if="lead" class="mt-1 max-w-2xl text-sm text-content-secondary">
        {{ lead }}
      </p>
    </div>
    <slot />
  </header>
</template>

<script lang="ts" setup>
defineProps<{ title: string; lead?: string }>();
</script>