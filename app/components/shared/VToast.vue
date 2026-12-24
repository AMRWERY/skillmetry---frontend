<template>
  <div
    class="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
    role="status"
  >
    <p
      v-if="message"
      class="motion-slide-up sm-card bg-surface-elevated px-4 py-2.5 text-sm font-medium shadow-lg"
    >
      {{ message }}
    </p>
  </div>
</template>

<script lang="ts" setup>
const { message } = storeToRefs(useToastStore());
</script>