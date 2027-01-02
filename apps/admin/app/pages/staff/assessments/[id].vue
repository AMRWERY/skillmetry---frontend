<template>
  <VNotFound
    v-if="!doc || !content"
    to="/staff/assessments"
    :message="t('assessments.notFound')"
    :link-label="t('nav.assessmentBuilder')"
  />
  <div v-else class="space-y-5">
    <page-heading :title="content.name || t('common.untitled')" :subtitle="t('assessments.builderSubtitle')">
      <button type="button" class="sm-btn sm-btn-secondary" @click="previewing = true">{{ t("common.preview") }}</button>
      <button v-if="!locked" type="button" class="sm-btn sm-btn-primary" :disabled="store.publishing" @click="publish"><VLoadingSpinner v-if="store.publishing" />{{ store.publishing ? t("busy.publishing") : t("common.publish") }}</button>
      <button v-else-if="latest(doc).publishedOn" type="button" class="sm-btn sm-btn-primary" @click="run('draft', startDraft)" :disabled="!!busy"><VLoadingSpinner v-if="busy" />
        {{ busy ? t("busy.creating") : t("versions.newDraft") }}
      </button>
    </page-heading>
    <skill-catalog-notice />
    <p v-if="store.failure" class="rounded-lg bg-danger/10 p-3 text-xs text-danger" role="alert">
      {{ t(authErrorKey(store.failure)) }}
    </p>
    <p v-if="locked" class="rounded-lg bg-info/15 p-3 text-xs">{{ t("versions.locked") }}</p>
    <issue-list :messages="issues.map((issue) => t(`assessments.issues.${issue}`))" />

    <div class="grid gap-5 lg:grid-cols-[1fr_20rem]">
      <fieldset class="grid min-w-0 content-start gap-4" :disabled="locked || store.publishing">
        <div class="sm-card grid gap-3 p-4 sm:grid-cols-[1fr_9rem]">
          <label class="grid gap-1 text-xs font-semibold">
            {{ t("assessments.form.name") }}
            <input v-model="content.name" class="sm-input" dir="auto" maxlength="100" />
          </label>
          <label class="grid gap-1 text-xs font-semibold">
            {{ t("assessments.form.timeLimit") }}
            <input v-model.number="content.timeLimit" type="number" min="1" max="10000" class="sm-input w-full" />
            <span v-if="!isPositive(content.timeLimit)" class="text-danger" role="alert">{{ t("assessments.issues.timeLimit") }}</span>
          </label>
          <label class="flex items-center gap-2 text-xs font-semibold">
            <input v-model="content.randomise" type="checkbox" /> {{ t("assessments.form.randomise") }}
          </label>
        </div>

        <p v-if="!content.sections.length" class="sm-card p-8 text-center text-sm text-content-secondary">
          {{ t("assessments.noSections") }}
        </p>
        <section v-for="(section, index) in content.sections" :key="section.id" class="sm-card grid gap-3 p-4">
          <div class="flex flex-wrap items-center gap-2">
            <input v-model="section.title" maxlength="100" class="sm-input min-w-0 flex-1 font-bold" dir="auto" :aria-label="t('assessments.form.sectionTitle')" />
            <reorder-buttons
              :index="index"
              :count="content.sections.length"
              @move="content.sections = moveItem(content.sections, index, $event)"
              @remove="content.sections.splice(index, 1)"
            />
          </div>
          <textarea v-model="section.instructions" maxlength="1000" rows="2" dir="auto" class="sm-input" :placeholder="t('assessments.form.instructions')" :aria-label="t('assessments.form.instructions')" />
          <ol class="divide-y divide-border">
            <li v-for="(questionId, position) in section.questionIds" :key="questionId" class="flex flex-wrap items-center gap-2 py-2 text-xs">
              <span class="min-w-0 flex-1 basis-40 font-semibold" dir="auto">{{ questions.find(questionId)?.title ?? questionId }}</span>
              <VBadge v-if="questions.find(questionId)?.status !== 'published' && !locked" tone="danger">{{
                t("assessments.notPublished")
              }}</VBadge>
              <reorder-buttons
                :index="position"
                :count="section.questionIds.length"
                @move="section.questionIds = moveItem(section.questionIds, position, $event)"
                @remove="section.questionIds.splice(position, 1)"
              />
            </li>
          </ol>
          <button type="button" class="sm-btn sm-btn-secondary justify-self-start" @click="pickFor(section.id)">
            <Icon name="material-symbols:add" class="size-4" />
            {{ t("assessments.addQuestions") }}
          </button>
        </section>
        <button type="button" class="sm-btn sm-btn-secondary justify-self-start" @click="addSection">
          {{ t("assessments.addSection") }}
        </button>
      </fieldset>

      <div class="grid content-start gap-4">
        <assessment-summary :content="content" />
        <version-history v-model="shown" :versions="doc.versions" />
      </div>
    </div>

    <question-picker-dialog v-model="picking" :used="used" @add="addQuestions" />

    <VDialog v-model="previewing" :title="t('common.preview')">
      <div class="max-h-[60vh] space-y-4 overflow-y-auto">
        <p>{{ t("learning.minutes", { n: content.timeLimit }) }}</p>
        <section v-for="section in content.sections" :key="section.id" class="space-y-3">
          <h3 class="font-bold text-content" dir="auto">{{ section.title }}</h3>
          <p v-if="section.instructions" class="text-xs" dir="auto">{{ section.instructions }}</p>
          <question-preview
            v-for="question in previewOf(section.questionIds)"
            :key="question.id"
            :question="question"
            class="rounded-lg border border-border p-3"
          />
        </section>
      </div>
      <template #actions>
        <button type="button" class="sm-btn sm-btn-secondary" @click="previewing = false">{{ t("common.close") }}</button>
      </template>
    </VDialog>
  </div>
</template>

<script lang="ts" setup>
import type { AssessmentContent, AssessmentIssue } from "@skillmetry/core/types/authoring";

const { t } = useI18n();
const route = useRoute();
const store = useAssessmentStore();
const questions = useQuestionStore();
const { show } = useToastStore();

const id = String(route.params.id);
const doc = computed(() => store.find(id));
const { busy, run } = useBusy();

const shown = ref(doc.value ? latest(doc.value).number : 0);
const content = ref<AssessmentContent>();
const issues = ref<AssessmentIssue[]>([]);

const version = computed(() => doc.value?.versions.find((item) => item.number === shown.value));
const locked = computed(() => !!version.value?.publishedOn);

// The page edits a copy; the store only accepts it while the version is a draft.
const load = () => {
  content.value = version.value && JSON.parse(JSON.stringify(version.value.content));
  issues.value = [];
};
watch(shown, load, { immediate: true });
watch(content, (value) => value && !locked.value && store.saveContent(id, value), { deep: true });

const used = computed(() => content.value?.sections.flatMap((section) => section.questionIds) ?? []);

const addSection = () =>
  content.value?.sections.push({ id: `s-${Date.now()}`, title: t("assessments.newSection"), instructions: "", questionIds: [] });

const picking = ref(false);
const target = ref("");
const pickFor = (sectionId: string) => {
  target.value = sectionId;
  picking.value = true;
};
const addQuestions = (ids: string[]) => {
  content.value?.sections
    .find((section) => section.id === target.value)
    ?.questionIds.push(...ids.filter((item) => !used.value.includes(item)));
};

const previewing = ref(false);
const previewOf = (ids: string[]) =>
  ids.flatMap((questionId) => {
    const question = questions.find(questionId);
    return question ? [toPreview(question)] : [];
  });

const publish = async () => {
  if (!content.value) return;
  issues.value = assessmentIssues(content.value, questions.questions);
  if (issues.value.length || !(await store.publish(id))) return;
  load();
  show(t("versions.publishedToast"));
};

const startDraft = async () => {
  await atLeast(store.startDraft(id));
  shown.value = latest(doc.value!).number;
};

onBeforeUnmount(() => void store.endEdit(id));

// A refresh or closed tab skips unmounting: save now, and ask before losing anything.
useEventListener("beforeunload", (event: BeforeUnloadEvent) => {
  if (!store.hasUnsaved()) return;
  void store.flush();
  event.preventDefault();
});

definePageMeta({
  layout: "staff",
  crumbs: ["nav.assessmentBuilder"],
  key: (route) => route.path,
  // Loaded before the page copies the version into its form.
  middleware: async () => {
    const redirect = useSignInRedirect();
    const assessments = useAssessmentStore();
    await useQuestionStore().load();
    await assessments.load();
    return redirect();
  },
});

useSeoMeta({
  title: () => content.value?.name || t("assessments.title"),
  ogTitle: () => content.value?.name || t("assessments.title"),
  description: () => t("assessments.builderSubtitle"),
  ogDescription: () => t("assessments.builderSubtitle"),
});
</script>
