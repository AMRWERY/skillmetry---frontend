<template>
  <div class="sm-stagger space-y-5">
    <div class="flex flex-wrap items-start justify-between gap-4">
      <div class="max-w-2xl">
        <h1 class="text-3xl font-bold">{{ t("courses.title") }}</h1>
        <p class="mt-1 text-[13px] text-content-secondary">
          {{ t("courses.subtitle") }}
        </p>
      </div>
      <div class="flex flex-wrap gap-2">
        <VRefreshButton :refresh="refresh" />
        <button type="button" class="sm-btn sm-btn-primary" @click="edit()">
          <Icon name="material-symbols:add" class="size-4" />
          {{ t("courses.add") }}
        </button>
      </div>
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

    <p v-if="store.failure" class="sm-card p-5 text-sm text-danger" role="alert">
      {{ t(authErrorKey(store.failure)) }}
    </p>
    <VSkeletonCards class="sm:grid-cols-2 xl:grid-cols-3" :count="6" :lines="3" action v-if="pending && !store.failure" />
    <template v-else>
      <div v-if="!store.failure">
        <course-library :courses="rows" @assign="assign" @edit="edit" />
      </div>
    </template>

    <course-form-dialog v-model="editing" :course="current" />
    <assign-dialog v-model="assigning" :course-ids="assignIds" />
  </div>
</template>

<script lang="ts" setup>
import type { Course, CourseKind } from "@skillmetry/core/types/learning";

const { t } = useI18n();
const store = useCourseStore();
const skillStore = useSkillStore();

const skill = ref("all");
const kind = ref("all");

const kinds: CourseKind[] = ["course", "video", "article", "docs"];

const skillOptions = computed(() => [
  { value: "all", label: t("common.all") },
  ...skillStore.skills.map((item) => ({ value: item.id, label: item.name })),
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

const refresh = () => Promise.all([store.load(), useSkillStore().load()]);
const pending = useLoad(refresh);

definePageMeta({
  layout: "staff",
  crumbs: ["nav.courses"],
});

useSeoMeta({
  title: () => t("courses.title"),
  ogTitle: () => t("courses.title"),
  description: () => t("courses.subtitle"),
  ogDescription: () => t("courses.subtitle"),
});
</script>
