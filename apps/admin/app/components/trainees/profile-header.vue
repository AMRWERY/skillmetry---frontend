<template>
  <section class="sm-card flex flex-wrap items-center gap-4 p-5">
    <span
      class="grid size-16 place-items-center rounded-2xl bg-primary-soft text-xl font-bold text-on-primary-soft"
      aria-hidden="true"
    >
      {{ initials(trainee.name) }}
    </span>
    <div
      class="min-w-0 flex-1 basis-64 space-y-1.5 text-xs text-content-secondary"
    >
      <div class="flex flex-wrap items-center gap-2">
        <h1 class="text-3xl font-bold text-content">{{ trainee.name }}</h1>
        <VBadge :tone="statusTone[trainee.status]">{{
          t(`status.${trainee.status}`)
        }}</VBadge>
      </div>
      <VBadge tone="neutral">{{
        t("cohort.name", { id: trainee.cohort })
      }}</VBadge>
      <template v-if="profile">
        <p class="flex items-center gap-2">
          <Icon name="material-symbols:mail-outline" class="size-4" /><bdi>{{
            profile.email
          }}</bdi>
        </p>
      </template>
      <div class="flex flex-wrap gap-x-5 gap-y-1">
        <p class="flex items-center gap-2">
          <Icon name="material-symbols:person-check-outline" class="size-4" />
          {{ t("trainees.filters.evaluator") }}:
          <strong class="text-content">{{
            trainee.evaluator ?? t("trainees.unassigned")
          }}</strong>
        </p>
        <p v-if="profile" class="flex items-center gap-2">
          <Icon name="material-symbols:calendar-today-outline" class="size-4" />
          {{
            t("profile.started", {
              date: formatDate(profile.startedOn, locale),
            })
          }}
        </p>
      </div>
      <p v-if="profile" class="flex items-center gap-2">
        <Icon name="material-symbols:layers-outline" class="size-4" />
        {{ t("common.stage", { n: profile.currentStage.number }) }} ·
        <bdi>{{ profile.currentStage.name }}</bdi>
      </p>
    </div>
    <div class="flex flex-wrap gap-2">
      <button
        type="button"
        class="sm-btn sm-btn-secondary"
        @click="assigning = true"
      >
        <Icon name="material-symbols:menu-book-outline" class="size-4" />{{
          t("courses.assign")
        }}
      </button>
      <button type="button" class="sm-btn sm-btn-secondary" @click="notBuilt">
        <Icon name="material-symbols:assignment-add-outline" class="size-4" />{{
          t("profile.assign")
        }}
      </button>
      <button type="button" class="sm-btn sm-btn-secondary" @click="notBuilt">
        <Icon name="material-symbols:edit-outline" class="size-4" />{{
          t("profile.edit")
        }}
      </button>
      <button type="button" class="sm-btn sm-btn-primary" @click="notBuilt">
        <Icon name="material-symbols:note-add-outline" class="size-4" />{{
          t("profile.addNote")
        }}
      </button>
    </div>
    <assign-dialog v-model="assigning" :trainee-ids="[trainee.id]" />
  </section>
</template>

<script lang="ts" setup>
import type { Trainee, TraineeProfile } from "~/types/trainee";

const { t, locale } = useI18n();

const { notBuilt } = useToastStore();

const assigning = ref(false);

defineProps<{ trainee: Trainee; profile?: TraineeProfile }>();

const statusTone = {
  awaitingApproval: "warning",
  active: "success",
  needsCalibration: "danger",
  notAssessed: "neutral",
} as const;
</script>