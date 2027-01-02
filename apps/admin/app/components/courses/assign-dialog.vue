<template>
  <VDialog v-model="open" class="w-[min(92vw,36rem)]!" :title="t('assign.title')">
    <div class="max-h-[60vh] space-y-4 overflow-y-auto p-1">
      <fieldset class="space-y-1">
        <legend class="mb-1 text-xs font-bold text-content">
          {{ t("assign.courses") }}
        </legend>
        <label v-for="course in store.courses" :key="course.id" :class="rowClass">
          <input
            v-model="courses"
            type="checkbox"
            class="size-4 accent-primary"
            :value="course.id"
          />
          <span class="min-w-0 flex-1" dir="auto">{{ course.title }}</span>
          <span
            v-if="scoreFor(course.skill) !== null"
            class="text-xs text-content-muted"
            >{{ t("assign.score", { score: scoreFor(course.skill) }) }}</span
          >
        </label>
      </fieldset>

      <fieldset class="space-y-1">
        <legend class="mb-1 text-xs font-bold text-content">
          {{ t("assign.trainees") }}
        </legend>
        <div class="flex flex-wrap gap-2 pb-1">
          <button
            v-for="cohort in cohorts"
            :key="cohort"
            type="button"
            class="sm-btn sm-btn-secondary min-h-7"
            @click="addCohort(cohort)"
          >
            <Icon name="material-symbols:group-add-outline" class="size-4" />{{
              t("assign.cohort", { id: cohort })
            }}
          </button>
        </div>
        <label v-for="trainee in trainees" :key="trainee.id" :class="rowClass">
          <input
            v-model="selected"
            type="checkbox"
            class="size-4 accent-primary"
            :value="trainee.id"
          />
          <span class="flex-1">{{ trainee.name }}</span>
          <span class="text-xs text-content-muted"
            ><bdi>{{ trainee.cohort }}</bdi></span
          >
        </label>
      </fieldset>

      <label class="grid gap-1 text-xs font-semibold text-content">
        {{ t("assign.reason") }}
        <textarea
          v-model="reason"
          rows="2"
          maxlength="200"
          dir="auto"
          class="sm-input"
        />
      </label>
      <div class="grid gap-1 text-xs font-semibold text-content">
        {{ t("assign.due") }}
        <VDatePicker v-model="dueOn" :min="todayIso()" :label="t('assign.due')" />
      </div>
      <p v-if="invalid" class="text-xs text-danger" role="alert">
        {{ t("assign.invalid") }}
      </p>
    </div>
    <template #actions>
      <button
        type="button"
        class="sm-btn sm-btn-secondary"
        @click="open = false"
      >
        {{ t("common.cancel") }}
      </button>
      <button type="button" class="sm-btn sm-btn-primary" @click="run('assign', submit)" :disabled="!!busy"><VLoadingSpinner v-if="busy" />
        {{ busy ? t("busy.assigning") : t("assign.submit") }}
      </button>
    </template>
  </VDialog>
</template>

<script lang="ts" setup>
import type { SkillId } from "@skillmetry/core/types/learning";

const { t } = useI18n();
const store = useCourseStore();
const candidates = useCandidateStore();
const reviews = useReviewStore();
const { show } = useToastStore();
const { busy, run } = useBusy();

const props = defineProps<{ traineeIds?: string[]; courseIds?: string[] }>();

const open = defineModel<boolean>({ required: true });

const courses = ref<string[]>([]);
const selected = ref<string[]>([]);
const reason = ref("");
const dueOn = ref("");
const invalid = ref(false);

watch(open, (value) => {
  if (!value) return;
  void candidates.load();
  void reviews.load();
  if (!store.courses.length) void store.load();
  courses.value = [...(props.courseIds ?? [])];
  selected.value = [...(props.traineeIds ?? [])];
  reason.value = "";
  dueOn.value = "";
  invalid.value = false;
});

const trainees = computed(() => candidates.candidates);
const cohorts = computed(() => [...new Set(trainees.value.map((x) => x.cohort).filter(Boolean))].sort());

const addCohort = (cohort: string) => {
  const ids = trainees.value.filter((x) => x.cohort === cohort).map((x) => x.id);
  selected.value = [...new Set([...selected.value, ...ids])];
};

/** The one selected trainee's latest published score for a skill. */
const scoreFor = (skill: SkillId) => {
  if (selected.value.length !== 1) return null;
  const published = reviews
    .byTrainee(selected.value[0]!)
    .filter((item) => item.state === "published")
    .sort((a, b) => b.submittedOn.localeCompare(a.submittedOn));
  for (const attempt of published) {
    const found = attempt.skills.find((item) => item.skillId === skill);
    if (found) return found.score;
  }
  return null;
};

const submit = async () => {
  invalid.value =
    !courses.value.length ||
    !selected.value.length ||
    !reason.value.trim() ||
    !isTodayOrLater(dueOn.value, todayIso());
  if (invalid.value) return;
  const result = await atLeast(store.assign({
    courseIds: courses.value,
    candidateIds: selected.value,
    reason: reason.value,
    dueOn: dueOn.value,
  }));
  if (!result.ok) return show(t(authErrorKey(result.code)));
  open.value = false;
  show(t("assign.result", { created: result.created, skipped: result.skipped }));
};

const rowClass =
  "motion-color flex min-h-9 cursor-pointer items-center gap-3 rounded-lg px-2 text-sm text-content hover:bg-surface-hover";
</script>
