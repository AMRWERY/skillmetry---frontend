<template>
  <section class="sm-card p-5">
    <div class="flex items-start justify-between gap-2">
      <div>
        <h2 class="text-base font-bold">
          {{ t("cohort.recommendation.title") }}
        </h2>
        <p class="text-xs text-content-secondary">
          {{ t("cohort.recommendation.for", { name: trainee.name }) }}
        </p>
      </div>
      <Transition name="sm-swap" mode="out-in">
        <VBadge
          :key="trainee.status"
          :tone="trainee.status === 'approved' ? 'success' : 'warning'"
          >{{ t(`status.${trainee.status}`) }}</VBadge
        >
      </Transition>
    </div>
    <div class="mt-4 rounded-xl border border-border bg-canvas p-3">
      <h3 class="text-xs font-bold">{{ t("cohort.recommendation.why") }}</h3>
      <p class="mt-1 text-xs text-content-secondary">
        {{ t("cohort.recommendation.reason") }}
      </p>
    </div>
    <div class="mt-4 flex justify-end gap-2 border-t border-border pt-3">
      <button type="button" class="sm-btn sm-btn-secondary" @click="notBuilt">
        {{ t("cohort.recommendation.inspect") }}
      </button>
      <button
        type="button"
        class="sm-btn sm-btn-primary"
        :disabled="trainee.status === 'approved'"
        @click="$emit('approve')"
      >
        {{ t("cohort.recommendation.approve") }}
      </button>
    </div>
  </section>
</template>

<script lang="ts" setup>
import type { CohortTrainee } from "~/types/candidates/cohort";

const { t } = useI18n();

const { notBuilt } = useToastStore();

defineProps<{ trainee: CohortTrainee }>();

defineEmits<{ approve: [] }>();
</script>