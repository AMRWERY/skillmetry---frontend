<template>
  <VDialog v-model="open" :title="t('tests.retestTitle')">
    <div class="space-y-3 text-content">
      <VSegmented
        v-model="type"
        :label="t('tests.retestTitle')"
        :options="[
          { value: 'date', label: t('tests.byDate') },
          { value: 'courses', label: t('tests.byCourses') },
        ]"
      />
      <template v-if="type === 'date'">
        <VDatePicker v-model="opensOn" :min="todayIso()" :label="t('tests.byDate')" />
        <div class="flex flex-wrap gap-2">
          <button
            type="button"
            class="sm-btn sm-btn-secondary min-h-7"
            @click="opensOn = inDays(14)"
          >
            {{ t("tests.in2weeks") }}
          </button>
          <button
            type="button"
            class="sm-btn sm-btn-secondary min-h-7"
            @click="opensOn = inDays(30)"
          >
            {{ t("tests.in1month") }}
          </button>
        </div>
      </template>
      <template v-else>
        <VEmptyState v-if="!choices.length" icon="material-symbols:menu-book-outline" compact :message="t('tests.noCourses')" />
        <label
          v-for="choice in choices"
          :key="choice.id"
          class="flex min-h-9 cursor-pointer items-center gap-3 text-sm"
        >
          <input
            v-model="selected"
            type="checkbox"
            class="size-4 accent-primary"
            :value="choice.id"
          />
          <span dir="auto">{{ choice.title }}</span>
        </label>
      </template>
      <p v-if="invalid" class="text-xs text-danger" role="alert">
        {{ t("tests.invalid") }}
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
      <button type="button" class="sm-btn sm-btn-primary" @click="run('save', submit)" :disabled="!!busy"><VLoadingSpinner v-if="busy" />
        {{ busy ? t("busy.saving") : t("common.save") }}
      </button>
    </template>
  </VDialog>
</template>

<script lang="ts" setup>
import type { RetestTrigger } from "@skillmetry/core/types/learning";

const { t } = useI18n();
const courseStore = useCourseStore();
const retests = useRetestStore();
const { show } = useToastStore();
const { busy, run } = useBusy();

const props = defineProps<{ traineeId: string; testId: string }>();

const open = defineModel<boolean>({ required: true });

const type = ref<"date" | "courses">("date");
const opensOn = ref("");
const selected = ref<string[]>([]);
const invalid = ref(false);

const choices = computed(() =>
  courseStore.assignments
    .filter((item) => item.traineeId === props.traineeId && item.status !== "done")
    .map((item) => ({
      id: item.id,
      title:
        courseStore.courses.find((x) => x.id === item.courseId)?.title ??
        item.courseId,
    })),
);

const inDays = (days: number) =>
  new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10);

watch(open, (value) => {
  if (!value) return;
  const trigger = retests.pending(props.testId)?.trigger;
  type.value = trigger?.type ?? "date";
  opensOn.value = trigger?.type === "date" ? trigger.opensOn : "";
  selected.value = choices.value
    .map((item) => item.id)
    .filter(
      (id) => trigger?.type !== "courses" || trigger.assignmentIds.includes(id),
    );
  invalid.value = false;
});

const submit = async () => {
  const trigger: RetestTrigger =
    type.value === "date"
      ? { type: "date", opensOn: opensOn.value }
      : { type: "courses", assignmentIds: [...selected.value] };
  invalid.value =
    trigger.type === "date"
      ? !isTodayOrLater(trigger.opensOn, todayIso())
      : !trigger.assignmentIds.length;
  if (invalid.value) return;
  const existing = retests.pending(props.testId);
  const result = existing
    ? await retests.reschedule(existing.id, trigger)
    : await retests.schedule(props.testId, trigger);
  if (!result.ok) return show(t(authErrorKey(result.code)));
  open.value = false;
  show(t("tests.scheduled"));
};
</script>
