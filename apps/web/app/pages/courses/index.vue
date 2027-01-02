<template>
  <div class="mx-auto max-w-3xl px-4 py-8 sm:px-6">
    <page-heading :title="t('courses.heading')" :lead="t('courses.lead')" />

    <p v-if="store.failure" class="sm-card mb-4 p-5 text-sm text-danger" role="alert">
      {{ t("assessments.loadFailed") }}
    </p>
    <p
      v-if="!store.failure && !store.rows.length"
      class="sm-card p-10 text-center text-sm text-content-secondary"
    >
      {{ t("courses.empty") }}
    </p>
    <ul class="sm-stagger grid gap-4">
      <li v-for="row in store.rows" :key="row.id">
        <course-card :row="row" @status="setStatus(row.id, $event)" />
      </li>
    </ul>
  </div>
</template>

<script lang="ts" setup>
import type { AssignmentStatus } from "@skillmetry/core/types/learning";

const { t } = useI18n();
const store = useCourseStore();
const { show } = useToastStore();

const setStatus = async (id: string, status: AssignmentStatus) => {
  if (!(await store.setStatus(id, status)).ok) show(t("courses.saveFailed"));
};

useSeoMeta({
  title: () => t("courses.seo.title"),
  ogTitle: () => t("courses.seo.title"),
  description: () => t("courses.seo.description"),
  ogDescription: () => t("courses.seo.description"),
});

definePageMeta({
  middleware: ["trainee", "candidate-work"],
});
</script>
