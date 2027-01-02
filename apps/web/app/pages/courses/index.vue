<template>
  <div class="mx-auto max-w-3xl px-4 py-8 sm:px-6">
    <page-heading :title="t('courses.heading')" :lead="t('courses.lead')" />

    <VSkeletonCards v-if="pending" :count="3" :lines="2" action />
    <p v-if="!pending && store.failure" class="sm-card mb-4 p-5 text-sm text-danger" role="alert">
      {{ t("assessments.loadFailed") }}
    </p>
    <VEmptyState v-if="!pending && !store.failure && !store.rows.length" class="sm-card" icon="material-symbols:menu-book-outline" :message="t('courses.empty')" />
    <ul v-if="!pending" class="sm-stagger grid gap-4">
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
const pending = useCandidateWork();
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
  middleware: "trainee",
});
</script>
