<template>
  <div class="sm-stagger space-y-5">
    <page-heading :title="t('reports.title')" :subtitle="t('reports.subtitle')">
      <button type="button" class="sm-btn sm-btn-primary" :disabled="!rows.length" @click="download">
        <Icon name="material-symbols:download" class="size-4" />
        {{ t("reports.download") }}
      </button>
    </page-heading>

    <div class="sm-card flex flex-wrap items-center gap-3 p-4">
      <div v-for="key in dates" :key="key" class="flex items-center gap-2 text-xs font-semibold">
        {{ t(`reports.filters.${key}`) }}
        <VDatePicker v-model="filters[key]" :label="t(`reports.filters.${key}`)" />
      </div>
      <VSelect v-for="select in selects" :key="select.key" v-model="filters[select.key]" :label="t(`reports.filters.${select.key}`)" :options="select.options" />
    </div>

    <p class="text-xs text-content-secondary">
      {{ t("reports.asOf", { date: formatDate(today, locale) }) }} · {{ t("reports.disclaimer") }}
    </p>

    <p v-if="!rows.length" class="sm-card px-4 py-12 text-center text-sm text-content-secondary">
      {{ t("reports.empty") }}
    </p>
    <div v-else class="grid gap-4 lg:grid-cols-2">
      <report-section v-for="section in sections" :key="section.key" :title="t(`reports.sections.${section.key}`)" :bars="section.bars" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { ReportFilters } from "@skillmetry/core/types/admin";
import { reportTrainees } from "~/mocks/report.mock";

const { t, locale } = useI18n();

const today = todayIso();
const dates = ["from", "to"] as const;
const filters = ref<ReportFilters>({ from: "", to: "", cohort: "all", evaluator: "all", stage: "all", skill: "all" });

const unique = (values: string[]) => [...new Set(values)].sort();
const withAll = (options: { value: string; label: string }[]) => [{ value: "all", label: t("common.all") }, ...options];
const plain = (values: string[]) => withAll(values.map((value) => ({ value, label: value })));

const selects = computed(() => [
  { key: "cohort" as const, options: plain(unique(reportTrainees.map((r) => r.cohort))) },
  { key: "evaluator" as const, options: plain(unique(reportTrainees.flatMap((r) => r.evaluator ?? []))) },
  {
    key: "stage" as const,
    options: withAll([1, 2, 3, 4].map((n) => ({ value: String(n), label: t("common.stage", { n }) }))),
  },
  { key: "skill" as const, options: withAll(skillIds.map((value) => ({ value, label: skillNames[value]! }))) },
]);

const rows = computed(() => filterReport(reportTrainees, filters.value));
const shownSkills = computed(() => skillIds.filter((id) => filters.value.skill === "all" || filters.value.skill === id));
const summary = computed(() => summarise(rows.value, shownSkills.value));

const sections = computed(() => {
  const data = summary.value;
  const bar = (key: string, label: string, value: number) => ({ key, label, value });
  return [
    {
      key: "pipeline",
      bars: Object.entries(data.pipeline).map(([key, value]) => bar(key, t(`reports.pipeline.${key}`), value)),
    },
    { key: "reviews", bars: [bar("pending", t("reports.pendingReviews"), data.pendingReviews)] },
    {
      key: "gaps",
      bars: data.gaps.flatMap((gap) => [
        bar(`${gap.skill}-below`, t("reports.below", { skill: skillNames[gap.skill] }), gap.below),
        bar(`${gap.skill}-none`, t("reports.notAssessedSkill", { skill: skillNames[gap.skill] }), gap.notAssessed),
      ]),
    },
    { key: "stages", bars: data.stages.map((s) => bar(String(s.stage), t("common.stage", { n: s.stage }), s.count)) },
    { key: "roadmap", bars: data.roadmap.map((r) => bar(r.bucket, t(`reports.buckets.${r.bucket}`), r.count)) },
    { key: "assessments", bars: data.assessments.map((a) => bar(a.state, t(`reports.progress.${a.state}`), a.count)) },
  ];
});

const download = () => {
  const headers = ["name", "cohort", "evaluator", "stage", "assessment", "roadmap", "reviews", "active"].map((key) =>
    t(`reports.csv.${key}`),
  );
  const csv = toCsv(
    [...headers, ...shownSkills.value.map((id) => skillNames[id]!)],
    rows.value.map((row) => [
      row.name,
      row.cohort,
      row.evaluator,
      row.stage,
      t(`reports.progress.${row.assessment}`),
      row.roadmapProgress,
      row.pendingReviews,
      row.activeOn,
      // An empty cell means not assessed, never 0.
      ...shownSkills.value.map((id) => row.skills[id] ?? null),
    ]),
  );
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  link.download = `skillmetry-report-${today}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
};

definePageMeta({ layout: "staff", crumbs: ["nav.reports"] });

useSeoMeta({
  title: () => t("reports.title"),
  ogTitle: () => t("reports.title"),
  description: () => t("reports.subtitle"),
  ogDescription: () => t("reports.subtitle"),
});
</script>
