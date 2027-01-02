<template>
  <div class="sm-stagger space-y-5">
    <page-heading :title="t('roadmaps.title')" :subtitle="t('roadmaps.subtitle')">
      <VRefreshButton :refresh="reload" />
      <button type="button" class="sm-btn sm-btn-primary" :disabled="!!busy" @click="run('create', create)">
        <VLoadingSpinner v-if="busy === 'create'" />
        <Icon v-else name="material-symbols:add" class="size-4" />
        {{ busy === "create" ? t("busy.creating") : t("roadmaps.add") }}
      </button>
    </page-heading>

    <VSkeletonTable v-if="pending" :columns="5" :rows="3" />
    <VDataTable v-else :columns="columns" :rows="rows" :empty="t('roadmaps.empty')">
      <template #name="{ row }">
        <nuxt-link-locale :to="`/staff/roadmaps/${row.id}`" class="font-semibold text-primary" dir="auto">
          {{ row.name || t("common.untitled") }}
        </nuxt-link-locale>
        <VBadge v-if="row.isDefault" class="ms-2" tone="info">{{ t("assessments.default") }}</VBadge>
        <button v-else-if="row.canBeDefault" type="button" class="ms-2 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-primary" :disabled="!!busy" @click="run(row.id, () => store.setDefault(row.id))">
          <VLoadingSpinner v-if="busy === row.id" />{{ busy === row.id ? t("busy.updating") : t("assessments.makeDefault") }}
        </button>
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
      isDefault: doc.isDefault,
      canBeDefault: doc.versions.some((version) => version.publishedOn),
      modules: content.modules.length,
      effort: content.modules.reduce((sum, item) => sum + (Number(item.effortHours) || 0), 0),
    };
  }),
);

const { busy, run } = useBusy();
const create = async () => {
  const id = await store.create();
  if (id) await navigateTo(localePath(`/staff/roadmaps/${id}`));
};
const { pending, reload } = useLoad(store.load);

definePageMeta({ layout: "staff", crumbs: ["nav.roadmaps"] });

useSeoMeta({
  title: () => t("roadmaps.title"),
  ogTitle: () => t("roadmaps.title"),
  description: () => t("roadmaps.subtitle"),
  ogDescription: () => t("roadmaps.subtitle"),
});
</script>
