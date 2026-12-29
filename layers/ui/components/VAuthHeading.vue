<template>
  <div>
    <span class="grid size-12 place-items-center rounded-2xl bg-primary-soft text-on-primary-soft">
      <Icon :name="icon" class="size-6" />
    </span>
    <h1 class="mt-4 text-3xl font-bold">{{ title }}</h1>
    <p class="mt-2 text-sm text-content-secondary">{{ lead }}</p>
  </div>
</template>

<script lang="ts" setup>
defineProps<{ icon: string; title: string; lead: string }>();
</script>
