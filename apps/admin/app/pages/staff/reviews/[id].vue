<template>
  <div class="sm-stagger space-y-5">
    <nuxt-link-locale
      to="/staff/reviews"
      class="inline-flex items-center gap-1 text-xs font-semibold text-primary"
    >
      <Icon
        name="material-symbols:arrow-back"
        class="sm-arrow-back size-4 rtl:-scale-x-100"
      />
      {{ t("reviews.back") }}
    </nuxt-link-locale>

    <header class="sm-card flex flex-wrap items-center gap-4 p-5">
      <span
        class="grid size-14 place-items-center rounded-2xl bg-primary-soft text-lg font-bold text-on-primary-soft"
        aria-hidden="true"
        >{{ initials(traineeName) }}</span
      >
      <div class="min-w-0 flex-1 basis-64">
        <h1 class="text-2xl font-bold" dir="auto">{{ test.title }}</h1>
        <p class="text-xs text-content-secondary">
          <nuxt-link-locale
            :to="`/staff/trainees/${attempt.traineeId}`"
            class="font-semibold text-primary"
            >{{ traineeName }}</nuxt-link-locale
          >
          · {{ t("reviews.attempt", { n: attempt.attempt }) }} ·
          {{ formatDate(attempt.submittedOn, locale) }}
        </p>
      </div>
      <VBadge :tone="published ? 'success' : 'warning'">{{
        t(`reviews.state.${attempt.state}`)
      }}</VBadge>
    </header>

    <div class="grid items-start gap-5 xl:grid-cols-[1fr_22rem]">
      <div class="min-w-0">
        <rubric-form
          v-if="test.kind === 'task' && attempt.work"
          v-model:rubric="draft.rubric"
          v-model:comments="draft.comments"
          :work="attempt.work"
          :missing="missing"
          :readonly="published"
        />
        <answer-list
          v-else
          v-model="draft.marks"
          :questions="test.questions"
          :answers="attempt.answers"
          :missing="missing"
          :readonly="published"
        />
      </div>

      <aside class="sm-card space-y-4 p-5 xl:sticky xl:top-5">
        <div>
          <p class="text-xs font-semibold text-content-secondary">
            {{ published ? t("reviews.score") : t("reviews.scoreSoFar") }}
          </p>
          <p class="sm-num text-4xl font-bold">
            {{ overall === null ? "—" : `${overall}%` }}
          </p>
          <VProgress
            class="mt-2"
            :value="overall ?? 0"
            :label="t('reviews.score')"
          />
        </div>
        <ul v-if="skills.length" class="space-y-1 text-xs">
          <li
            v-for="item in skills"
            :key="item.skill"
            class="flex justify-between gap-2"
          >
            <bdi>{{ skillNames[item.skill] }}</bdi>
            <span class="sm-num font-bold">{{ item.score }}%</span>
          </li>
        </ul>
        <label class="grid gap-1.5 text-xs font-semibold">
          {{ t("reviews.feedback") }}
          <textarea
            v-model="draft.feedback"
            rows="5"
            maxlength="600"
            dir="auto"
            class="sm-input"
            :readonly="published"
          />
        </label>
        <template v-if="attempt.review">
          <p class="text-xs text-content-muted">
            {{
              t("reviews.publishedOn", {
                date: formatDate(attempt.review.publishedOn, locale),
              })
            }}
          </p>
          <button
            type="button"
            class="sm-btn sm-btn-primary w-full"
            @click="assigning = true"
          >
            <Icon name="material-symbols:menu-book-outline" class="size-4" />{{
              t("courses.assign")
            }}
          </button>
        </template>
        <template v-else>
          <p v-if="missing.length" class="text-xs text-danger" role="alert">
            {{ t("reviews.gaps") }}
          </p>
          <button
            type="button"
            class="sm-btn sm-btn-primary min-h-11 w-full"
            @click="publish"
          >
            <Icon name="material-symbols:publish" class="sm-arrow-up size-4" />{{
              t("reviews.publish")
            }}
          </button>
        </template>
      </aside>
    </div>

    <assign-dialog v-model="assigning" :trainee-ids="[attempt.traineeId]" />
  </div>
</template>

<script lang="ts" setup>
import { trainees } from "~/mocks/trainee.mock";
import type { ReviewDraft } from "~/types/assessments/review";

const { t, locale } = useI18n();
const route = useRoute();
const store = useReviewStore();
const { show } = useToastStore();

// The middleware below has already rejected unknown ids.
const attempt = computed(
  () => store.attempts.find((item) => item.id === route.params.id)!,
);
const test = computed(() => store.testOf(attempt.value.testId)!);
const published = computed(() => attempt.value.state === "published");
const traineeName = computed(
  () =>
    trainees.find((x) => x.id === attempt.value.traineeId)?.name ??
    attempt.value.traineeId,
);

const saved = attempt.value.review;
const draft = ref<ReviewDraft>({
  marks: { ...saved?.marks },
  rubric: { ...saved?.rubric },
  comments: { ...saved?.comments },
  feedback: saved?.feedback ?? "",
});

// Errors appear after the first publish try and clear as they are fixed.
const tried = ref(false);
const gaps = computed<string[]>(() =>
  test.value.kind === "task"
    ? missingRubric(draft.value.rubric, draft.value.comments)
    : missingMarks(test.value.questions, draft.value.marks),
);
const missing = computed(() => (tried.value ? gaps.value : []));

const items = computed(() => {
  if (test.value.kind === "quiz")
    return scoredQuestions(
      test.value.questions,
      attempt.value.answers,
      draft.value.marks,
    );
  const score = rubricScore(draft.value.rubric);
  return [
    {
      skills: test.value.skills,
      weight: 1,
      fraction: score === null ? null : score / 100,
    },
  ];
});
const overall = computed(() => overallScore(items.value));
const skills = computed(() =>
  skillScores(items.value).filter((item) => item.score !== null),
);

const publish = () => {
  tried.value = true;
  if (store.publish(attempt.value.id, draft.value))
    show(t("reviews.publishedToast"));
};

const assigning = ref(false);

definePageMeta({
  layout: "staff",
  crumbs: ["nav.reviewQueue"],
  middleware: (to) => {
    const store = useReviewStore();
    const attempt = store.attempts.find((item) => item.id === to.params.id);
    if (!attempt)
      return abortNavigation(
        createError({ statusCode: 404, statusMessage: "Review not found" }),
      );
    to.meta.crumbTitle = store.testOf(attempt.testId)?.title;
  },
});

useSeoMeta({
  title: () => test.value.title,
  ogTitle: () => test.value.title,
  description: () => t("reviews.subtitle"),
  ogDescription: () => t("reviews.subtitle"),
});
</script>
