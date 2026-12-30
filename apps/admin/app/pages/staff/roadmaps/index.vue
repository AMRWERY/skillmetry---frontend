<template>
  <div class="sm-stagger space-y-5">
    <page-heading :title="t('roadmaps.title')" :subtitle="t('roadmaps.subtitle')">
      <button type="button" class="sm-btn sm-btn-primary" @click="create">
        <Icon name="material-symbols:add" class="size-4" />
        {{ t("roadmaps.add") }}
      </button>
    </page-heading>

    <VDataTable :columns="columns" :rows="rows" :empty="t('roadmaps.empty')">
      <template #name="{ row }">
        <nuxt-link-locale :to="`/staff/roadmaps/${row.id}`" class="font-semibold text-primary" dir="auto">
          {{ row.name || t("common.untitled") }}
        </nuxt-link-locale>
      </template>
      <template #status="{ row }">
        <VBadge :tone="row.publishedOn ? 'success' : 'neutral'">{{
          t(row.publishedOn ? "versions.published" : "versions.draft")
        }}</VBadge>
      </template>
      <template #version="{ row }"><span class="sm-num">{{ t("versions.number", { n: row.version }) }}</span></template>
      <template #modules="{ row }"><span class="sm-num">{{ row.modules }}</span></template>
      <template #effort="{ row }"><span class="sm-num">{{ t("roadmaps.hours", { n: row.effort }) }}</span></template>
    </VDataTable>
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const localePath = useLocalePath();
const store = useRoadmapStore();

const columns = computed(() =>
  ["name", "status", "version", "modules", "effort"].map((key) => ({ key, label: t(`roadmaps.columns.${key}`) })),
);

const rows = computed(() =>
  store.docs.map((doc) => {
    const { content, number, publishedOn } = latest(doc);
    return {
      id: doc.id,
      name: content.name,
      version: number,
      publishedOn,
      modules: content.modules.length,
      effort: content.modules.reduce((sum, item) => sum + (Number(item.effortHours) || 0), 0),
    };
  }),
);

const create = () => navigateTo(localePath(`/staff/roadmaps/${store.create()}`));

definePageMeta({ layout: "staff", crumbs: ["nav.roadmaps"] });

useSeoMeta({
  title: () => t("roadmaps.title"),
  ogTitle: () => t("roadmaps.title"),
  description: () => t("roadmaps.subtitle"),
  ogDescription: () => t("roadmaps.subtitle"),
});
</script>
