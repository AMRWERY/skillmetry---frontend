<template>
  <fieldset class="sm-card p-5">
    <legend class="sr-only">{{ question.prompt }}</legend>
    <p class="text-xs font-bold text-primary uppercase" dir="ltr">
      {{ question.section }}
    </p>
    <p class="mt-2 text-base font-semibold" dir="auto">{{ question.prompt }}</p>
    <pre
      v-if="question.code"
      class="mt-3 overflow-x-auto rounded-lg border border-border bg-canvas p-3 font-mono text-xs"
      dir="ltr"
    ><code>{{ question.code }}</code></pre>

    <textarea
      v-if="question.kind === 'short'"
      class="sm-input mt-4"
      rows="6"
      maxlength="300"
      dir="auto"
      :aria-label="t('runner.yourAnswer')"
      :value="answer[0] ?? ''"
      @input="
        emit(
          'answer',
          ($event.target as HTMLTextAreaElement).value.trim()
            ? [($event.target as HTMLTextAreaElement).value]
            : [],
        )
      "
    />
    <div v-else class="mt-4 grid gap-2">
      <label
        v-for="option in question.options"
        :key="option"
        class="motion-color flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm"
        :class="
          answer.includes(option)
            ? 'border-primary bg-primary-soft text-on-primary-soft'
            : 'border-border hover:bg-surface-hover'
        "
      >
        <input
          :type="question.kind === 'multiple' ? 'checkbox' : 'radio'"
          :name="question.id"
          class="size-4 accent-primary"
          :checked="answer.includes(option)"
          @change="choose(option)"
        />
        <span dir="auto">{{ option }}</span>
      </label>
    </div>
  </fieldset>
</template>

<script lang="ts" setup>
import type { Question } from "~/types/assessments/assessment";

const { t } = useI18n();

const props = defineProps<{ question: Question; answer: string[] }>();

const emit = defineEmits<{ answer: [value: string[]] }>();

const choose = (option: string) => {
  if (props.question.kind !== "multiple") return emit("answer", [option]);
  const rest = props.answer.filter((item) => item !== option);
  emit(
    "answer",
    rest.length === props.answer.length ? [...rest, option] : rest,
  );
};
</script>