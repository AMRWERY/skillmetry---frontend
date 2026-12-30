<template>
  <div class="sm-stagger space-y-5">
    <div class="flex flex-wrap items-start justify-between gap-4">
      <div class="max-w-2xl">
        <h1 class="text-3xl font-bold">{{ t("courses.title") }}</h1>
        <p class="mt-1 text-[13px] text-content-secondary">
          {{ t("courses.subtitle") }}
        </p>
      </div>
      <button type="button" class="sm-btn sm-btn-primary" @click="edit()">
        <Icon name="material-symbols:add" class="size-4" />
        {{ t("courses.add") }}
      </button>
    </div>

    <div class="sm-card flex flex-wrap gap-3 p-4">
      <VSelect
        v-model="skill"
        :label="t('courses.form.skill')"
        :options="skillOptions"
      />
      <VSelect
        v-model="kind"
        :label="t('courses.form.kind')"
        :options="kindOptions"
      />
    </div>

    <div>
      <course-library :courses="rows" @assign="assign" @edit="edit" />
    </div>

    <course-form-dialog v-model="editing" :course="current" />
    <assign-dialog v-model="assigning" :course-ids="assignIds" />
  </div>
</template>

<script lang="ts" setup>
import type { Course, CourseKind } from "@skillmetry/core/types/learning";

const { t } = useI18n();
const store = useCourseStore();

const skill = ref("all");
const kind = ref("all");

const kinds: CourseKind[] = ["course", "video", "article", "docs"];

const skillOptions = computed(() => [
  { value: "all", label: t("common.all") },
  ...skillIds.map((value) => ({ value, label: skillNames[value] })),
]);
const kindOptions = computed(() => [
  { value: "all", label: t("common.all") },
  ...kinds.map((value) => ({ value, label: t(`learning.kind.${value}`) })),
]);

const rows = computed(() =>
  store.courses.filter(
    (course) =>
      (skill.value === "all" || course.skill === skill.value) &&
      (kind.value === "all" || course.kind === kind.value),
  ),
);

const editing = ref(false);
const current = ref<Course>();
const edit = (course?: Course) => {
  current.value = course;
  editing.value = true;
};

const assigning = ref(false);
const assignIds = ref<string[]>([]);
const assign = (courseId: string) => {
  assignIds.value = [courseId];
  assigning.value = true;
};

definePageMeta({ layout: "staff", crumbs: ["nav.courses"] });

useSeoMeta({
  title: () => t("courses.title"),
  ogTitle: () => t("courses.title"),
  description: () => t("courses.subtitle"),
  ogDescription: () => t("courses.subtitle"),
});
</script>
