<template>
  <div class="sm-stagger space-y-5">
    <page-heading :title="t('audit.title')" :subtitle="t('audit.subtitle')" />

    <div class="sm-card flex flex-wrap items-center gap-3 p-4">
      <VSelect v-model="actor" :label="t('audit.columns.actor')" :options="actorOptions" />
      <VSelect v-model="action" :label="t('audit.columns.action')" :options="actionOptions" />
      <VSelect v-model="entity" :label="t('audit.columns.entity')" :options="entityOptions" />
      <search-field v-model="search" :label="t('audit.search')" class="sm:ms-auto" />
    </div>

    <VDataTable :columns="columns" :rows="view.rows" :empty="t('audit.empty')">
      <template #time="{ row }">{{ dateTime(row.at) }}</template>
      <template #actor="{ row }"><bdi>{{ row.actor }}</bdi></template>
      <template #action="{ row }">{{ t(`audit.actions.${row.action}`) }}</template>
      <template #entity="{ row }">{{ t(`audit.entities.${row.entity}`) }}</template>
      <template #target="{ row }">
        <button type="button" class="cursor-pointer text-start font-semibold text-primary" @click="openEntry(row)">
          <bdi>{{ row.target }}</bdi>
        </button>
      </template>
      <template #request="{ row }"><bdi class="sm-num text-content-secondary">{{ row.requestId }}</bdi></template>
    </VDataTable>

    <VPagination v-model:page="page" :pages="view.pages" />
    <audit-detail-dialog v-model="open" :entry="current" />
  </div>
</template>

<script lang="ts" setup>
import type { AuditEntry } from "@skillmetry/core/types/admin";

const { t, locale } = useI18n();
const store = useAuditStore();

const actor = ref("all");
const action = ref("all");
const entity = ref("all");
const search = ref("");
const page = ref(1);

watch([actor, action, entity, search], () => (page.value = 1));

const all = computed(() => ({ value: "all", label: t("common.all") }));
const unique = (key: "actor" | "action" | "entity") => [...new Set(store.entries.map((item) => item[key]))];

const actorOptions = computed(() => [all.value, ...unique("actor").map((value) => ({ value, label: value }))]);
const actionOptions = computed(() => [
  all.value,
  ...unique("action").map((value) => ({ value, label: t(`audit.actions.${value}`) })),
]);
const entityOptions = computed(() => [
  all.value,
  ...unique("entity").map((value) => ({ value, label: t(`audit.entities.${value}`) })),
]);

const columns = computed(() =>
  ["time", "actor", "action", "entity", "target", "request"].map((key) => ({
    key,
    label: t(`audit.columns.${key}`),
  })),
);

const view = computed(() =>
  paginate(
    store.entries.filter(
      (item) =>
        (actor.value === "all" || item.actor === actor.value) &&
        (action.value === "all" || item.action === action.value) &&
        (entity.value === "all" || item.entity === entity.value) &&
        item.target.toLowerCase().includes(search.value.trim().toLowerCase()),
    ),
    page.value,
    10,
  ),
);

const dateTime = (value: string) =>
  new Intl.DateTimeFormat(locale.value, { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }).format(
    new Date(value),
  );

const open = ref(false);
const current = ref<AuditEntry>();
const openEntry = (entry: AuditEntry) => {
  current.value = entry;
  open.value = true;
};

definePageMeta({ layout: "staff", crumbs: ["nav.auditLog"] });

useSeoMeta({
  title: () => t("audit.title"),
  ogTitle: () => t("audit.title"),
  description: () => t("audit.subtitle"),
  ogDescription: () => t("audit.subtitle"),
});
</script>
