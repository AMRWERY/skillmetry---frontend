<template>
  <div v-if="task" class="mx-auto max-w-4xl px-4 py-8 sm:px-6">
    <nuxt-link-locale to="/home" class="text-xs font-semibold text-primary">{{ t("runner.backHome") }}</nuxt-link-locale>
    <page-heading class="mt-4" :title="task.title" :lead="task.brief">
      <VBadge :tone="submission ? 'info' : 'warning'">
        {{ submission ? t("task.awaiting") : t("task.due", { date: formatDate(task.dueOn, locale) }) }}
      </VBadge>
    </page-heading>

    <div class="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
      <section class="sm-card h-fit p-5">
        <h2 class="text-sm font-bold">{{ t("task.requirements") }}</h2>
        <ul class="mt-3 grid gap-2 text-sm">
          <li v-for="requirement in task.requirements" :key="requirement" class="flex items-start gap-2">
            <Icon name="material-symbols:check-circle-outline" class="mt-0.5 size-4 shrink-0 text-primary" />
            <span dir="auto">{{ requirement }}</span>
          </li>
        </ul>
      </section>

      <section v-if="submission" class="sm-card motion-slide-up h-fit p-5">
        <h2 class="text-sm font-bold">{{ t("task.submitted", { date: formatDate(submission.submittedOn, locale) }) }}</h2>
        <dl class="mt-3 grid gap-3 text-sm">
          <div>
            <dt class="text-xs text-content-secondary">{{ t("task.repository") }}</dt>
            <dd class="break-all" dir="ltr">{{ submission.repositoryUrl }}</dd>
          </div>
          <div v-if="submission.previewUrl">
            <dt class="text-xs text-content-secondary">{{ t("task.preview") }}</dt>
            <dd class="break-all" dir="ltr">{{ submission.previewUrl }}</dd>
          </div>
          <div v-if="submission.notes">
            <dt class="text-xs text-content-secondary">{{ t("task.notes") }}</dt>
            <dd class="whitespace-pre-line" dir="auto">{{ submission.notes }}</dd>
          </div>
        </dl>
      </section>

      <form v-else class="sm-card grid gap-4 p-5" novalidate @submit="onSubmit">
        <label class="grid gap-1.5 text-xs font-semibold">
          {{ t("task.repository") }}
          <input v-model="repositoryUrl" type="url" dir="ltr" class="sm-input" placeholder="https://github.com/you/project" :aria-invalid="!!errors.repositoryUrl" />
          <span v-if="errors.repositoryUrl" class="text-danger" role="alert">{{ errors.repositoryUrl }}</span>
        </label>
        <label class="grid gap-1.5 text-xs font-semibold">
          {{ t("task.preview") }}
          <input v-model="previewUrl" type="url" dir="ltr" class="sm-input" placeholder="https://" :aria-invalid="!!errors.previewUrl" />
          <span v-if="errors.previewUrl" class="text-danger" role="alert">{{ errors.previewUrl }}</span>
        </label>
        <label class="grid gap-1.5 text-xs font-semibold">
          {{ t("task.notes") }}
          <textarea v-model="notes" rows="4" maxlength="500" dir="auto" class="sm-input" />
        </label>
        <button type="submit" class="sm-btn sm-btn-primary min-h-11 text-sm">
          <Icon name="material-symbols:upload" class="sm-arrow-up size-4" />{{ t("task.submit") }}
        </button>
      </form>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { tasks } from "~/mocks/portal.mock";

const { t, locale } = useI18n();
const route = useRoute();
const store = useTaskStore();

definePageMeta({ middleware: "trainee" });

const task = tasks.find((item) => item.id === route.params.id);
if (!task) throw createError({ statusCode: 404, fatal: true });

const retests = useRetestStore();
const key = computed(() => retests.keyFor(task.id));
const submission = computed(() => store.get(key.value));

const { handleSubmit, errors, defineField } = useForm<{ repositoryUrl: string; previewUrl: string; notes: string }>({
  validationSchema: {
    repositoryUrl: (value: string) => isWebUrl(value ?? "") || t("task.urlError"),
    previewUrl: (value: string) => !value || isWebUrl(value) || t("task.urlError"),
  },
});
const [repositoryUrl] = defineField("repositoryUrl");
const [previewUrl] = defineField("previewUrl");
const [notes] = defineField("notes");

const onSubmit = handleSubmit((values) =>
  store.submit(key.value, { repositoryUrl: values.repositoryUrl, previewUrl: values.previewUrl ?? "", notes: values.notes ?? "" }),
);

useSeoMeta({
  title: task.title,
  ogTitle: task.title,
  description: () => t("task.description"),
  ogDescription: () => t("task.description"),
});
</script>
