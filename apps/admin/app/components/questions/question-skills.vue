<template>
  <fieldset class="grid gap-2">
    <legend class="mb-1 text-xs font-semibold">{{ t("questions.form.skills") }}</legend>
    <div v-for="(item, index) in rows" :key="index" class="flex gap-2">
      <select v-model="item.skillId" class="sm-input min-w-0 flex-1" :aria-label="t('questions.columns.skills')">
        <option v-for="skill in store.skills" :key="skill.id" :value="skill.id">{{ skill.name }}</option>
      </select>
      <input v-model.number="item.weight" type="number" min="1" class="sm-input w-20" :aria-label="t('questions.form.weight')" />
      <button type="button" class="sm-btn sm-btn-secondary px-2" :aria-label="t('common.remove')" @click="rows.splice(index, 1)">
        <Icon name="material-symbols:close" class="size-4" />
      </button>
    </div>
    <button type="button" class="sm-btn sm-btn-secondary justify-self-start" :disabled="!next" @click="add">
      {{ t("questions.form.addSkill") }}
    </button>
  </fieldset>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const store = useSkillStore();

const rows = defineModel<{ skillId: string; weight: number }[]>({ required: true });

const next = computed(() =>
  store.skills.find((skill) => skill.active && !rows.value.some((item) => item.skillId === skill.id)),
);
const add = () => next.value && rows.value.push({ skillId: next.value.id, weight: 1 });
</script>
