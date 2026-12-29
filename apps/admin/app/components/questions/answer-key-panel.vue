<template>
  <section class="grid gap-3 rounded-xl border-2 border-dashed border-warning p-4">
    <p class="flex items-center gap-2 text-xs font-bold">
      <Icon name="material-symbols:lock-outline" class="size-4 text-warning" />
      {{ t("questions.privateKey") }}
    </p>
    <div v-if="question.options.length" class="grid gap-1">
      <label v-for="option in question.options" :key="option.id" class="flex items-center gap-2 text-xs">
        <input
          :type="question.type === 'multiple' ? 'checkbox' : 'radio'"
          name="answer-key"
          :checked="question.answer.includes(option.id)"
          @change="pick(option.id)"
        />
        <bdi>{{ option.text || "…" }}</bdi>
      </label>
    </div>
    <label v-else class="grid gap-1 text-xs font-semibold">
      {{ t("questions.form.expected") }}
      <textarea v-model="expected" rows="2" dir="auto" class="sm-input" />
    </label>
    <label class="grid gap-1 text-xs font-semibold">
      {{ t("questions.form.explanation") }}
      <textarea v-model="question.explanation" rows="2" dir="auto" class="sm-input" />
    </label>
  </section>
</template>

<script lang="ts" setup>
import type { BankQuestion } from "@skillmetry/core/types/authoring";

const { t } = useI18n();

const question = defineModel<BankQuestion>({ required: true });

const pick = (id: string) => {
  const { answer, type } = question.value;
  if (type !== "multiple") question.value.answer = [id];
  else
    question.value.answer = answer.includes(id) ? answer.filter((item) => item !== id) : [...answer, id];
};

const expected = computed({
  get: () => question.value.answer[0] ?? "",
  set: (value: string) => (question.value.answer = value ? [value] : []),
});
</script>
