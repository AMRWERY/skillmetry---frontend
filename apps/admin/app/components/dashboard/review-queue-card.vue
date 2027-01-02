<template>
  <section class="sm-card flex flex-col overflow-hidden">
    <div class="flex items-center justify-between gap-2 p-5">
      <div>
        <h2 class="text-lg font-bold">{{ t("dashboard.queue.title") }}</h2>
        <p class="text-xs text-content-secondary">
          {{ t("dashboard.queue.subtitle") }}
        </p>
      </div>
      <nuxt-link-locale
        to="/staff/reviews"
        class="whitespace-nowrap text-xs font-semibold text-primary"
      >
        {{ t("dashboard.queue.viewAll", { n: total }) }}
      </nuxt-link-locale>
    </div>

    <VEmptyState v-if="!reviews.length" icon="material-symbols:fact-check-outline" compact :message="t('dashboard.queue.empty')" />
    <ul v-else class="flex-1">
      <li
        v-for="review in reviews"
        :key="review.id"
        class="motion-color flex flex-wrap items-center justify-between gap-2 border-t border-border px-5 py-3 hover:bg-surface-hover"
      >
        <div>
          <p class="text-[13px] font-semibold">{{ review.candidate }}</p>
          <p class="text-xs text-content-secondary">
            {{ t(`dashboard.queue.kind.${review.kind}`) }} ·
            <bdi>{{ review.title }}</bdi> · {{ formatDate(review.submittedOn, locale) }}
          </p>
        </div>
        <div class="flex items-center gap-2">
          <VBadge v-if="review.attempt > 1" tone="info">{{ t("reviews.attempt", { n: review.attempt }) }}</VBadge>
          <nuxt-link-locale :to="`/staff/reviews/${review.id}`" class="sm-btn sm-btn-secondary min-h-7">{{ t("reviews.review") }}</nuxt-link-locale>
        </div>
      </li>
    </ul>

    <div
      class="flex items-center justify-between gap-2 border-t border-border bg-canvas px-5 py-3"
    >
      <p class="text-xs text-content-secondary">
        {{ t("dashboard.queue.showing", { n: reviews.length, total }) }}
      </p>
      <nuxt-link-locale to="/staff/reviews" class="sm-btn sm-btn-primary">
        {{ t("dashboard.queue.open") }}
      </nuxt-link-locale>
    </div>
  </section>
</template>

<script lang="ts" setup>
import type { ReviewRow } from "~/types/assessments/review";

const { t, locale } = useI18n();

defineProps<{ reviews: ReviewRow[]; total: number }>();
</script>