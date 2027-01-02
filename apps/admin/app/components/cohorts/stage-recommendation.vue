<template>
  <section class="sm-card p-5">
    <h2 class="text-base font-bold">{{ t("cohort.recommendation.title") }}</h2>
    <VEmptyState v-if="!trainee?.recommendation" icon="material-symbols:auto-awesome-outline" compact :message="t('cohort.recommendation.empty')" />
    <template v-else>
      <p class="text-xs text-content-secondary">{{ t("cohort.recommendation.for", { name: trainee.name }) }}</p>
      <div class="mt-4 rounded-xl border border-border bg-canvas p-3">
        <h3 class="text-xs font-bold">
          {{ t("profile.recommendation.advance", { n: trainee.recommendation.stage }) }} ·
          <bdi>{{ trainee.recommendation.moduleName }}</bdi>
        </h3>
        <p class="mt-1 text-xs text-content-secondary">
          {{ t("profile.recommendation.reason", { title: trainee.recommendation.title, score: trainee.recommendation.score }) }}
        </p>
      </div>
      <div class="mt-4 flex flex-wrap justify-end gap-2 border-t border-border pt-3">
        <nuxt-link-locale :to="`/staff/reviews/${trainee.recommendation.attemptId}`" class="sm-btn sm-btn-secondary">
          {{ t("cohort.recommendation.inspect") }}
        </nuxt-link-locale>
        <button type="button" class="sm-btn sm-btn-secondary" :disabled="!!busy" @click="run('hold', () => emit('decide', 'hold'))">
          {{ t("profile.recommendation.hold") }}
        </button>
        <button type="button" class="sm-btn sm-btn-primary" :disabled="!!busy" @click="run('approve', () => emit('decide', 'approve'))">
          <VLoadingSpinner v-if="busy === 'approve'" />
          {{ busy === "approve" ? t("busy.saving") : t("cohort.recommendation.approve") }}
        </button>
      </div>
    </template>
  </section>
</template>

<script lang="ts" setup>
import type { TraineeInsight } from "~/types/system/insights";

const { t } = useI18n();
const { busy, run } = useBusy();

defineProps<{ trainee: TraineeInsight | null }>();

const emit = defineEmits<{ decide: [decision: "approve" | "hold"] }>();
</script>
