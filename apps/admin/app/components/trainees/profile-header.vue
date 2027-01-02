<template>
  <section class="sm-card flex flex-wrap items-center gap-4 p-5">
    <span
      class="grid size-16 place-items-center rounded-2xl bg-primary-soft text-xl font-bold text-on-primary-soft"
      aria-hidden="true"
    >
      {{ initials(candidate.name) }}
    </span>
    <div class="min-w-0 flex-1 basis-64 space-y-1.5 text-xs text-content-secondary">
      <div class="flex flex-wrap items-center gap-2">
        <h1 class="text-3xl font-bold text-content" dir="auto">{{ candidate.name }}</h1>
        <VBadge :tone="tones[status]">{{ t(`status.${status}`) }}</VBadge>
      </div>
      <VBadge v-if="candidate.cohort" tone="neutral">{{ t("cohort.name", { id: candidate.cohort }) }}</VBadge>
      <p class="flex items-center gap-2">
        <Icon name="material-symbols:mail-outline" class="size-4" /><bdi>{{ candidate.email }}</bdi>
      </p>
      <p class="flex items-center gap-2">
        <Icon name="material-symbols:calendar-today-outline" class="size-4" />
        {{ t("profile.started", { date: formatDate(candidate.createdAt.slice(0, 10), locale) }) }}
      </p>
    </div>
    <div class="flex flex-wrap gap-2">
      <button type="button" class="sm-btn sm-btn-secondary" @click="assigning = true">
        <Icon name="material-symbols:menu-book-outline" class="size-4" />{{ t("courses.assign") }}
      </button>
      <button type="button" class="sm-btn sm-btn-secondary" @click="testing = true">
        <Icon name="material-symbols:assignment-add-outline" class="size-4" />{{ t("profile.assign") }}
      </button>
      <button type="button" class="sm-btn sm-btn-primary" @click="editing = true">
        <Icon name="material-symbols:edit-outline" class="size-4" />{{ t("profile.edit") }}
      </button>
    </div>
    <assign-assessment-dialog v-model="testing" :candidate-id="candidate.id" />
    <assign-dialog v-model="assigning" :trainee-ids="[candidate.id]" />
    <candidate-dialog v-model="editing" :candidate="candidate" />
  </section>
</template>

<script lang="ts" setup>
import type { CandidateDetail } from "~/types/candidates/candidate";

const { t, locale } = useI18n();

const props = defineProps<{ candidate: CandidateDetail }>();

const insights = useInsightStore();
const status = computed(() => insights.find(props.candidate.id)?.status ?? "notAssessed");
const tones = { awaitingApproval: "warning", active: "success", needsCalibration: "danger", notAssessed: "neutral" } as const;

const assigning = ref(false);
const editing = ref(false);
const testing = ref(false);
</script>
