<template>
  <section class="sm-card p-5">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <span class="grid size-8 place-items-center rounded-lg bg-primary-soft text-on-primary-soft">
          <Icon name="material-symbols:auto-awesome-outline" class="size-4" />
        </span>
        <div>
          <h2 class="text-lg font-bold">{{ t("profile.recommendation.title") }}</h2>
          <p class="text-xs text-content-secondary">{{ t("profile.recommendation.subtitle") }}</p>
        </div>
      </div>
      <VBadge v-if="recommendation" tone="warning">{{ t("profile.recommendation.pending") }}</VBadge>
    </div>

    <VEmptyState v-if="!recommendation" icon="material-symbols:auto-awesome-outline" compact :message="t('profile.recommendation.empty')" />
    <template v-else>
      <div class="mt-4 rounded-xl border border-border bg-canvas p-4">
        <h3 class="text-sm font-bold">
          {{ t("profile.recommendation.advance", { n: recommendation.stage }) }} —
          <bdi>{{ recommendation.moduleName }}</bdi>
        </h3>
        <p class="mt-1 font-mono text-xs text-primary">
          {{ t("profile.recommendation.signal", { score: recommendation.score }) }} ·
          {{ t(`profile.recommendation.confidence.${recommendation.confidence}`) }}
        </p>
        <p class="mt-3 text-[13px] text-content-secondary">
          {{ t("profile.recommendation.reason", { title: recommendation.title, score: recommendation.score }) }}
        </p>
      </div>
      <div class="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" class="sm-btn sm-btn-secondary" :disabled="!!busy" @click="run('hold', () => decide('hold'))">
          <VLoadingSpinner v-if="busy === 'hold'" />{{ busy === "hold" ? t("busy.saving") : t("profile.recommendation.hold") }}
        </button>
        <button type="button" class="sm-btn sm-btn-primary" :disabled="!!busy" @click="run('approve', () => decide('approve'))">
          <VLoadingSpinner v-if="busy === 'approve'" />
          <Icon v-else name="material-symbols:check" class="size-4" />
          {{ busy === "approve" ? t("busy.saving") : t("profile.recommendation.approve", { n: recommendation.stage }) }}
        </button>
        <nuxt-link-locale :to="`/staff/reviews/${recommendation.attemptId}`" class="ms-auto text-xs font-semibold text-primary">
          {{ t("cohort.recommendation.inspect") }}
        </nuxt-link-locale>
      </div>
    </template>
  </section>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const store = useTraineeRoadmapStore();
const insights = useInsightStore();
const { show } = useToastStore();
const { busy, run } = useBusy();

const recommendation = computed(() => store.view.recommendation);

const decide = async (decision: "approve" | "hold") => {
  const result = await store.decide(recommendation.value!.attemptId, decision);
  await insights.load();
  show(result.ok ? t(`profile.recommendation.${decision}Done`) : t(authErrorKey(result.code)));
};
</script>
