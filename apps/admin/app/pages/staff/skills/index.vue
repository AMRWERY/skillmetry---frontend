<template>
  <div class="sm-stagger space-y-5">
    <page-heading :title="t('skills.title')" :subtitle="t('skills.subtitle')">
      <VRefreshButton :refresh="reload" />
      <button type="button" class="sm-btn sm-btn-primary" @click="edit()">
        <Icon name="material-symbols:add" class="size-4" />
        {{ t("skills.add") }}
      </button>
    </page-heading>

    <skill-catalog-notice />

    <VTabs v-model="category" :tabs="tabs" :label="t('skills.form.category')" />
    <search-field v-model="search" :label="t('skills.search')" />

    <VSkeletonTable v-if="pending" :columns="5" :rows="8" />
    <div v-else-if="store.loaded" :id="`panel-${category}`" role="tabpanel" :aria-labelledby="`tab-${category}`">
      <VDataTable :columns="columns" :rows="rows" :empty="t('skills.empty')">
        <template #name="{ row }">
          <button type="button" class="cursor-pointer text-start font-semibold text-primary" @click="edit(row)">
            <bdi>{{ row.name }}</bdi>
          </button>
        </template>
        <template #requirement="{ row }">{{ t(row.required ? "skills.required" : "skills.optional") }}</template>
        <template #evidence="{ row }">
          {{
            [row.theoryWeight > 0 && t("skills.theory"), row.practicalWeight > 0 && t("skills.practical")]
              .filter(Boolean)
              .join(" + ")
          }}
        </template>
        <template #prerequisites="{ row }"><span class="sm-num">{{ row.prerequisiteIds.length }}</span></template>
        <template #status="{ row }">
          <VBadge :tone="row.active ? 'success' : 'neutral'">{{
            t(row.active ? "skills.active" : "skills.inactive")
          }}</VBadge>
        </template>
      </VDataTable>
    </div>

    <skill-form-dialog v-model="editing" :skill="current" :categories="categories" />
  </div>
</template>

<script lang="ts" setup>
import type { CatalogSkill, SkillCategory } from "@skillmetry/core/types/authoring";

const { t } = useI18n();
const store = useSkillStore();
const { pending, reload } = useLoad(store.load);

const categories: SkillCategory[] = [
  "webFoundations", "css", "javascript", "typescript", "git", "vue3", "vueEcosystem", "nuxt", "engineering",
];

const category = ref("all");
const search = ref("");

const tabs = computed(() => [
  { value: "all", label: t("common.all"), count: store.skills.length },
  ...categories.map((value) => ({
    value,
    label: t(`skills.categories.${value}`),
    count: store.skills.filter((item) => item.category === value).length,
  })),
]);

const columns = computed(() =>
  ["name", "requirement", "evidence", "prerequisites", "status"].map((key) => ({
    key,
    label: t(`skills.columns.${key}`),
  })),
);

const rows = computed(() =>
  store.skills.filter(
    (item) =>
      (category.value === "all" || item.category === category.value) &&
      item.name.toLowerCase().includes(search.value.trim().toLowerCase()),
  ),
);

const editing = ref(false);
const current = ref<CatalogSkill>();
const edit = (skill?: CatalogSkill) => {
  current.value = skill;
  editing.value = true;
};

definePageMeta({ layout: "staff", crumbs: ["nav.skills"] });

useSeoMeta({
  title: () => t("skills.title"),
  ogTitle: () => t("skills.title"),
  description: () => t("skills.subtitle"),
  ogDescription: () => t("skills.subtitle"),
});
</script>
