<template>
  <VDialog v-model="open" :title="t('assessments.addQuestions')">
    <search-field v-model="search" :label="t('questions.search')" />
    <VEmptyState v-if="!rows.length" icon="material-symbols:quiz-outline" compact :message="t('assessments.noQuestions')" />
    <ul v-else class="mt-3 max-h-[45vh] space-y-1 overflow-y-auto">
      <li v-for="question in rows" :key="question.id">
        <label class="flex items-start gap-2 rounded-lg p-2 text-xs hover:bg-surface-hover">
          <input v-model="picked" type="checkbox" :value="question.id" />
          <span class="min-w-0">
            <span class="block font-semibold text-content" dir="auto">{{ question.title }}</span>
            <span>{{ t(`questions.types.${question.type}`) }} · {{ t("questions.points", { n: question.points }) }}</span>
          </span>
        </label>
      </li>
    </ul>
    <template #actions>
      <button type="button" class="sm-btn sm-btn-secondary" @click="open = false">{{ t("common.cancel") }}</button>
      <button type="button" class="sm-btn sm-btn-primary" :disabled="!picked.length" @click="confirm">
        {{ t("common.add") }}
      </button>
    </template>
  </VDialog>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const store = useQuestionStore();

const props = defineProps<{ used: string[] }>();
const emit = defineEmits<{ add: [ids: string[]] }>();

const open = defineModel<boolean>({ required: true });

const search = ref("");
const picked = ref<string[]>([]);

watch(open, () => {
  search.value = "";
  picked.value = [];
});

const rows = computed(() =>
  store.questions.filter(
    (question) =>
      question.status === "published" &&
      !props.used.includes(question.id) &&
      question.title.toLowerCase().includes(search.value.trim().toLowerCase()),
  ),
);

const confirm = () => {
  emit("add", [...picked.value]);
  open.value = false;
};
</script>
