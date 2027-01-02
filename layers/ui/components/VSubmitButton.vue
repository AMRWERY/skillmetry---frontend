<template>
  <button
    type="submit"
    class="sm-btn min-h-12 w-full bg-linear-to-r from-[#5042CB] to-[#7667F7] text-sm text-white shadow-lg shadow-[#7667F7]/30 transition-[filter,box-shadow] hover:brightness-110"
    :disabled="loading"
  >
    <VLoadingSpinner v-if="loading" />
    <template v-if="loading && loadingLabel">{{ loadingLabel }}</template>
    <slot v-else />
    <Icon
      v-if="!loading"
      name="material-symbols:arrow-forward"
      class="sm-arrow size-4 rtl:-scale-x-100"
    />
  </button>
</template>

<script lang="ts" setup>
defineProps<{ loading?: boolean; loadingLabel?: string }>();
</script>