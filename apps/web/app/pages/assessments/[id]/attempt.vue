<template>
  <div v-if="assessment">
    <section
      v-if="attempts.isSubmitted(key)"
      class="mx-auto max-w-md px-4 py-24 text-center"
    >
      <Icon
        name="material-symbols:check-circle"
        class="motion-slide-up size-16 text-success"
      />
      <h1 class="mt-4 text-2xl font-bold">{{ t("runner.done") }}</h1>
      <p class="mt-2 text-sm text-content-secondary">
        {{ t("runner.doneText") }}
      </p>
      <nuxt-link-locale to="/home" class="sm-btn sm-btn-primary mt-6">{{
        t("runner.backHome")
      }}</nuxt-link-locale>
    </section>

    <template v-else-if="current">
      <header class="sticky top-0 z-30 border-b border-border bg-sidebar">
        <div class="mx-auto flex h-16 max-w-4xl items-center gap-3 px-4">
          <p class="min-w-0 flex-1 truncate text-sm font-bold" dir="auto">
            {{ assessment.title }}
          </p>
          <ClientOnly>
            <attempt-timer :ends-at="endsAt" @expired="attempts.submit(key)" />
          </ClientOnly>
          <nuxt-link-locale to="/home" class="sm-btn sm-btn-secondary">{{
            t("runner.exit")
          }}</nuxt-link-locale>
        </div>
        <VProgress
          class="h-1! rounded-none!"
          :value="percentOf(answeredCount, questions.length)"
          :label="t('runner.progress')"
        />
      </header>

      <div
        class="mx-auto grid max-w-4xl gap-4 px-4 py-6 lg:grid-cols-[1fr_13rem]"
      >
        <div>
          <div
            class="mb-3 flex items-center justify-between gap-3 text-xs font-semibold text-content-secondary"
          >
            <p>
              {{
                t("runner.position", { n: index + 1, total: questions.length })
              }}
            </p>
            <p class="flex items-center gap-1" role="status">
              <Icon
                name="material-symbols:check"
                class="size-4 text-success"
              />{{ t("runner.saved") }}
            </p>
          </div>

          <div>
            <Transition name="sm-swap" mode="out-in">
              <question-card
                :key="current.id"
                :question="current"
                :answer="answers[current.id] ?? []"
                @answer="attempts.answer(key, current.id, $event)"
              />
            </Transition>
          </div>

          <div class="mt-4 flex flex-wrap justify-between gap-2">
            <button
              type="button"
              class="sm-btn sm-btn-secondary"
              :disabled="index === 0"
              @click="index--"
            >
              {{ t("common.prev") }}
            </button>
            <button
              type="button"
              class="sm-btn sm-btn-secondary"
              :aria-pressed="flagged.includes(current.id)"
              @click="attempts.toggleFlag(key, current.id)"
            >
              <Icon
                :name="
                  flagged.includes(current.id)
                    ? 'material-symbols:flag'
                    : 'material-symbols:flag-outline'
                "
                class="size-4"
                :class="flagged.includes(current.id) && 'text-warning'"
              />
              {{
                flagged.includes(current.id)
                  ? t("runner.unflag")
                  : t("runner.flag")
              }}
            </button>
            <button
              v-if="index < questions.length - 1"
              type="button"
              class="sm-btn sm-btn-primary"
              @click="index++"
            >
              {{ t("common.next") }}
            </button>
            <button
              v-else
              type="button"
              class="sm-btn sm-btn-primary"
              @click="confirming = true"
            >
              {{ t("runner.submit") }}
            </button>
          </div>
        </div>

        <nav class="sm-card h-fit p-4" :aria-label="t('runner.navigator')">
          <ul class="grid grid-cols-6 gap-2 lg:grid-cols-3">
            <li v-for="(question, position) in questions" :key="question.id">
              <button
                type="button"
                class="sm-btn relative w-full border-border px-0"
                :class="[
                  answers[question.id]?.length
                    ? 'bg-primary-soft text-on-primary-soft'
                    : 'text-content-secondary',
                  position === index && 'border-primary! border-2',
                ]"
                :aria-current="position === index ? 'step' : undefined"
                :aria-label="navigatorLabel(question.id, position)"
                @click="index = position"
              >
                {{ position + 1 }}
                <span
                  v-if="flagged.includes(question.id)"
                  class="absolute -top-1 -end-1 size-2.5 rounded-full bg-warning"
                />
              </button>
            </li>
          </ul>
          <button
            type="button"
            class="sm-btn sm-btn-secondary mt-4 w-full"
            @click="confirming = true"
          >
            {{ t("runner.submit") }}
          </button>
        </nav>
      </div>

      <VDialog v-model="confirming" :title="t('runner.confirmTitle')">
        <p>
          {{
            t("runner.confirmText", {
              answered: answeredCount,
              total: questions.length,
              flagged: flagged.length,
            })
          }}
        </p>
        <template #actions>
          <button
            type="button"
            class="sm-btn sm-btn-secondary"
            @click="confirming = false"
          >
            {{ t("runner.keepGoing") }}
          </button>
          <button type="button" class="sm-btn sm-btn-primary" @click="submit">
            {{ t("runner.submit") }}
          </button>
        </template>
      </VDialog>
    </template>
  </div>
</template>

<script lang="ts" setup>
import { assessments, questionsByTest } from "~/mocks/portal.mock";

const { t } = useI18n();
const route = useRoute();
const attempts = useAttemptStore();
const retests = useRetestStore();

const assessment = assessments.find((item) => item.id === route.params.id);
if (!assessment || (assessment.state !== "open" && !retests.find(assessment.id)))
  throw createError({ statusCode: 404, fatal: true });

const key = computed(() => retests.keyFor(assessment.id));
const questions = questionsByTest[assessment.id] ?? [];

const index = ref(0);
const confirming = ref(false);
const current = computed(() => questions[index.value]);
const answers = computed(() => attempts.get(key.value)?.answers ?? {});
const flagged = computed(() => attempts.get(key.value)?.flagged ?? []);
const answeredCount = computed(
  () =>
    questions.filter((question) => answers.value[question.id]?.length).length,
);
const endsAt = computed(
  () => (attempts.get(key.value)?.startedAt ?? 0) + assessment.minutes * 60_000,
);

const navigatorLabel = (id: string, position: number) => {
  const parts = [
    t("runner.position", { n: position + 1, total: questions.length }),
  ];
  if (answers.value[id]?.length) parts.push(t("runner.answered"));
  if (flagged.value.includes(id)) parts.push(t("runner.flagged"));
  return parts.join(", ");
};

const submit = () => {
  confirming.value = false;
  attempts.submit(key.value);
};

useSeoMeta({
  title: () => t("runner.seo.title"),
  ogTitle: () => t("runner.seo.title"),
  description: () => t("intro.description"),
  ogDescription: () => t("intro.description"),
});

definePageMeta({
  layout: "focus",
  middleware: [
    "trainee",
    (to) => {
      const testId = String(to.params.id);
      const retests = useRetestStore();
      if (retests.find(testId)?.state === "scheduled")
        return navigateTo(useLocalePath()("/assessments"));
      // The timer only starts from the instructions page.
      if (!useAttemptStore().get(retests.keyFor(testId)))
        return navigateTo(to.path.replace(/\/attempt\/?$/, ""));
    },
  ],
});
</script>