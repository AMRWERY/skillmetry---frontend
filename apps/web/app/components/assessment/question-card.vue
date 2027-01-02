<template>
  <fieldset class="sm-card p-5">
    <legend class="sr-only">{{ question.prompt }}</legend>
    <p class="text-xs font-bold text-primary uppercase" dir="auto">
      {{ question.section }}
    </p>
    <p class="mt-2 text-base font-semibold whitespace-pre-line" dir="auto">{{ question.prompt }}</p>
    <pre
      v-if="question.code"
      class="mt-3 overflow-x-auto rounded-lg border border-border bg-canvas p-3 font-mono text-xs"
      dir="ltr"
    ><code>{{ question.code }}</code></pre>

    <div v-if="question.type === 'practical'" class="mt-4 grid gap-4">
      <div v-if="question.requirements.length">
        <h3 class="text-xs font-semibold">{{ t("task.requirements") }}</h3>
        <ul class="mt-2 grid gap-2 text-sm">
          <li v-for="requirement in question.requirements" :key="requirement" class="flex items-start gap-2">
            <Icon name="material-symbols:check-circle-outline" class="mt-0.5 size-4 shrink-0 text-primary" />
            <span dir="auto">{{ requirement }}</span>
          </li>
        </ul>
      </div>
      <label v-for="(field, position) in links" :key="field" class="grid gap-1.5 text-xs font-semibold">
        {{ t(`task.${field}`) }}
        <input
          type="url"
          dir="ltr"
          class="sm-input"
          maxlength="500"
          placeholder="https://"
          :value="answer[position] ?? ''"
          :aria-invalid="isInvalid(position)"
          @input="work(position, $event)"
        />
        <span v-if="isInvalid(position)" class="text-danger" role="alert">{{ t("task.urlError") }}</span>
      </label>
      <label class="grid gap-1.5 text-xs font-semibold">
        {{ t("task.notes") }}
        <textarea rows="4" maxlength="500" dir="auto" class="sm-input" :value="answer[2] ?? ''" @input="work(2, $event)" />
      </label>
    </div>

    <textarea
      v-else-if="isWritten"
      class="sm-input mt-4"
      :class="question.type !== 'short' && 'font-mono'"
      rows="6"
      maxlength="5000"
      dir="auto"
      :aria-label="t('runner.yourAnswer')"
      :value="answer[0] ?? ''"
      @input="write"
    />

    <div v-else class="mt-4 grid gap-2">
      <label
        v-for="option in question.options"
        :key="option.id"
        class="motion-color flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm"
        :class="
          answer.includes(option.id)
            ? 'border-primary bg-primary-soft text-on-primary-soft'
            : 'border-border hover:bg-surface-hover'
        "
      >
        <input
          :type="question.type === 'multiple' ? 'checkbox' : 'radio'"
          :name="question.id"
          class="size-4 accent-primary"
          :checked="answer.includes(option.id)"
          @change="choose(option.id)"
        />
        <span dir="auto">{{ option.text }}</span>
      </label>
    </div>
  </fieldset>
</template>

<script lang="ts" setup>
import type { Question } from "~/types/assessments/assessment";

const { t } = useI18n();

const props = defineProps<{ question: Question; answer: string[] }>();

const emit = defineEmits<{ answer: [value: string[]] }>();

/** A practical task answers with the repository, the preview and the notes, in that order. */
const links = ["repository", "preview"] as const;

const isWritten = computed(() => ["short", "debugging", "codeOutput"].includes(props.question.type));

const typed = (event: Event) => (event.target as HTMLInputElement | HTMLTextAreaElement).value;

const write = (event: Event) => {
  const value = typed(event);
  emit("answer", value.trim() ? [value] : []);
};

const work = (position: number, event: Event) => {
  const next = [0, 1, 2].map((index) => props.answer[index] ?? "");
  next[position] = typed(event);
  emit("answer", next.some((part) => part.trim()) ? next : []);
};

const isInvalid = (position: number) => !!props.answer[position] && !isWebUrl(props.answer[position]!);

const choose = (option: string) => {
  if (props.question.type !== "multiple") return emit("answer", [option]);
  const rest = props.answer.filter((item) => item !== option);
  emit("answer", rest.length === props.answer.length ? [...rest, option] : rest);
};
</script>
