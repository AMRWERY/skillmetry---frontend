<template>
  <ol class="space-y-3">
    <li
      v-for="question in questions"
      :key="question.id"
      class="sm-card space-y-3 p-5"
      :class="missing.includes(question.id) && 'border-danger!'"
    >
      <div class="flex flex-wrap items-start justify-between gap-2">
        <p class="text-sm font-bold whitespace-pre-line" dir="auto">{{ question.prompt }}</p>
        <VBadge v-if="!isManual(question)" :tone="isCorrect(question) ? 'success' : 'danger'">{{
          isCorrect(question) ? t("reviews.correct") : t("reviews.incorrect")
        }}</VBadge>
      </div>
      <pre
        v-if="question.code"
        class="overflow-x-auto rounded-lg border border-border bg-canvas p-3 font-mono text-xs"
        dir="ltr"
      ><code>{{ question.code }}</code></pre>
      <p class="rounded-lg border border-border bg-canvas p-3 text-sm whitespace-pre-line" dir="auto">
        {{ texts(question, answers[question.id]) || t("reviews.noAnswer") }}
      </p>
      <p v-if="!isManual(question) && !isCorrect(question)" class="text-xs text-content-secondary">
        {{ t("reviews.expected") }} <bdi>{{ texts(question, question.answer) }}</bdi>
      </p>
      <div v-if="isManual(question)" class="space-y-2">
        <p class="text-xs font-semibold text-content-secondary">{{ t("reviews.mark") }}</p>
        <mark-picker v-model="marks[question.id]" :name="question.id" :label="t('reviews.mark')" :disabled="readonly" />
        <p v-if="missing.includes(question.id)" class="text-xs text-danger" role="alert">
          {{ t("reviews.needMark") }}
        </p>
      </div>
    </li>
  </ol>
</template>

<script lang="ts" setup>
import type { ReviewQuestion } from "~/types/assessments/review";

const { t } = useI18n();

const props = defineProps<{
  questions: ReviewQuestion[];
  answers: Record<string, string[]>;
  missing: string[];
  readonly: boolean;
}>();

const marks = defineModel<Record<string, number>>({ required: true });

const isManual = (question: ReviewQuestion) => question.type === "short" || question.type === "debugging";

/** Choices are stored as option ids. */
const texts = (question: ReviewQuestion, values: string[] = []) =>
  values.map((value) => question.options.find((option) => option.id === value)?.text ?? value).join(", ");

const isCorrect = (question: ReviewQuestion) => answerFraction(question, props.answers[question.id] ?? []) === 1;
</script>
