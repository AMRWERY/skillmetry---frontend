<template>
  <ol class="space-y-3">
    <li
      v-for="(question, index) in questions"
      :key="question.id"
      class="sm-card space-y-3 p-5"
      :class="missing.includes(question.id) && 'border-danger!'"
    >
      <div class="flex flex-wrap items-start justify-between gap-2">
        <p class="text-sm font-bold" dir="auto">
          <span class="sm-num text-content-muted">{{ index + 1 }}.</span>
          {{ question.prompt }}
        </p>
        <VBadge
          v-if="question.kind !== 'short'"
          :tone="isCorrect(question) ? 'success' : 'danger'"
          >{{
            isCorrect(question) ? t("reviews.correct") : t("reviews.incorrect")
          }}</VBadge
        >
      </div>
      <p
        class="rounded-lg border border-border bg-canvas p-3 text-sm whitespace-pre-line"
        dir="auto"
      >
        {{ answers[question.id]?.join(", ") || t("reviews.noAnswer") }}
      </p>
      <p
        v-if="question.kind !== 'short' && !isCorrect(question)"
        class="text-xs text-content-secondary"
      >
        {{ t("reviews.expected") }} <bdi>{{ question.correct?.join(", ") }}</bdi>
      </p>
      <div v-if="question.kind === 'short'" class="space-y-2">
        <p class="text-xs font-semibold text-content-secondary">
          {{ t("reviews.mark") }}
        </p>
        <mark-picker
          v-model="marks[question.id]"
          :name="question.id"
          :label="t('reviews.mark')"
          :disabled="readonly"
        />
        <p
          v-if="missing.includes(question.id)"
          class="text-xs text-danger"
          role="alert"
        >
          {{ t("reviews.needMark") }}
        </p>
      </div>
    </li>
  </ol>
</template>

<script lang="ts" setup>
import type { StaffQuestion } from "~/types/assessments/review";

const { t } = useI18n();

const props = defineProps<{
  questions: StaffQuestion[];
  answers: Record<string, string[]>;
  missing: string[];
  readonly: boolean;
}>();

const marks = defineModel<Record<string, number>>({ required: true });

const isCorrect = (question: StaffQuestion) =>
  choiceFraction(question.correct ?? [], props.answers[question.id] ?? []) === 1;
</script>
