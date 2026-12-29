<template>
  <div class="sm-card grid justify-items-center gap-3 p-10 text-center">
    <Icon name="material-symbols:search-off" class="size-8 text-content-secondary" />
    <p class="text-sm text-content-secondary">{{ message }}</p>
    <nuxt-link-locale :to="to" class="sm-btn sm-btn-secondary">{{
      linkLabel
    }}</nuxt-link-locale>
  </div>
</template>

<script lang="ts" setup>
defineProps<{ to: string; linkLabel: string; message: string }>();
</script>
