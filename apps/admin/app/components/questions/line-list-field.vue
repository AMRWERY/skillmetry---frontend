<template>
  <label class="grid gap-1 text-xs font-semibold">
    {{ label }}
    <textarea :value="lines.join('\n')" rows="3" dir="auto" class="sm-input" @input="update" />
    <span class="font-normal text-content-muted">{{ t("common.onePerLine") }}</span>
  </label>
</template>

<script lang="ts" setup>
const { t } = useI18n();

defineProps<{ label: string }>();

const lines = defineModel<string[]>({ required: true });

// Blank lines are kept while typing; the rules ignore them.
const update = (event: Event) => {
  const { value } = event.target as HTMLTextAreaElement;
  lines.value = value ? value.split("\n") : [];
};
</script>
