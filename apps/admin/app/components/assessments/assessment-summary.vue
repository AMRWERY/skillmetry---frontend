<template>
  <section class="sm-card p-4">
    <h2 class="text-sm font-bold">{{ t("assessments.summary") }}</h2>
    <dl class="mt-3 grid grid-cols-3 gap-2 text-center">
      <div v-for="(value, key) in totals" :key="key">
        <dt class="text-[11px] text-content-secondary">{{ t(`assessments.totals.${key}`) }}</dt>
        <dd class="sm-num text-xl font-bold">{{ value }}</dd>
      </div>
    </dl>
    <h3 class="mt-4 text-xs font-bold">{{ t("assessments.distribution") }}</h3>
    <VEmptyState v-if="!distribution.length" icon="material-symbols:bar-chart" compact :message="t('assessments.noDistribution')" />
    <ul v-else class="mt-2 space-y-2">
      <li v-for="item in distribution" :key="item.skillId" class="text-xs">
        <p class="mb-1 flex justify-between gap-2">
          <bdi>{{ skills.nameOf(item.skillId) }}</bdi>
          <span class="sm-num">{{ t("questions.points", { n: item.points }) }}</span>
        </p>
        <VProgress :value="(item.points / totals.points) * 100" :label="skills.nameOf(item.skillId)" />
      </li>
    </ul>
  </section>
</template>

<script lang="ts" setup>
import type { AssessmentContent } from "@skillmetry/core/types/authoring";

const { t } = useI18n();
const questions = useQuestionStore();
const skills = useSkillStore();

const props = defineProps<{ content: AssessmentContent }>();

const totals = computed(() => assessmentTotals(props.content, questions.questions));
const distribution = computed(() => skillDistribution(props.content, questions.questions));
</script>
