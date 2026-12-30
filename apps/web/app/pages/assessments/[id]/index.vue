<template>
  <div v-if="assessment" class="mx-auto max-w-2xl px-4 py-8 sm:px-6">
    <nuxt-link-locale
      to="/assessments"
      class="text-xs font-semibold text-primary"
      >{{ t("assessments.back") }}</nuxt-link-locale
    >
    <page-heading
      class="mt-4"
      :title="assessment.title"
      :lead="assessment.summary"
    />

    <div class="sm-card p-5">
      <h2 class="text-sm font-bold">{{ t("intro.before") }}</h2>
      <ul class="sm-stagger mt-3 grid gap-3 text-sm">
        <li
          v-for="rule in rules"
          :key="rule.key"
          class="flex items-start gap-2"
        >
          <Icon :name="rule.icon" class="mt-0.5 size-5 shrink-0 text-primary" />
          {{
            t(`intro.rules.${rule.key}`, {
              minutes: assessment.minutes,
              count: assessment.questionCount,
            })
          }}
        </li>
      </ul>

      <p
        v-if="attempts.isSubmitted(key)"
        class="mt-5 rounded-lg bg-info/15 p-3 text-sm"
      >
        {{ t("runner.doneText") }}
      </p>
      <button
        v-else
        type="button"
        class="sm-btn sm-btn-primary mt-6 min-h-11 px-5 text-sm"
        @click="start"
      >
        {{ attempts.get(key) ? t("intro.resume") : t("intro.start") }}
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { assessments } from "~/mocks/portal.mock";

const { t } = useI18n();
const route = useRoute();
const localePath = useLocalePath();
const attempts = useAttemptStore();
const retests = useRetestStore();

const assessment = assessments.find((item) => item.id === route.params.id);
if (!assessment || (assessment.state !== "open" && !retests.find(assessment.id)))
  throw createError({ statusCode: 404, fatal: true });

const key = computed(() => retests.keyFor(assessment.id));

const rules = [
  { key: "time", icon: "material-symbols:timer-outline" },
  { key: "save", icon: "material-symbols:check-circle-outline" },
  { key: "flag", icon: "material-symbols:flag-outline" },
  { key: "final", icon: "material-symbols:lock-outline" },
];

const start = async () => {
  attempts.start(key.value);
  await navigateTo(localePath(`/assessments/${assessment.id}/attempt`));
};

useSeoMeta({
  title: assessment.title,
  ogTitle: assessment.title,
  description: () => t("intro.description"),
  ogDescription: () => t("intro.description"),
});

definePageMeta({
  middleware: [
    "trainee",
    (to) => {
      // A locked re-test cannot be opened by typing its address.
      if (useRetestStore().find(String(to.params.id))?.state === "scheduled")
        return navigateTo(useLocalePath()("/assessments"));
    },
  ],
});
</script>