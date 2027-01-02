<template>
  <div v-if="review" class="sm-stagger space-y-5">
    <nuxt-link-locale to="/staff/reviews" class="inline-flex items-center gap-1 text-xs font-semibold text-primary">
      <Icon name="material-symbols:arrow-back" class="sm-arrow-back size-4 rtl:-scale-x-100" />
      {{ t("reviews.back") }}
    </nuxt-link-locale>

    <header class="sm-card flex flex-wrap items-center gap-4 p-5">
      <span
        class="grid size-14 place-items-center rounded-2xl bg-primary-soft text-lg font-bold text-on-primary-soft"
        aria-hidden="true"
        >{{ initials(review.candidate) }}</span
      >
      <div class="min-w-0 flex-1 basis-64">
        <h1 class="text-2xl font-bold" dir="auto">{{ review.title }}</h1>
        <p class="text-xs text-content-secondary">
          <nuxt-link-locale :to="`/staff/trainees/${review.candidateId}`" class="font-semibold text-primary">{{
            review.candidate
          }}</nuxt-link-locale>
          · {{ t("reviews.attempt", { n: review.attempt }) }} ·
          {{ formatDate(review.submittedOn, locale) }}
        </p>
      </div>
      <VBadge :tone="published ? 'success' : 'warning'">{{ t(`reviews.state.${review.state}`) }}</VBadge>
    </header>

    <div class="grid items-start gap-5 xl:grid-cols-[1fr_22rem]">
      <div class="min-w-0 space-y-3">
        <answer-list
          v-if="answered.length"
          v-model="draft.marks"
          :questions="answered"
          :answers="review.answers"
          :missing="missing"
          :readonly="published"
        />
        <div v-for="task in tasks" :key="task.id" class="space-y-3">
          <h2 class="text-sm font-bold whitespace-pre-line" dir="auto">{{ task.prompt }}</h2>
          <rubric-form
            v-model:rubric="draft.rubrics[task.id]!.marks"
            v-model:comments="draft.rubrics[task.id]!.comments"
            :name="task.id"
            :work="workOf(task.id)"
            :missing="missingCriteria(task.id)"
            :readonly="published"
          />
        </div>
      </div>

      <aside class="sm-card space-y-4 p-5 xl:sticky xl:top-5">
        <div>
          <p class="text-xs font-semibold text-content-secondary">
            {{ published ? t("reviews.score") : t("reviews.scoreSoFar") }}
          </p>
          <p class="sm-num text-4xl font-bold">{{ overall === null ? "—" : `${overall}%` }}</p>
          <VProgress class="mt-2" :value="overall ?? 0" :label="t('reviews.score')" />
        </div>
        <ul v-if="skills.length" class="space-y-1 text-xs">
          <li v-for="item in skills" :key="item.skill" class="flex justify-between gap-2">
            <bdi>{{ skillStore.nameOf(item.skill) }}</bdi>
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
        <template v-if="published">
          <p v-if="review.publishedOn" class="text-xs text-content-muted">
            {{ t("reviews.publishedOn", { date: formatDate(review.publishedOn, locale) }) }}
          </p>
          <button type="button" class="sm-btn sm-btn-primary w-full" @click="assigning = true">
            <Icon name="material-symbols:menu-book-outline" class="size-4" />{{ t("courses.assign") }}
          </button>
        </template>
        <template v-else>
          <p v-if="missing.length" class="text-xs text-danger" role="alert">{{ t("reviews.gaps") }}</p>
          <button type="button" class="sm-btn sm-btn-primary min-h-11 w-full" :disabled="publishing" @click="publish"><VLoadingSpinner v-if="publishing" />
            <Icon v-if="!(publishing)" name="material-symbols:publish" class="sm-arrow-up size-4" />{{ publishing ? t("busy.publishing") : t("reviews.publish") }}
          </button>
        </template>
      </aside>
    </div>

    <assign-dialog v-model="assigning" :trainee-ids="[review.candidateId]" />
  </div>
</template>

<script lang="ts" setup>
import type { ReviewDraft } from "~/types/assessments/review";

const { t, locale } = useI18n();
const store = useReviewStore();
const skillStore = useSkillStore();
const { show } = useToastStore();

// The middleware below has already rejected unknown ids.
const review = computed(() => store.current);
const published = computed(() => review.value?.state === "published");
const answered = computed(() => review.value?.questions.filter((item) => item.type !== "practical") ?? []);
const tasks = computed(() => review.value?.questions.filter((item) => item.type === "practical") ?? []);

const draft = ref<ReviewDraft>({
  marks: { ...review.value?.marks },
  rubrics: Object.fromEntries(
    tasks.value.map((task) => [
      task.id,
      {
        marks: { ...review.value?.rubrics[task.id]?.marks },
        comments: { ...review.value?.rubrics[task.id]?.comments },
      },
    ]),
  ),
  feedback: review.value?.feedback ?? "",
});

/** A practical answer is the repository, the preview and the notes, in that order. */
const workOf = (id: string) => {
  const [repositoryUrl = "", previewUrl = "", notes = ""] = review.value?.answers[id] ?? [];
  return { repositoryUrl, previewUrl, notes };
};

// Errors appear after the first publish try and clear as they are fixed.
const tried = ref(false);
const missing = computed(() => (tried.value ? unmarkedQuestions(review.value?.questions ?? [], draft.value) : []));
const missingCriteria = (id: string) => {
  const rubric = draft.value.rubrics[id];
  return tried.value && rubric ? missingRubric(rubric.marks, rubric.comments) : [];
};

const parts = computed(() =>
  review.value ? reviewFractions(review.value.questions, review.value.answers, draft.value) : [],
);
const overall = computed(() =>
  overallScore(parts.value.map(({ question, fraction }) => ({ skills: [], weight: question.points, fraction }))),
);
const skills = computed(() => {
  const ids = [...new Set(parts.value.flatMap(({ question }) => question.skills.map((item) => item.skillId)))];
  return ids.flatMap((skill) => {
    const score = overallScore(
      parts.value.flatMap(({ question, fraction }) => {
        const tested = question.skills.find((item) => item.skillId === skill);
        return tested ? [{ skills: [skill], weight: question.points * tested.weight, fraction }] : [];
      }),
    );
    return score === null ? [] : [{ skill, score }];
  });
});

const publishing = ref(false);
const publish = async () => {
  tried.value = true;
  if (unmarkedQuestions(review.value!.questions, draft.value).length) return;
  publishing.value = true;
  const result = await atLeast(store.publish(review.value!.id, draft.value));
  publishing.value = false;
  show(result.ok ? t("reviews.publishedToast") : t(authErrorKey(result.code)));
};

const assigning = ref(false);

definePageMeta({
  layout: "staff",
  crumbs: ["nav.reviewQueue"],
  middleware: async (to) => {
    const store = useReviewStore();
    const skills = useSkillStore();
    const redirect = useSignInRedirect();
    const [result] = await Promise.all([store.open(String(to.params.id)), skills.load()]);
    if (!result.ok && result.code === "NOT_FOUND")
      return abortNavigation(createError({ statusCode: 404, statusMessage: "Review not found", fatal: true }));
    to.meta.crumbTitle = store.current?.title;
    return redirect();
  },
});

const title = () => review.value?.title ?? t("reviews.title");
useSeoMeta({
  title,
  ogTitle: title,
  description: () => t("reviews.subtitle"),
  ogDescription: () => t("reviews.subtitle"),
});
</script>
