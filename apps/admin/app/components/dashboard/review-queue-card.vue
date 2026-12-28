<template>
  <section class="sm-card flex flex-col overflow-hidden">
    <div class="flex items-center justify-between gap-2 p-5">
      <div>
        <h2 class="text-lg font-bold">{{ t("dashboard.queue.title") }}</h2>
        <p class="text-xs text-content-secondary">
          {{ t("dashboard.queue.subtitle") }}
        </p>
      </div>
      <button
        type="button"
        class="cursor-pointer whitespace-nowrap text-xs font-semibold text-primary"
        @click="notBuilt"
      >
        {{ t("dashboard.queue.viewAll", { n: total }) }}
      </button>
    </div>

    <p
      v-if="!reviews.length"
      class="border-t border-border p-5 text-sm text-content-secondary"
    >
      {{ t("dashboard.queue.empty") }}
    </p>
    <ul v-else class="flex-1">
      <li
        v-for="review in reviews"
        :key="review.id"
        class="motion-color flex flex-wrap items-center justify-between gap-2 border-t border-border px-5 py-3 hover:bg-surface-hover"
      >
        <div>
          <p class="text-[13px] font-semibold">{{ review.trainee }}</p>
          <p class="text-xs text-content-secondary">
            {{ t(`dashboard.queue.kind.${review.kind}`) }} ·
            <bdi>{{ review.task }}</bdi>
          </p>
        </div>
        <div class="flex gap-2">
          <VBadge :tone="review.priority === 'high' ? 'danger' : 'neutral'">{{
            t(`status.priority.${review.priority}`)
          }}</VBadge>
          <VBadge
            :tone="review.status === 'calibration' ? 'info' : 'warning'"
            >{{ t(`status.${review.status}`) }}</VBadge
          >
        </div>
      </li>
    </ul>

    <div
      class="flex items-center justify-between gap-2 border-t border-border bg-canvas px-5 py-3"
    >
      <p class="text-xs text-content-secondary">
        {{ t("dashboard.queue.showing", { n: reviews.length, total }) }}
      </p>
      <button type="button" class="sm-btn sm-btn-primary" @click="notBuilt">
        {{ t("dashboard.queue.open") }}
      </button>
    </div>
  </section>
</template>

<script lang="ts" setup>
import type { PendingReview } from "~/types/dashboard";

const { t } = useI18n();

const { notBuilt } = useToastStore();

defineProps<{ reviews: PendingReview[]; total: number }>();
</script>