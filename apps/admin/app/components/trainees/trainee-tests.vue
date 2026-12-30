<template>
  <p
    v-if="!tests.length"
    class="sm-card p-10 text-center text-sm text-content-secondary"
  >
    {{ t("tests.empty") }}
  </p>
  <div v-else class="space-y-4">
    <section v-for="test in tests" :key="test.id" class="sm-card p-5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-sm font-bold" dir="auto">{{ test.title }}</h2>
        <button
          v-if="test.canSchedule"
          type="button"
          class="sm-btn sm-btn-secondary"
          @click="schedule(test.id)"
        >
          <Icon name="material-symbols:event-repeat-outline" class="size-4" />{{
            t("tests.schedule")
          }}
        </button>
      </div>

      <ul class="mt-2 divide-y divide-border">
        <li
          v-for="attempt in test.attempts"
          :key="attempt.id"
          class="flex flex-wrap items-center gap-3 py-2 text-xs"
        >
          <p class="me-auto text-content-secondary">
            {{ t("reviews.attempt", { n: attempt.attempt }) }} ·
            {{ formatDate(attempt.submittedOn, locale) }}
          </p>
          <span v-if="attempt.score !== null" class="sm-num text-sm font-bold"
            >{{ attempt.score }}%</span
          >
          <VBadge v-else tone="warning">{{
            t("reviews.state.needsReview")
          }}</VBadge>
          <nuxt-link-locale
            :to="`/staff/reviews/${attempt.id}`"
            class="sm-btn sm-btn-secondary min-h-7"
            >{{
              attempt.score === null ? t("reviews.review") : t("reviews.view")
            }}</nuxt-link-locale
          >
        </li>
      </ul>

      <div
        v-if="test.retest"
        class="mt-2 flex flex-wrap items-center gap-2 rounded-lg bg-info/15 p-3 text-xs"
      >
        <p class="me-auto font-semibold">
          {{ t("learning.retest.label") }} ·
          {{ t(`learning.retest.state.${test.retest.state}`) }} ·
          {{
            test.retest.trigger.type === "date"
              ? t("learning.retest.opensOn", {
                  date: formatDate(test.retest.trigger.opensOn, locale),
                })
              : t("learning.retest.courses", test.retest.progress)
          }}
        </p>
        <button
          type="button"
          class="sm-btn sm-btn-secondary min-h-7"
          @click="schedule(test.id)"
        >
          {{ t("tests.reschedule") }}
        </button>
        <button
          type="button"
          class="sm-btn sm-btn-secondary min-h-7"
          @click="cancel(test.retest.id)"
        >
          {{ t("tests.cancel") }}
        </button>
      </div>

      <div v-if="test.rows.length" class="mt-4">
        <h3 class="mb-2 text-xs font-bold">{{ t("comparison.heading") }}</h3>
        <VScoreComparison :rows="test.rows" />
      </div>
    </section>

    <retest-dialog
      v-model="open"
      :trainee-id="traineeId"
      :test-id="testId"
    />
  </div>
</template>

<script lang="ts" setup>
const { t, locale } = useI18n();
const reviews = useReviewStore();
const retests = useRetestStore();
const { show } = useToastStore();

const props = defineProps<{ traineeId: string }>();

const tests = computed(() => {
  const attempts = reviews.byTrainee(props.traineeId);
  return [...new Set(attempts.map((item) => item.testId))].map((id) => {
    const own = attempts
      .filter((item) => item.testId === id)
      .sort((a, b) => a.attempt - b.attempt);
    const published = own.filter((item) => item.state === "published");
    const pending = retests.pending(props.traineeId, id);
    return {
      id,
      title: reviews.testOf(id)?.title ?? id,
      attempts: own.map((item) => ({
        ...item,
        score: reviews.results(item.id).overall,
      })),
      canSchedule: !pending && published.length > 0,
      retest: pending && {
        ...pending,
        state: retests.stateOf(pending),
        progress: retests.progressOf(pending),
      },
      rows:
        published.length > 1
          ? compareScores(
              reviews.results(published[0]!.id).skills,
              reviews.results(published.at(-1)!.id).skills,
            )
          : [],
    };
  });
});

const open = ref(false);
const testId = ref("");
const schedule = (id: string) => {
  testId.value = id;
  open.value = true;
};

const cancel = (id: string) => {
  retests.cancel(id);
  show(t("tests.cancelled"));
};
</script>
