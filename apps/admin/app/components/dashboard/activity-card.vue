<template>
  <section class="sm-card p-5">
    <div class="flex items-center justify-between gap-2">
      <div>
        <h2 class="text-lg font-bold">{{ t("dashboard.activity.title") }}</h2>
        <p class="text-xs text-content-secondary">
          {{ t("dashboard.activity.subtitle") }}
        </p>
      </div>
    </div>

    <VEmptyState v-if="!items.length" icon="material-symbols:history" compact :message="t('dashboard.activity.empty')" />
    <ul v-else class="mt-2 divide-y divide-border">
      <li v-for="item in items" :key="item.id" class="flex gap-3 py-3">
        <span class="grid size-8 shrink-0 place-items-center rounded-full" :class="appearance[item.type].class">
          <Icon :name="`material-symbols:${appearance[item.type].icon}`" class="size-4" />
        </span>
        <div class="min-w-0 flex-1">
          <p class="text-[13px]">{{ t(`dashboard.activity.${item.type}`, { name: item.name, title: item.title }) }}</p>
          <p v-if="item.score !== undefined" class="text-xs text-content-secondary">{{ t("profile.submission.score", { score: item.score }) }}</p>
        </div>
        <time class="whitespace-nowrap font-mono text-xs text-content-secondary" :datetime="item.at">{{ formatAge(minutesSince(item.at), locale) }}</time>
      </li>
    </ul>
  </section>
</template>

<script lang="ts" setup>
import type { ActivityEvent } from "~/types/system/insights";

const { t, locale } = useI18n();

defineProps<{ items: ActivityEvent[] }>();

const minutesSince = (at: string) => Math.max(0, Math.round((Date.now() - Date.parse(at)) / 60_000));

const appearance: Record<ActivityEvent["type"], { icon: string; class: string }> = {
  published: { icon: "check-circle-outline", class: "bg-success/15 text-success" },
  submitted: { icon: "code", class: "bg-primary-soft text-on-primary-soft" },
  assigned: { icon: "assignment-add-outline", class: "bg-warning/18 text-warning" },
  course: { icon: "menu-book-outline", class: "bg-warning/18 text-warning" },
  enrolled: { icon: "person-add-outline", class: "bg-surface-hover text-content-secondary" },
};
</script>
