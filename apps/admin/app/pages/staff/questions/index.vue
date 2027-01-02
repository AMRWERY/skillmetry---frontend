<template>
  <div class="sm-stagger space-y-5">
    <page-heading :title="t('questions.title')" :subtitle="t('questions.subtitle')">
      <VRefreshButton :refresh="reload" />
      <nuxt-link-locale to="/staff/questions/new" class="sm-btn sm-btn-primary">
        <Icon name="material-symbols:add" class="size-4" />
        {{ t("questions.add") }}
      </nuxt-link-locale>
    </page-heading>
    <skill-catalog-notice />
    <p v-if="store.failure" class="rounded-lg bg-danger/10 p-3 text-xs text-danger" role="alert">
      {{ t(authErrorKey(store.failure)) }}
    </p>

    <div class="sm-card flex flex-wrap items-center gap-3 p-4">
      <VSelect v-model="skill" :label="t('questions.columns.skills')" :options="skillOptions" />
      <VSelect v-model="difficulty" :label="t('questions.columns.difficulty')" :options="options('difficulties', difficulties)" />
      <VSelect v-model="type" :label="t('questions.columns.type')" :options="options('types', types)" />
      <VSelect v-model="status" :label="t('questions.columns.status')" :options="options('status', statuses)" />
      <search-field v-model="search" :label="t('questions.search')" class="sm:ms-auto" />
    </div>

    <VSkeletonTable :columns="6" :rows="8"  v-if="pending" />
    <template v-else>
      <VDataTable :columns="columns" :rows="rows" :empty="t('questions.empty')">
        <template #question="{ row }">
          <nuxt-link-locale :to="`/staff/questions/${row.id}`" class="block max-w-64 truncate font-semibold text-primary" dir="auto">
            {{ row.title }}
          </nuxt-link-locale>
          <span class="block max-w-64 truncate text-content-secondary" dir="auto">{{ row.prompt }}</span>
        </template>
        <template #type="{ row }">{{ t(`questions.types.${row.type}`) }}</template>
        <template #skills="{ row }"><bdi>{{ row.skills.map((item) => skills.nameOf(item.skillId)).join(", ") }}</bdi></template>
        <template #difficulty="{ row }">{{ t(`questions.difficulties.${row.difficulty}`) }}</template>
        <template #points="{ row }"><span class="sm-num">{{ row.points }}</span></template>
        <template #minutes="{ row }"><span class="sm-num">{{ row.minutes }}</span></template>
        <template #status="{ row }">
          <VBadge :tone="tones[row.status]">{{ t(`questions.status.${row.status}`) }}</VBadge>
        </template>
        <template #updated="{ row }">{{ formatDate(row.updatedOn, locale) }}</template>
        <template #actions="{ row }">
          <div class="flex justify-end gap-1">
            <button type="button" :class="iconButton" :title="t('common.preview')" :aria-label="t('common.preview')" @click="openPreview(row)">
              <Icon name="material-symbols:visibility-outline" class="size-4" />
            </button>
            <button type="button" :class="iconButton" :title="t('questions.copy')" :aria-label="t('questions.copy')" @click="copy(row.id)">
              <Icon name="material-symbols:content-copy-outline" class="size-4" />
            </button>
            <button v-if="row.status === 'published'" type="button" :class="iconButton" :title="t('questions.archive')" :aria-label="t('questions.archive')" @click="store.move(row.id, 'archived')">
              <Icon name="material-symbols:archive-outline" class="size-4" />
            </button>
          </div>
        </template>
      </VDataTable>
    </template>

    <VDialog v-model="previewing" :title="t('common.preview')">
      <div class="max-h-[60vh] overflow-y-auto">
        <question-preview v-if="preview" :question="preview" />
      </div>
      <template #actions>
        <button type="button" class="sm-btn sm-btn-secondary" @click="previewing = false">
          {{ t("common.close") }}
        </button>
      </template>
    </VDialog>
  </div>
</template>

<script lang="ts" setup>
import type {
  BankQuestion,
  Difficulty,
  QuestionPreview as Preview,
  QuestionStatus,
  QuestionType,
} from "@skillmetry/core/types/authoring";
import type { Tone } from "@skillmetry/ui/types/proficiency";

const { t, locale } = useI18n();
const localePath = useLocalePath();
const store = useQuestionStore();
const skills = useSkillStore();

const types: QuestionType[] = ["single", "multiple", "trueFalse", "codeOutput", "short", "debugging", "practical"];
const difficulties: Difficulty[] = ["easy", "medium", "hard"];
const statuses: QuestionStatus[] = ["draft", "inReview", "published", "archived"];
const tones: Record<QuestionStatus, Tone> = { draft: "neutral", inReview: "warning", published: "success", archived: "neutral" };
const iconButton = "sm-btn sm-btn-secondary min-h-7 px-2";

const skill = ref("all");
const difficulty = ref("all");
const type = ref("all");
const status = ref("all");
const search = ref("");

const all = computed(() => ({ value: "all", label: t("common.all") }));
const options = (group: string, values: string[]) => [
  all.value,
  ...values.map((value) => ({ value, label: t(`questions.${group}.${value}`) })),
];
const skillOptions = computed(() => [all.value, ...skills.skills.map((item) => ({ value: item.id, label: item.name }))]);

const columns = computed(() =>
  ["question", "type", "skills", "difficulty", "points", "minutes", "status", "updated", "actions"].map((key) => ({
    key,
    label: t(`questions.columns.${key}`),
  })),
);

const rows = computed(() => {
  const term = search.value.trim().toLowerCase();
  return store.questions.filter(
    (item) =>
      (skill.value === "all" || item.skills.some((entry) => entry.skillId === skill.value)) &&
      (difficulty.value === "all" || item.difficulty === difficulty.value) &&
      (type.value === "all" || item.type === type.value) &&
      (status.value === "all" || item.status === status.value) &&
      `${item.title} ${item.prompt}`.toLowerCase().includes(term),
  );
});

const previewing = ref(false);
const preview = ref<Preview>();
const openPreview = (question: BankQuestion) => {
  preview.value = toPreview(question);
  previewing.value = true;
};

const copy = async (id: string) => {
  const created = await store.copyAsDraft(id);
  if (created) await navigateTo(localePath(`/staff/questions/${created}`));
};

const { pending, reload } = useLoad(() => store.load());

definePageMeta({
  layout: "staff",
  crumbs: ["nav.questionBank"],
});

useSeoMeta({
  title: () => t("questions.title"),
  ogTitle: () => t("questions.title"),
  description: () => t("questions.subtitle"),
  ogDescription: () => t("questions.subtitle"),
});
</script>
