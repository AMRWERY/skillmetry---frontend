<template>
  <p
    v-if="!courses.length"
    class="sm-card p-12 text-center text-sm text-content-secondary"
  >
    {{ t("courses.empty") }}
  </p>
  <TransitionGroup
    v-else
    tag="ul"
    name="sm-list"
    class="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
  >
    <li
      v-for="course in courses"
      :key="course.id"
      class="sm-card motion-interactive flex flex-col gap-3 p-5 hover:border-border-strong"
    >
      <div class="flex items-start gap-3">
        <span
          class="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-on-primary-soft"
          aria-hidden="true"
        >
          <Icon :name="icons[course.kind]" class="size-5" />
        </span>
        <div class="min-w-0">
          <p class="text-xs font-bold text-primary">
            {{ t(`learning.kind.${course.kind}`) }} ·
            {{ t("learning.minutes", { n: course.minutes }) }}
          </p>
          <h2 class="text-sm font-bold" dir="auto">{{ course.title }}</h2>
        </div>
      </div>
      <p class="flex-1 text-xs text-content-secondary" dir="auto">
        {{ course.description }}
      </p>
      <VBadge tone="neutral" class="w-fit"
        ><bdi>{{ skills.nameOf(course.skill) }}</bdi></VBadge
      >
      <p class="text-xs text-content-muted">
        {{ t("courses.openCount", { n: openCount(course.id) }) }}
      </p>
      <div class="flex flex-wrap gap-2 border-t border-border pt-3">
        <button
          type="button"
          class="sm-btn sm-btn-primary"
          @click="$emit('assign', course.id)"
        >
          {{ t("courses.assignOne") }}
        </button>
        <button
          type="button"
          class="sm-btn sm-btn-secondary"
          @click="$emit('edit', course)"
        >
          {{ t("courses.edit") }}
        </button>
        <a
          :href="course.url"
          target="_blank"
          rel="noopener noreferrer"
          class="sm-btn sm-btn-secondary ms-auto"
          :aria-label="t('courses.openLink', { title: course.title })"
        >
          <Icon
            name="material-symbols:open-in-new"
            class="sm-arrow-diag size-4 rtl:-scale-x-100"
          />
        </a>
      </div>
    </li>
  </TransitionGroup>
</template>

<script lang="ts" setup>
import type { Course, CourseKind } from "@skillmetry/core/types/learning";

const { t } = useI18n();
const store = useCourseStore();
const skills = useSkillStore();

defineProps<{ courses: Course[] }>();

defineEmits<{ assign: [courseId: string]; edit: [course: Course] }>();

const icons: Record<CourseKind, string> = {
  course: "material-symbols:school-outline",
  video: "material-symbols:play-circle-outline",
  article: "material-symbols:article-outline",
  docs: "material-symbols:description-outline",
};

const openCount = (courseId: string) =>
  store.assignments.filter(
    (item) => item.courseId === courseId && item.status !== "done",
  ).length;
</script>
