<template>
  <dialog
    ref="dialog"
    class="sm-card motion-slide-up m-auto w-[min(92vw,26rem)] bg-surface-elevated p-5 text-content backdrop:bg-black/60"
    :aria-label="title"
    @close="open = false"
  >
    <h2 class="text-lg font-bold">{{ title }}</h2>
    <div class="mt-2 text-sm text-content-secondary"><slot /></div>
    <div class="mt-5 flex flex-wrap justify-end gap-2">
      <slot name="actions" />
    </div>
  </dialog>
</template>

<script lang="ts" setup>
defineProps<{ title: string }>();

const open = defineModel<boolean>({ required: true });

const dialog = useTemplateRef("dialog");

watch(open, (value) =>
  value ? dialog.value?.showModal() : dialog.value?.close(),
);
</script>