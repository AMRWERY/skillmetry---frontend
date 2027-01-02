<template>
  <section class="sm-card overflow-hidden">
    <p
      v-if="!rows.length"
      class="px-4 py-12 text-center text-sm text-content-secondary"
    >
      {{ t("reviews.empty") }}
    </p>
    <TransitionGroup v-else tag="ul" name="sm-list" class="divide-y divide-border">
      <li
        v-for="row in rows"
        :key="row.id"
        class="motion-color flex flex-wrap items-center gap-x-4 gap-y-2 p-4 hover:bg-surface-hover"
      >
        <span
          class="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-on-primary-soft"
          aria-hidden="true"
        >
          <Icon
            :name="
              row.kind === 'task'
                ? 'material-symbols:terminal'
                : 'material-symbols:quiz-outline'
            "
            class="size-5"
          />
        </span>
        <div class="min-w-0 flex-1 basis-56">
          <p class="text-sm font-bold" dir="auto">{{ row.title }}</p>
          <p class="text-xs text-content-secondary">
            <bdi>{{ row.trainee }}</bdi> · <bdi>{{ row.cohort }}</bdi> ·
            {{ t(`reviews.kind.${row.kind}`) }} ·
            {{ t("reviews.attempt", { n: row.attempt }) }} ·
            {{ formatDate(row.submittedOn, locale) }}
          </p>
        </div>
        <span v-if="row.score !== null" class="sm-num text-lg font-bold"
          >{{ row.score }}%</span
        >
        <VBadge :tone="row.state === 'published' ? 'success' : 'warning'">{{
          t(`reviews.state.${row.state}`)
        }}</VBadge>
        <nuxt-link-locale
          :to="`/staff/reviews/${row.id}`"
          class="sm-btn"
          :class="
            row.state === 'published' ? 'sm-btn-secondary' : 'sm-btn-primary'
          "
          >{{
            row.state === "published"
              ? t("reviews.view")
              : t("reviews.review")
          }}</nuxt-link-locale
        >
      </li>
    </TransitionGroup>
  </section>
</template>

<script lang="ts" setup>
import type { AttemptState, TestKind } from "~/types/assessments/review";

const { t, locale } = useI18n();

defineProps<{
  rows: {
    id: string;
    title: string;
    trainee: string;
    cohort: string;
    kind: TestKind;
    attempt: number;
    submittedOn: string;
    state: AttemptState;
    score: number | null;
  }[];
}>();
</script>
