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
      <article
        class="mt-3 rounded-xl border border-border bg-canvas p-3 text-xs"
      >
        <div class="flex flex-wrap justify-between gap-2">
          <bdi class="font-semibold">{{ feedback.title }}</bdi>
          <time class="text-content-secondary" :datetime="feedback.date">{{
            formatDate(feedback.date, locale)
          }}</time>
        </div>
        <p dir="auto" class="mt-1 text-[13px] text-content-secondary">
          {{ feedback.body }}
        </p>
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
      <article
        class="mt-3 rounded-xl border border-warning/40 bg-warning/5 p-3 text-xs"
      >
        <div class="flex flex-wrap justify-between gap-2">
          <span class="font-semibold"
            >{{ note.author }} · {{ t("profile.note.coaching") }}</span
          >
          <time class="text-content-secondary" :datetime="note.date">{{
            formatDate(note.date, locale)
          }}</time>
        </div>
        <p dir="auto" class="mt-1 text-[13px] text-content-secondary">
          {{ note.body }}
        </p>
      </article>
    </section>
  </div>
</template>

<script lang="ts" setup>
import type { TraineeProfile } from "~/types/trainee";

const { t, locale } = useI18n();

const props = defineProps<{
  name: string;
  feedback: TraineeProfile["feedback"];
  note: TraineeProfile["privateNote"];
}>();

const firstName = computed(() => props.name.split(" ")[0]);
</script>