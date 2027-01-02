<template>
  <div class="sm-stagger space-y-5">
    <page-heading :title="t('assessments.title')" :subtitle="t('assessments.subtitle')">
      <VRefreshButton :refresh="reload" />
      <button type="button" class="sm-btn sm-btn-primary" @click="run('create', create)" :disabled="!!busy"><VLoadingSpinner v-if="busy === 'create'" />
        <Icon v-if="!(busy === 'create')" name="material-symbols:add" class="size-4" />
        {{ busy === 'create' ? t("busy.creating") : t("assessments.add") }}
      </button>
    </page-heading>

    <p v-if="store.failure" class="rounded-lg bg-danger/10 p-3 text-xs text-danger" role="alert">
      {{ t(authErrorKey(store.failure)) }}
    </p>

    <VSkeletonTable :columns="5"  v-if="pending" />
    <template v-else>
      <VDataTable :columns="columns" :rows="rows" :empty="t('assessments.empty')">
        <template #name="{ row }">
          <nuxt-link-locale :to="`/staff/assessments/${row.id}`" class="font-semibold text-primary" dir="auto">
            {{ row.name || t("common.untitled") }}
          </nuxt-link-locale>
          <VBadge v-if="row.isDefault" class="ms-2" tone="info">{{ t("assessments.default") }}</VBadge>
          <button
            v-else-if="row.canBeDefault"
            type="button"
            class="ms-2 cursor-pointer text-xs font-semibold text-primary"
            @click="run(row.id, () => store.setDefault(row.id))"
           :disabled="!!busy"><VLoadingSpinner v-if="busy === row.id" />
            {{ busy === row.id ? t("busy.updating") : t("assessments.makeDefault") }}
          </button>
        </template>
        <template #status="{ row }">
          <VBadge :tone="row.publishedOn ? 'success' : 'neutral'">{{
            t(row.publishedOn ? "versions.published" : "versions.draft")
          }}</VBadge>
        </template>
        <template #version="{ row }"><span class="sm-num">{{ t("versions.number", { n: row.version }) }}</span></template>
        <template #questions="{ row }"><span class="sm-num">{{ row.questions }}</span></template>
        <template #points="{ row }"><span class="sm-num">{{ row.points }}</span></template>
        <template #published="{ row }">{{ row.publishedOn ? formatDate(row.publishedOn, locale) : "—" }}</template>
      </VDataTable>
    </template>
  </div>
</template>

<script lang="ts" setup>
const { t, locale } = useI18n();
const localePath = useLocalePath();
const store = useAssessmentStore();
const questions = useQuestionStore();

const columns = computed(() =>
  ["name", "status", "version", "questions", "points", "published"].map((key) => ({
    key,
    label: t(`assessments.columns.${key}`),
  })),
);

const rows = computed(() =>
  store.docs.map((doc) => {
    const version = latest(doc);
    return {
      id: doc.id,
      isDefault: doc.isDefault,
      canBeDefault: doc.versions.some((item) => item.publishedOn),
      name: version.content.name,
      version: version.number,
      publishedOn: version.publishedOn,
      ...assessmentTotals(version.content, questions.questions),
    };
  }),
);

const { busy, run } = useBusy();

const create = async () => {
  const id = await store.create();
  if (id) await navigateTo(localePath(`/staff/assessments/${id}`));
};

const assessments = useAssessmentStore();
const refresh = () => Promise.all([useQuestionStore().load(), assessments.load()]);
const { pending, reload } = useLoad(refresh);

definePageMeta({
  layout: "staff",
  crumbs: ["nav.assessmentBuilder"],
});

useSeoMeta({
  title: () => t("assessments.title"),
  ogTitle: () => t("assessments.title"),
  description: () => t("assessments.subtitle"),
  ogDescription: () => t("assessments.subtitle"),
});
</script>
