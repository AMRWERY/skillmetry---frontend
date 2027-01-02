<template>
  <section class="sm-card p-5">
    <h2 class="text-lg font-bold">{{ t("profile.timeline") }}</h2>
    <VEmptyState v-if="!events.length" icon="material-symbols:history" compact :message="t('dashboard.activity.empty')" />
    <ol v-else class="mt-4">
      <li
        v-for="event in events"
        :key="event.id"
        class="relative border-s-2 border-border pb-4 ps-4 last:border-transparent last:pb-0"
      >
        <span
          class="absolute -start-[5px] top-1 size-2 rounded-full"
          :class="dotClass[event.tone]"
          aria-hidden="true"
        />
        <bdi class="block text-xs font-semibold">{{ event.title }}</bdi>
        <p class="text-xs text-content-secondary">
          <time :datetime="event.date">{{
            formatDate(event.date, locale)
          }}</time>
          <template v-if="event.detail">· <bdi>{{ event.detail }}</bdi></template>
        </p>
      </li>
    </ol>
  </section>
</template>

<script lang="ts" setup>
import type { TimelineEvent } from "~/types/candidates/trainee";

const { t, locale } = useI18n();

defineProps<{ events: TimelineEvent[] }>();

const dotClass: Record<TimelineEvent["tone"], string> = {
  primary: "bg-primary",
  success: "bg-success",
  neutral: "bg-content-muted",
};
</script>