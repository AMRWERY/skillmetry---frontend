<template>
  <VDialog v-model="open" :title="skill ? t('skills.edit') : t('skills.add')">
    <form id="skill-form" class="grid max-h-[60vh] gap-3 overflow-y-auto p-1" novalidate @submit.prevent="submit">
      <label class="grid gap-1 text-xs font-semibold">
        {{ t("skills.form.name") }}
        <input v-model="form.name" class="sm-input" dir="auto" maxlength="80" />
      </label>
      <label class="grid gap-1 text-xs font-semibold">
        {{ t("skills.form.category") }}
        <select v-model="form.category" class="sm-input">
          <option v-for="value in categories" :key="value" :value="value">
            {{ t(`skills.categories.${value}`) }}
          </option>
        </select>
      </label>
      <label class="grid gap-1 text-xs font-semibold">
        {{ t("skills.form.description") }}
        <textarea v-model="form.description" rows="2" maxlength="300" dir="auto" class="sm-input" />
      </label>
      <label class="flex items-center gap-2 text-xs font-semibold">
        <input v-model="form.required" type="checkbox" /> {{ t("skills.required") }}
      </label>
      <label class="flex items-center gap-2 text-xs font-semibold">
        <input v-model="form.active" type="checkbox" /> {{ t("skills.active") }}
      </label>
      <div class="grid grid-cols-3 gap-2">
        <label v-for="key in numbers" :key="key" class="grid content-between gap-1 text-xs font-semibold">
          {{ t(`skills.form.${key}`) }}
          <input v-model.number="form[key]" type="number" min="0" max="100" class="sm-input w-full" />
        </label>
      </div>
      <fieldset class="grid gap-1 rounded-lg border border-border p-2">
        <legend class="px-1 text-xs font-semibold">{{ t("skills.form.prerequisites") }}</legend>
        <div class="max-h-32 overflow-y-auto">
          <label v-for="other in others" :key="other.id" class="flex items-center gap-2 py-0.5 text-xs">
            <input v-model="form.prerequisiteIds" type="checkbox" :value="other.id" />
            <bdi>{{ other.name }}</bdi>
          </label>
        </div>
      </fieldset>
      <issue-list :messages="issues.map((issue) => t(`skills.issues.${issue}`))" />
    </form>
    <template #actions>
      <button type="button" class="sm-btn sm-btn-secondary" @click="open = false">
        {{ t("common.cancel") }}
      </button>
      <button type="submit" form="skill-form" class="sm-btn sm-btn-primary">
        {{ t("common.save") }}
      </button>
    </template>
  </VDialog>
</template>

<script lang="ts" setup>
import type { CatalogSkill, SkillCategory, SkillIssue } from "@skillmetry/core/types/authoring";

const { t } = useI18n();
const store = useSkillStore();
const { show } = useToastStore();

const props = defineProps<{ skill?: CatalogSkill; categories: SkillCategory[] }>();

const open = defineModel<boolean>({ required: true });

const numbers = ["theoryWeight", "practicalWeight", "minCoverage"] as const;

const blank = (): CatalogSkill => ({
  id: `sk-${Date.now()}`,
  name: "",
  category: "webFoundations",
  description: "",
  required: true,
  prerequisiteIds: [],
  theoryWeight: 40,
  practicalWeight: 60,
  minCoverage: 70,
  active: true,
});

const form = ref(blank());
const issues = ref<SkillIssue[]>([]);
const others = computed(() => store.skills.filter((item) => item.id !== form.value.id));

watch(open, (value) => {
  if (!value) return;
  issues.value = [];
  form.value = props.skill
    ? { ...props.skill, prerequisiteIds: [...props.skill.prerequisiteIds] }
    : blank();
});

const submit = () => {
  issues.value = skillIssues(form.value, store.skills);
  if (issues.value.length || !store.save(form.value)) return;
  open.value = false;
  show(t("common.saved"));
};
</script>
