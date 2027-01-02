<template>
  <section class="sm-card p-5">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <span
          class="grid size-8 place-items-center rounded-lg bg-primary-soft text-on-primary-soft"
        >
          <Icon name="material-symbols:auto-awesome-outline" class="size-4" />
        </span>
        <div>
          <h2 class="text-lg font-bold">
            {{ t("profile.recommendation.title") }}
          </h2>
          <p class="text-xs text-content-secondary">
            {{ t("profile.recommendation.subtitle") }}
          </p>
        </div>
      </div>
      <Transition name="sm-swap" mode="out-in">
        <VBadge
          :key="String(approved)"
          :tone="approved ? 'success' : 'warning'"
        >
          {{
            approved
              ? t("status.approved")
              : t("profile.recommendation.pending")
          }}
        </VBadge>
      </Transition>
    </div>

    <div class="mt-4 rounded-xl border border-border bg-canvas p-4">
      <h3 class="text-sm font-bold">
        {{ t("profile.recommendation.advance", { n: recommendation.stage }) }} —
        <bdi>{{ recommendation.title }}</bdi>
      </h3>
      <p class="mt-1 font-mono text-xs text-primary">
        {{
          t("profile.recommendation.signal", { score: recommendation.signal })
        }}
        ·
        {{
          t(`profile.recommendation.confidence.${recommendation.confidence}`)
        }}
      </p>
      <p class="mt-3 text-[13px] text-content-secondary">
        {{ t("profile.recommendation.why") }}
        <bdi>{{ recommendation.reason }}</bdi>
      </p>
    </div>

    <p class="mt-4 text-xs text-content-secondary">
      {{
        t("profile.recommendation.generated", {
          date: formatDate(recommendation.generatedOn, locale),
          rubric: recommendation.rubric,
        })
      }}
    </p>
    <div class="mt-3 flex flex-wrap gap-2">
      <button type="button" class="sm-btn sm-btn-secondary" @click="notBuilt">
        {{ t("profile.recommendation.hold") }}
      </button>
      <button
        type="button"
        class="sm-btn sm-btn-primary"
        :disabled="approved"
        @click="$emit('approve')"
      >
        <Icon name="material-symbols:check" class="size-4" />
        {{ t("profile.recommendation.approve", { n: recommendation.stage }) }}
      </button>
    </div>
  </section>
</template>

<script lang="ts" setup>
import type { TraineeProfile } from "~/types/candidates/trainee";

const { t, locale } = useI18n();

const { notBuilt } = useToastStore();

defineProps<{
  recommendation: TraineeProfile["recommendation"];
  approved: boolean;
}>();

defineEmits<{ approve: [] }>();
</script>