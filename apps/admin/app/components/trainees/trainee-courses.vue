<template>
  <div class="space-y-3">
    <div class="flex justify-end">
      <button
        type="button"
        class="sm-btn sm-btn-primary"
        @click="assigning = true"
      >
        <Icon name="material-symbols:add" class="size-4" />{{
          t("courses.assign")
        }}
      </button>
    </div>
    <p
      v-if="!rows.length"
      class="sm-card p-10 text-center text-sm text-content-secondary"
    >
      {{ t("assigned.empty") }}
    </p>
    <ul v-else class="space-y-3">
      <li v-for="row in rows" :key="row.id" class="sm-card space-y-2 p-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-sm font-bold" dir="auto">{{ row.title }}</h2>
          <VBadge :tone="row.overdue ? 'danger' : tones[row.status]">{{
            row.overdue
              ? t("learning.overdue")
              : t(`learning.status.${row.status}`)
          }}</VBadge>
        </div>
        <p class="text-xs text-content-secondary" dir="auto">{{ row.reason }}</p>
        <p v-if="row.status === 'done'" class="text-xs text-content-muted">
          {{ t("learning.due", { date: formatDate(row.dueOn, locale) }) }}
        </p>
        <form
          v-else
          class="flex flex-wrap items-center gap-2"
          @submit.prevent="run(`date-${row.id}`, () => changeDue(row.id, row.dueOn))"
        >
          <div class="flex items-center gap-2 text-xs font-semibold">
            {{ t("assign.due") }}
            <VDatePicker
              :model-value="drafts[row.id] ?? row.dueOn"
              :min="todayIso()"
              :label="t('assign.due')"
              @update:model-value="drafts[row.id] = $event"
            />
          </div>
          <!-- Saved on demand: the field reports every half-typed date as a change. -->
          <button
            v-if="drafts[row.id] !== undefined && drafts[row.id] !== row.dueOn"
            type="submit"
            class="sm-btn sm-btn-primary"
           :disabled="!!busy"><VLoadingSpinner v-if="busy === `date-${row.id}`" />
            {{ busy === `date-${row.id}` ? t("busy.saving") : t("assigned.saveDate") }}
          </button>
          <button
            type="button"
            class="sm-btn sm-btn-secondary ms-auto"
            @click="run(`remove-${row.id}`, () => remove(row.id))"
           :disabled="!!busy"><VLoadingSpinner v-if="busy === `remove-${row.id}`" />
            <Icon v-if="!(busy === `remove-${row.id}`)" name="material-symbols:delete-outline" class="size-4" />{{ busy === `remove-${row.id}` ? t("busy.removing") : t("assigned.remove") }}
          </button>
        </form>
      </li>
    </ul>
    <assign-dialog v-model="assigning" :trainee-ids="[traineeId]" />
  </div>
</template>

<script lang="ts" setup>
import type { AssignmentStatus } from "@skillmetry/core/types/learning";
import type { Tone } from "@skillmetry/ui/types/proficiency";

const { t, locale } = useI18n();
const store = useCourseStore();
const { show } = useToastStore();
const { busy, run } = useBusy();

const props = defineProps<{ traineeId: string }>();

const tones: Record<AssignmentStatus, Tone> = {
  notStarted: "neutral",
  inProgress: "info",
  done: "success",
};

const rows = computed(() =>
  store.assignments
    .filter((item) => item.traineeId === props.traineeId)
    .map((item) => ({
      ...item,
      title:
        store.courses.find((x) => x.id === item.courseId)?.title ??
        item.courseId,
      overdue: isOverdue(item, todayIso()),
    })),
);

const assigning = ref(false);

/** Dates being typed, by assignment id. */
const drafts = ref<Record<string, string>>({});

const changeDue = async (id: string, current: string) => {
  const next = drafts.value[id] ?? current;
  if (next === current) return;
  if (!isTodayOrLater(next, todayIso())) return show(t("assigned.badDate"));
  const result = await atLeast(store.changeDue(id, next));
  if (!result.ok) return show(t(authErrorKey(result.code)));
  delete drafts.value[id];
  show(t("assigned.saved"));
};

const remove = async (id: string) => {
  const result = await atLeast(store.remove(id));
  show(result.ok ? t("assigned.removed") : t(authErrorKey(result.code)));
};
</script>
