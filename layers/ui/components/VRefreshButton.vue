<template>
  <button
    type="button"
    class="sm-btn sm-btn-secondary"
    :disabled="!!busy"
    @click="run('refresh', () => atLeast(Promise.resolve(refresh())))"
  >
    <VLoadingSpinner v-if="busy" />
    <Icon v-else name="material-symbols:refresh" class="size-4" />
  </button>
</template>

<script lang="ts" setup>
/** Fetches the screen's data again without bringing back its skeleton. */
defineProps<{ refresh: () => unknown }>();

const { busy, run } = useBusy();
</script>