<template>
  <section class="sm-card p-5">
    <div class="flex items-center justify-between gap-2">
      <h2 class="text-lg font-bold">{{ t("profile.submission.title") }}</h2>
      <VBadge tone="info">{{ t("profile.submission.reviewed") }}</VBadge>
    </div>
    <bdi class="mt-3 block text-[13px] font-semibold">{{
      submission.title
    }}</bdi>
    <p class="text-xs text-content-secondary">
      {{
        t("profile.submission.meta", {
          date: formatDate(submission.submittedOn, locale),
          passed: submission.passed,
          total: submission.total,
        })
      }}
    </p>
    <div
      class="mt-3 flex items-center justify-between gap-2 border-t border-border pt-3 text-xs"
    >
      <span class="font-mono">{{
        t("profile.submission.score", { score: submission.score })
      }}</span>
      <button
        type="button"
        class="inline-flex cursor-pointer items-center gap-1 font-semibold text-primary"
        @click="notBuilt"
      >
        {{ t("profile.submission.inspect") }}
        <Icon
          name="material-symbols:arrow-forward"
          class="sm-arrow size-4 rtl:-scale-x-100"
        />
      </button>
    </div>
  </section>
</template>

<script lang="ts" setup>
import type { TraineeProfile } from "~/types/candidates/trainee";

const { t, locale } = useI18n();

const { notBuilt } = useToastStore();

defineProps<{ submission: TraineeProfile["submission"] }>();
</script>