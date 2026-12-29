<template>
  <fieldset class="grid gap-2">
    <legend class="mb-1 text-xs font-semibold">{{ t("questions.form.options") }}</legend>
    <div v-for="(option, index) in options" :key="option.id" class="flex gap-2">
      <input
        v-model="option.text"
        class="sm-input min-w-0 flex-1"
        dir="auto"
        :readonly="fixed"
        :aria-label="t('questions.form.option', { n: index + 1 })"
      />
      <button
        v-if="!fixed"
        type="button"
        class="sm-btn sm-btn-secondary px-2"
        :aria-label="t('common.remove')"
        @click="options.splice(index, 1)"
      >
        <Icon name="material-symbols:close" class="size-4" />
      </button>
    </div>
    <button
      v-if="!fixed"
      type="button"
      class="sm-btn sm-btn-secondary justify-self-start"
      @click="options.push({ id: `o-${Date.now()}`, text: '' })"
    >
      {{ t("questions.form.addOption") }}
    </button>
  </fieldset>
</template>

<script lang="ts" setup>
import type { QuestionOption } from "@skillmetry/core/types/authoring";

const { t } = useI18n();

defineProps<{ fixed: boolean }>();

const options = defineModel<QuestionOption[]>({ required: true });
</script>
