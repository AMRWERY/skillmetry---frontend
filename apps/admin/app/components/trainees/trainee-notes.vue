<template>
  <div class="grid gap-5 lg:grid-cols-2">
    <section class="sm-card p-5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="flex items-center gap-2 text-sm font-bold">
          <Icon
            name="material-symbols:visibility-outline"
            class="size-5 text-info"
          />{{ t("profile.feedback.title") }}
        </h2>
        <VBadge tone="info">{{
          t("profile.feedback.shared", { name: firstName })
        }}</VBadge>
      </div>
      <VEmptyState v-if="!roadmap.feedback" icon="material-symbols:rate-review-outline" compact :message="t('profile.feedback.empty')" />
      <article v-else class="mt-3 rounded-xl border border-border bg-canvas p-3 text-xs">
        <p class="font-semibold" dir="auto">{{ roadmap.feedback.title }}</p>
        <p class="mt-1 whitespace-pre-wrap text-[13px] text-content-secondary" dir="auto">{{ roadmap.feedback.body }}</p>
      </article>
    </section>

    <section class="sm-card border-s-4 border-s-warning p-5">
      <h2 class="flex items-center gap-2 text-sm font-bold">
        <Icon
          name="material-symbols:lock-outline"
          class="size-5 text-warning"
        />{{ t("profile.note.title") }}
      </h2>
      <VBadge class="mt-2" tone="warning">{{
        t("profile.note.staffOnly")
      }}</VBadge>
      <VEmptyState v-if="!note" icon="material-symbols:sticky-note-2-outline" compact :message="t('profile.note.empty')" />
      <article v-else class="mt-3 rounded-xl border border-warning/40 bg-warning/5 p-3 text-xs">
        <div class="flex flex-wrap justify-between gap-2">
          <span class="font-semibold">{{ auth.user?.name }} · {{ t("profile.note.coaching") }}</span>
          <time class="text-content-secondary" :datetime="note.updatedAt">{{
            formatDate(note.updatedAt.slice(0, 10), locale)
          }}</time>
        </div>
        <p dir="auto" class="mt-1 whitespace-pre-wrap text-[13px] text-content-secondary">{{ note.body }}</p>
      </article>
    </section>
  </div>
</template>

<script lang="ts" setup>
import type { CandidateDetail } from "~/types/candidates/candidate";

const { t, locale } = useI18n();
const auth = useAuthStore();
const roadmap = useTraineeRoadmapStore();

const props = defineProps<{ name: string; note: CandidateDetail["note"] }>();

const firstName = computed(() => props.name.split(" ")[0]);
</script>
