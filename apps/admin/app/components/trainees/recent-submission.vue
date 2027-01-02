<template>
  <section class="sm-card p-5">
    <div class="flex items-center justify-between gap-2">
      <h2 class="text-lg font-bold">{{ t("profile.submission.title") }}</h2>
      <VBadge v-if="submission" :tone="submission.score === null ? 'warning' : 'info'">
        {{ submission.score === null ? t("reviews.state.needsReview") : t("profile.submission.reviewed") }}
      </VBadge>
    </div>
    <VEmptyState v-if="!submission" icon="material-symbols:upload-file-outline" compact :message="t('profile.submission.empty')" />
    <template v-else>
      <bdi class="mt-3 block text-[13px] font-semibold">{{ submission.title }}</bdi>
      <p class="text-xs text-content-secondary">
        {{ t("profile.submission.meta", { date: formatDate(submission.submittedOn, locale), attempt: submission.attempt }) }}
      </p>
      <div class="mt-3 flex items-center justify-between gap-2 border-t border-border pt-3 text-xs">
        <span class="font-mono">{{ submission.score === null ? "—" : t("profile.submission.score", { score: submission.score }) }}</span>
        <nuxt-link-locale :to="`/staff/reviews/${submission.id}`" class="inline-flex items-center gap-1 font-semibold text-primary">
          {{ t("profile.submission.inspect") }}
          <Icon name="material-symbols:arrow-forward" class="sm-arrow size-4 rtl:-scale-x-100" />
        </nuxt-link-locale>
      </div>
    </template>
  </section>
</template>

<script lang="ts" setup>
import type { ReviewRow } from "~/types/assessments/review";

const { t, locale } = useI18n();

defineProps<{ submission?: ReviewRow }>();
</script>
