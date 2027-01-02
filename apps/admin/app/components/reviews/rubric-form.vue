<template>
  <div class="space-y-3">
    <section class="sm-card space-y-2 p-5 text-sm">
      <h2 class="text-sm font-bold">{{ t("reviews.work") }}</h2>
      <p v-for="link in links" :key="link.label" class="break-all">
        <span class="text-xs text-content-secondary">{{ link.label }}</span>
        <a
          v-if="isWebUrl(link.url)"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="block font-semibold text-primary"
          dir="ltr"
          >{{ link.url }}</a
        >
        <span v-else class="block" dir="ltr">{{ link.url }}</span>
      </p>
      <p v-if="work.notes" class="whitespace-pre-line" dir="auto">
        {{ work.notes }}
      </p>
    </section>

    <section
      v-for="criterion in criteria"
      :key="criterion"
      class="sm-card space-y-3 p-5"
      :class="missing.includes(criterion) && 'border-danger!'"
    >
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm font-bold">
          {{ t(`reviews.criteria.${criterion}`) }}
          <span class="sm-num text-xs font-semibold text-content-muted"
            >{{ rubricWeights[criterion] }}%</span
          >
        </h3>
        <mark-picker
          v-model="rubric[criterion]"
          :name="`${name}-${criterion}`"
          :label="t(`reviews.criteria.${criterion}`)"
          :disabled="readonly"
        />
      </div>
      <input
        v-model="comments[criterion]"
        class="sm-input w-full"
        maxlength="300"
        dir="auto"
        :readonly="readonly"
        :placeholder="t('reviews.comment')"
        :aria-label="`${t('reviews.comment')} — ${t(`reviews.criteria.${criterion}`)}`"
      />
      <p
        v-if="missing.includes(criterion)"
        class="text-xs text-danger"
        role="alert"
      >
        {{ t("reviews.needComment") }}
      </p>
    </section>
  </div>
</template>

<script lang="ts" setup>
import type { RubricCriterion } from "@skillmetry/core/types/learning";
import type { TaskWork } from "~/types/assessments/review";

const { t } = useI18n();

const props = defineProps<{
  /** Keeps the radio groups of two tasks apart. */
  name: string;
  work: TaskWork;
  missing: string[];
  readonly: boolean;
}>();

const rubric = defineModel<Partial<Record<RubricCriterion, number>>>("rubric", {
  required: true,
});
const comments = defineModel<Partial<Record<RubricCriterion, string>>>(
  "comments",
  { required: true },
);

const criteria = Object.keys(rubricWeights) as RubricCriterion[];

const links = computed(() =>
  [
    { label: t("reviews.repository"), url: props.work.repositoryUrl },
    { label: t("reviews.previewUrl"), url: props.work.previewUrl },
  ].filter((link) => link.url),
);
</script>
