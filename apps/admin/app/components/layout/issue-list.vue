<template>
  <ul
    v-if="messages.length"
    class="list-inside list-disc rounded-lg bg-danger/15 p-3 text-xs"
    role="alert"
  >
    <li v-for="message in messages" :key="message">{{ message }}</li>
  </ul>
</template>

<script lang="ts" setup>
defineProps<{ messages: string[] }>();
</script>
