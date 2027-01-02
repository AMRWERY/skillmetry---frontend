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
          @click="run(test.retest.id, () => cancel(test.retest!.id))"
         :disabled="!!busy"><VLoadingSpinner v-if="busy === test.retest.id" />
          {{ busy === test.retest.id ? t("busy.cancelling") : t("tests.cancel") }}
        </button>
      </div>

      <div v-if="test.rows.length" class="mt-4">
        <h3 class="mb-2 text-xs font-bold">{{ t("comparison.heading") }}</h3>
        <VScoreComparison :rows="test.rows" :names="skillNamesById" />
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
const skills = useSkillStore();
const { show } = useToastStore();
const { busy, run } = useBusy();

const props = defineProps<{ traineeId: string }>();

const skillNamesById = computed(() => Object.fromEntries(skills.skills.map((item) => [item.id, item.name])));

/** One block per assigned assessment that has been submitted at least once. */
const tests = computed(() => {
  const attempts = reviews.byTrainee(props.traineeId);
  return [...new Set(attempts.map((item) => item.assignmentId))].map((id) => {
    const own = attempts
      .filter((item) => item.assignmentId === id)
      .sort((a, b) => a.attempt - b.attempt);
    const published = own.filter((item) => item.state === "published");
    const pending = retests.pending(id);
    const scores = (item: (typeof own)[number]) =>
      item.skills.map((entry) => ({ skill: entry.skillId, score: entry.score }));
    return {
      id,
      title: own[0]!.title,
      attempts: own,
      canSchedule: !pending,
      retest: pending,
      rows:
        published.length > 1
          ? compareScores(scores(published[0]!), scores(published.at(-1)!))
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

const cancel = async (id: string) => {
  const result = await atLeast(retests.cancel(id));
  show(result.ok ? t("tests.cancelled") : t(authErrorKey(result.code)));
};
</script>
