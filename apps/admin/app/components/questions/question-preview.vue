<template>
  <article class="space-y-3 text-sm">
    <p class="flex flex-wrap gap-x-2 text-xs font-semibold text-content-secondary">
      <span>{{ t(`questions.types.${question.type}`) }}</span>
      <span class="sm-num">· {{ t("questions.points", { n: question.points }) }}</span>
      <span>· <bdi>{{ question.skills.map((item) => skills.nameOf(item.skillId)).join(", ") }}</bdi></span>
    </p>
    <p class="whitespace-pre-wrap font-semibold text-content" dir="auto">{{ question.prompt }}</p>
    <pre v-if="question.code" class="overflow-x-auto rounded-lg bg-canvas p-3 text-xs" dir="ltr"><code>{{ question.code }}</code></pre>

    <ul v-if="question.options.length" class="space-y-1">
      <li v-for="option in question.options" :key="option.id" class="flex items-center gap-2">
        <input :type="question.type === 'multiple' ? 'checkbox' : 'radio'" disabled />
        <bdi>{{ option.text }}</bdi>
      </li>
    </ul>
    <template v-else-if="question.type === 'practical'">
      <div v-for="list in lists" :key="list.key">
        <p class="text-xs font-bold text-content">{{ t(`questions.form.${list.key}`) }}</p>
        <ul class="list-inside list-disc text-xs">
          <li v-for="(line, index) in list.lines" :key="index" dir="auto">{{ line }}</li>
        </ul>
      </div>
    </template>
    <textarea v-else class="sm-input w-full" rows="2" disabled :placeholder="t('questions.yourAnswer')" />
  </article>
</template>

<script lang="ts" setup>
import type { QuestionPreview } from "@skillmetry/core/types/authoring";

const { t } = useI18n();
const skills = useSkillStore();

// Takes the trainee-safe shape only, so an answer key cannot be shown here.
const props = defineProps<{ question: QuestionPreview }>();

const lists = computed(() => [
  { key: "requirements", lines: props.question.requirements },
  { key: "criteria", lines: props.question.criteria },
]);
</script>
