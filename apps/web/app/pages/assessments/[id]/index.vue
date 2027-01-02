<template>
  <VSkeletonRegion v-if="pending" class="mx-auto grid max-w-2xl gap-4 px-4 py-8 sm:px-6">
    <VSkeleton class="h-3 w-24" />
    <VSkeleton class="h-8 w-2/3" />
    <VSkeletonPanel :rows="4" />
  </VSkeletonRegion>
  <div v-else-if="assessment" class="mx-auto max-w-2xl px-4 py-8 sm:px-6">
    <nuxt-link-locale to="/assessments" class="text-xs font-semibold text-primary">{{
      t("assessments.back")
    }}</nuxt-link-locale>
    <page-heading class="mt-4" :title="assessment.title" :lead="t('intro.description')" />

    <div class="sm-card p-5">
      <h2 class="text-sm font-bold">{{ t("intro.before") }}</h2>
      <ul class="sm-stagger mt-3 grid gap-3 text-sm">
        <li v-for="rule in rules" :key="rule.key" class="flex items-start gap-2">
          <Icon :name="rule.icon" class="mt-0.5 size-5 shrink-0 text-primary" />
          {{
            t(`intro.rules.${rule.key}`, {
              minutes: assessment.minutes,
              count: assessment.questionCount,
            })
          }}
        </li>
      </ul>

      <button
        v-if="store.isOpen(assessment)"
        type="button"
        class="sm-btn sm-btn-primary mt-6 min-h-11 px-5 text-sm"
        :disabled="starting"
        @click="start"
      ><VLoadingSpinner v-if="starting" />
        {{
          starting
            ? t(assessment.started ? "busy.opening" : "busy.starting")
            : t(assessment.started ? "intro.resume" : "intro.start")
        }}
      </button>
      <template v-else>
        <p class="mt-5 rounded-lg bg-info/15 p-3 text-sm">
          {{ assessment.state === "published" ? t("intro.published") : t("runner.doneText") }}
        </p>
        <nuxt-link-locale
          v-if="assessment.state === 'published'"
          to="/results"
          class="sm-btn sm-btn-secondary mt-4"
          >{{ t("intro.seeResults") }}</nuxt-link-locale
        >
      </template>
      <p v-if="failed" class="mt-3 text-xs text-danger" role="alert">{{ t("intro.startFailed") }}</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const route = useRoute();
const localePath = useLocalePath();
const store = useAssessmentStore();
const attempts = useAttemptStore();

const assessment = computed(() => store.find(String(route.params.id)));

const pending = useCandidateWork();
// Only what was assigned to this candidate.
watch(pending, () => {
  if (!assessment.value) showError(createError({ statusCode: 404, fatal: true }));
});

const rules = [
  { key: "time", icon: "material-symbols:timer-outline" },
  { key: "save", icon: "material-symbols:check-circle-outline" },
  { key: "flag", icon: "material-symbols:flag-outline" },
  { key: "final", icon: "material-symbols:lock-outline" },
];

const starting = ref(false);
const failed = ref(false);
const start = async () => {
  const id = assessment.value!.id;
  starting.value = true;
  const result = await attempts.start(id);
  starting.value = false;
  failed.value = !result.ok;
  if (result.ok) await navigateTo(localePath(`/assessments/${id}/attempt`));
};

useSeoMeta({
  title: () => assessment.value?.title,
  ogTitle: () => assessment.value?.title,
  description: () => t("intro.description"),
  ogDescription: () => t("intro.description"),
});

definePageMeta({
  middleware: "trainee",
});
</script>
