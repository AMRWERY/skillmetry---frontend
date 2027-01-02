<template>
  <!-- Icon only: the words are for screen readers and the tooltip. -->
  <button type="button" class="sm-btn sm-btn-secondary size-9 shrink-0 self-start p-0" :aria-label="label" :title="label" :aria-busy="!!busy" :disabled="!!busy" @click="reload">
    <VLoadingSpinner v-if="busy" />
    <Icon v-else name="material-symbols:refresh" class="size-5" />
  </button>
</template>

<script lang="ts" setup>
/** Pass the `reload` of useLoad: the screen shows its skeleton until the new data is in. */
const props = defineProps<{ refresh: () => unknown }>();

const { t } = useI18n();
const { busy, run } = useBusy();

const label = computed(() => (busy.value ? t("busy.refreshing") : t("common.refresh")));

const reload = () => run("refresh", async () => await props.refresh());
</script>
