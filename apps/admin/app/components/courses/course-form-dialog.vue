<template>
  <VDialog
    v-model="open"
    :title="course ? t('courses.edit') : t('courses.add')"
  >
    <form
      id="course-form"
      class="grid max-h-[60vh] gap-3 overflow-y-auto p-1"
      novalidate
      @submit="onSubmit"
    >
      <label class="grid gap-1 text-xs font-semibold">
        {{ t("courses.form.title") }}
        <input v-model="title" class="sm-input" dir="auto" maxlength="120" />
        <span v-if="errors.title" class="text-danger" role="alert">{{
          errors.title
        }}</span>
      </label>
      <label class="grid gap-1 text-xs font-semibold">
        {{ t("courses.form.url") }}
        <input
          v-model="url"
          type="url"
          class="sm-input"
          dir="ltr"
          placeholder="https://"
        />
        <span v-if="errors.url" class="text-danger" role="alert">{{
          errors.url
        }}</span>
      </label>
      <div class="grid grid-cols-2 gap-3">
        <label class="grid gap-1 text-xs font-semibold">
          {{ t("courses.form.kind") }}
          <select v-model="kind" class="sm-input">
            <option v-for="value in kinds" :key="value" :value="value">
              {{ t(`learning.kind.${value}`) }}
            </option>
          </select>
        </label>
        <label class="grid gap-1 text-xs font-semibold">
          {{ t("courses.form.minutes") }}
          <input v-model="minutes" type="number" min="1" class="sm-input" />
          <span v-if="errors.minutes" class="text-danger" role="alert">{{
            errors.minutes
          }}</span>
        </label>
      </div>
      <label class="grid gap-1 text-xs font-semibold">
        {{ t("courses.form.skill") }}
        <select v-model="skill" class="sm-input" dir="ltr">
          <option v-for="item in skills.skills" :key="item.id" :value="item.id">
            {{ item.name }}
          </option>
        </select>
      </label>
      <label class="grid gap-1 text-xs font-semibold">
        {{ t("courses.form.description") }}
        <textarea
          v-model="description"
          rows="3"
          maxlength="300"
          dir="auto"
          class="sm-input"
        />
      </label>
    </form>
    <template #actions>
      <button
        type="button"
        class="sm-btn sm-btn-secondary"
        @click="open = false"
      >
        {{ t("common.cancel") }}
      </button>
      <button type="submit" form="course-form" class="sm-btn sm-btn-primary" :disabled="!!busy"><VLoadingSpinner v-if="busy" />
        {{ busy ? t("busy.saving") : t("common.save") }}
      </button>
    </template>
  </VDialog>
</template>

<script lang="ts" setup>
import type { Course, CourseKind, SkillId } from "@skillmetry/core/types/learning";

const { t } = useI18n();
const store = useCourseStore();
const skills = useSkillStore();
const { busy, run } = useBusy();
const { show } = useToastStore();

const props = defineProps<{ course?: Course }>();

const open = defineModel<boolean>({ required: true });

const kinds: CourseKind[] = ["course", "video", "article", "docs"];

const { handleSubmit, errors, defineField, resetForm } = useForm<{
  title: string;
  url: string;
  kind: CourseKind;
  skill: SkillId;
  minutes: number;
  description: string;
}>({
  validationSchema: {
    title: (value: string) =>
      !!value?.trim() || t("courses.form.titleError"),
    url: (value: string) =>
      isWebUrl(value?.trim() ?? "") || t("courses.form.urlError"),
    minutes: (value: number) =>
      Number(value) > 0 || t("courses.form.minutesError"),
  },
});
const [title] = defineField("title");
const [url] = defineField("url");
const [kind] = defineField("kind");
const [skill] = defineField("skill");
const [minutes] = defineField("minutes");
const [description] = defineField("description");

watch(open, (value) => {
  if (!value) return;
  const course = props.course;
  resetForm({
    values: {
      title: course?.title ?? "",
      url: course?.url ?? "",
      kind: course?.kind ?? "course",
      skill: course?.skill ?? "composition",
      minutes: course?.minutes ?? 30,
      description: course?.description ?? "",
    },
  });
});

const onSubmit = handleSubmit((values) => run("save", async () => {
  const result = await atLeast(store.save({
    ...values,
    minutes: Number(values.minutes),
    description: values.description ?? "",
    id: props.course?.id,
  }));
  if (!result.ok) return show(t(authErrorKey(result.code)));
  open.value = false;
  show(t("courses.saved"));
}));
</script>
