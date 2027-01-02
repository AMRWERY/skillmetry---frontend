<template>
  <VNotFound
    v-if="!isNew && !saved"
    to="/staff/questions"
    :message="t('questions.notFound')"
    :link-label="t('nav.questionBank')"
  />
  <div v-else class="space-y-5">
    <page-heading :title="t(isNew ? 'questions.add' : 'questions.editorTitle')" :subtitle="t('questions.editorSubtitle')">
      <VBadge :tone="locked ? 'success' : 'neutral'">{{ t(`questions.status.${saved?.status ?? "draft"}`) }}</VBadge>
    </page-heading>
    <skill-catalog-notice />
    <p v-if="store.failure" class="rounded-lg bg-danger/10 p-3 text-xs text-danger" role="alert">
      {{ t(authErrorKey(store.failure)) }}
    </p>
    <p v-if="locked" class="rounded-lg bg-info/15 p-3 text-xs">{{ t("questions.locked") }}</p>

    <fieldset class="grid gap-5 lg:grid-cols-[1fr_20rem]" :disabled="locked">
      <div class="sm-card grid content-start gap-4 p-4">
        <label class="grid gap-1 text-xs font-semibold">
          {{ t("questions.form.title") }}
          <input v-model="form.title" class="sm-input" dir="auto" maxlength="120" />
        </label>
        <label class="grid gap-1 text-xs font-semibold">
          {{ t("questions.form.prompt") }}
          <textarea v-model="form.prompt" rows="4" dir="auto" class="sm-input" />
        </label>
        <div class="grid gap-1 text-xs font-semibold">
          <label class="flex items-center justify-between gap-2">
            {{ t("questions.form.code") }}
            <select v-model="form.codeLanguage" class="sm-input" dir="ltr">
              <option v-for="value in languages" :key="value" :value="value">{{ value }}</option>
            </select>
          </label>
          <textarea v-model="form.code" rows="5" dir="ltr" spellcheck="false" class="sm-input font-mono" :aria-label="t('questions.form.code')" />
        </div>
        <question-options v-if="hasOptions" v-model="form.options" :fixed="form.type === 'trueFalse'" />
        <template v-if="form.type === 'practical'">
          <line-list-field v-model="form.requirements" :label="t('questions.form.requirements')" />
          <line-list-field v-model="form.criteria" :label="t('questions.form.criteria')" />
        </template>
        <answer-key-panel v-else v-model="form" />
      </div>

      <div class="sm-card grid content-start gap-4 p-4">
        <label class="grid gap-1 text-xs font-semibold">
          {{ t("questions.columns.type") }}
          <select :value="form.type" class="sm-input" @change="changeType">
            <option v-for="value in types" :key="value" :value="value">{{ t(`questions.types.${value}`) }}</option>
          </select>
        </label>
        <label class="grid gap-1 text-xs font-semibold">
          {{ t("questions.columns.difficulty") }}
          <select v-model="form.difficulty" class="sm-input">
            <option v-for="value in difficulties" :key="value" :value="value">{{ t(`questions.difficulties.${value}`) }}</option>
          </select>
        </label>
        <div class="grid grid-cols-2 gap-2">
          <label class="grid gap-1 text-xs font-semibold">
            {{ t("questions.columns.points") }}
            <input v-model.number="form.points" type="number" min="1" class="sm-input w-full" />
          </label>
          <label class="grid gap-1 text-xs font-semibold">
            {{ t("questions.columns.minutes") }}
            <input v-model.number="form.minutes" type="number" min="1" class="sm-input w-full" />
          </label>
        </div>
        <label class="grid gap-1 text-xs font-semibold">
          {{ t("questions.form.tags") }}
          <input v-model="tags" class="sm-input" dir="auto" />
        </label>
        <question-skills v-model="form.skills" />
      </div>
    </fieldset>

    <issue-list :messages="issues.map((issue) => t(`questions.issues.${issue}`))" />

    <div class="sm-card flex flex-wrap justify-end gap-2 p-4">
      <button type="button" class="sm-btn sm-btn-secondary me-auto" @click="previewing = true">
        {{ t("common.preview") }}
      </button>
      <template v-if="locked">
        <button type="button" class="sm-btn sm-btn-primary" @click="run('copy', copy)" :disabled="!!busy"><VLoadingSpinner v-if="busy === 'copy'" />{{ busy === 'copy' ? t("busy.copying") : t("questions.copy") }}</button>
        <button v-if="saved?.status === 'published'" type="button" class="sm-btn sm-btn-secondary" @click="run('archive', archive)" :disabled="!!busy"><VLoadingSpinner v-if="busy === 'archive'" />
          {{ busy === 'archive' ? t("busy.archiving") : t("questions.archive") }}
        </button>
      </template>
      <template v-else>
        <button type="button" class="sm-btn sm-btn-secondary" @click="run('save', () => submit())" :disabled="!!busy"><VLoadingSpinner v-if="busy === 'save'" />{{ busy === 'save' ? t("busy.saving") : t("questions.saveDraft") }}</button>
        <button v-if="saved?.status !== 'inReview'" type="button" class="sm-btn sm-btn-secondary" @click="run('inReview', () => submit('inReview'))" :disabled="!!busy"><VLoadingSpinner v-if="busy === 'inReview'" />
          {{ busy === 'inReview' ? t("busy.submitting") : t("questions.submit") }}
        </button>
        <button v-else type="button" class="sm-btn sm-btn-secondary" @click="run('draft', () => submit('draft'))" :disabled="!!busy"><VLoadingSpinner v-if="busy === 'draft'" />
          {{ busy === 'draft' ? t("busy.returning") : t("questions.returnDraft") }}
        </button>
        <button type="button" class="sm-btn sm-btn-primary" @click="run('publish', () => submit('published'))" :disabled="!!busy"><VLoadingSpinner v-if="busy === 'publish'" />{{ busy === 'publish' ? t("busy.publishing") : t("common.publish") }}</button>
      </template>
    </div>

    <VDialog v-model="previewing" :title="t('common.preview')">
      <div class="max-h-[60vh] overflow-y-auto"><question-preview :question="toPreview(form)" /></div>
      <template #actions>
        <button type="button" class="sm-btn sm-btn-secondary" @click="previewing = false">{{ t("common.close") }}</button>
      </template>
    </VDialog>
  </div>
</template>

<script lang="ts" setup>
import type {
  BankQuestion,
  CodeLanguage,
  Difficulty,
  QuestionIssue,
  QuestionStatus,
  QuestionType,
} from "@skillmetry/core/types/authoring";

const { t } = useI18n();
const route = useRoute();
const localePath = useLocalePath();
const store = useQuestionStore();
const { show } = useToastStore();

const types: QuestionType[] = ["single", "multiple", "trueFalse", "codeOutput", "short", "debugging", "practical"];
const difficulties: Difficulty[] = ["easy", "medium", "hard"];
const languages: CodeLanguage[] = ["vue", "ts", "js", "css", "html"];

const id = String(route.params.id);
const isNew = id === "new";
const saved = computed(() => store.find(form.value.id));
const locked = computed(() => ["published", "archived"].includes(saved.value?.status ?? ""));

const blank = (): BankQuestion => ({
  id: "",
  title: "",
  prompt: "",
  type: "single",
  code: "",
  codeLanguage: "ts",
  options: [
    { id: "o1", text: "" },
    { id: "o2", text: "" },
  ],
  skills: [],
  difficulty: "medium",
  points: 10,
  minutes: 3,
  tags: [],
  explanation: "",
  answer: [],
  requirements: [],
  criteria: [],
  status: "draft",
  updatedOn: todayIso(),
});

const existing = store.find(id);
const form = ref<BankQuestion>(existing ? JSON.parse(JSON.stringify(existing)) : blank());
const tags = ref(form.value.tags.join(", "));
const issues = ref<QuestionIssue[]>([]);
const previewing = ref(false);
const saving = ref(false);
const { busy, run } = useBusy();

const hasOptions = computed(() => ["single", "multiple", "trueFalse"].includes(form.value.type));

// A new type invalidates the old options and answer.
const changeType = (event: Event) => {
  const type = (event.target as HTMLSelectElement).value as QuestionType;
  const texts = type === "trueFalse" ? ["True", "False"] : type === "single" || type === "multiple" ? ["", ""] : [];
  form.value.type = type;
  form.value.options = texts.map((text, index) => ({ id: `o${index + 1}`, text }));
  form.value.answer = [];
};

const submit = async (status?: QuestionStatus) => {
  form.value.tags = tags.value.split(",").map((tag) => tag.trim()).filter(Boolean);
  const target = status ?? saved.value?.status ?? "draft";
  issues.value = saveIssues(form.value, target);
  if (issues.value.length || saving.value) return;
  saving.value = true;
  const result = await atLeast(store.saveDraft(form.value, target));
  saving.value = false;
  if (!result.ok) return show(t(authErrorKey(result.code)));
  form.value.id = result.id!;
  form.value.status = target;
  show(t("common.saved"));
  if (isNew) await navigateTo(localePath(`/staff/questions/${result.id}`), { replace: true });
};

// Removing a ticked option must not leave a hidden answer behind.
watch(
  () => form.value.options.map((option) => option.id).join(),
  () => {
    if (hasOptions.value) form.value.answer = pruneAnswer(form.value.answer, form.value.options);
  },
);

const copy = async () => {
  const created = await atLeast(store.copyAsDraft(form.value.id));
  if (created) await navigateTo(localePath(`/staff/questions/${created}`));
};
const archive = () => atLeast(store.move(form.value.id, "archived"));

definePageMeta({
  layout: "staff",
  crumbs: ["nav.questionBank"],
  key: (route) => String(route.params.id),
  // Loaded before the page copies the question into its form.
  middleware: async () => {
    const redirect = useSignInRedirect();
    await useQuestionStore().load();
    return redirect();
  },
});

useSeoMeta({
  title: () => t("questions.editorTitle"),
  ogTitle: () => t("questions.editorTitle"),
  description: () => t("questions.editorSubtitle"),
  ogDescription: () => t("questions.editorSubtitle"),
});
</script>
