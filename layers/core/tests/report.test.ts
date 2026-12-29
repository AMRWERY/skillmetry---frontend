import assert from "node:assert/strict";
import { test } from "node:test";
import { filterReport, summarise } from "../utils/report.ts";
import { reportTrainees } from "../../../apps/admin/app/mocks/report.mock.ts";
import type { ReportFilters, ReportTrainee } from "../types/admin.ts";

const row = (over: Partial<ReportTrainee>): ReportTrainee => ({
  id: "a", name: "a", cohort: "Q4-A", evaluator: null, stage: 2,
  skills: { composition: 70, pinia: 40, typescript: 80, nuxtSsr: 90 },
  roadmapProgress: 40, assessment: "completed", pendingReviews: 0, activeOn: "2026-12-10", ...over,
});
const rows = [row({}), row({ id: "b", stage: null, roadmapProgress: null, assessment: "notStarted",
  skills: { composition: null, pinia: null, typescript: null, nuxtSsr: null } })];
const filters = (over: Partial<ReportFilters>): ReportFilters =>
  ({ from: "", to: "", cohort: "all", evaluator: "all", stage: "all", skill: "all", ...over });

test("not assessed is not a low score", () =>
  assert.deepEqual(summarise(rows, ["pinia"]).gaps, [{ skill: "pinia", below: 1, notAssessed: 1 }]));
test("filters by stage and date", () => {
  assert.equal(filterReport(rows, filters({ stage: "2" })).length, 1);
  assert.equal(filterReport(rows, filters({ from: "2027-01-01", to: "2026-01-01" })).length, 0);
});
test("the mock matches the dashboard", () => {
  assert.equal(reportTrainees.length, 48);
  assert.equal(reportTrainees.filter((r) => r.stage === null).length, 6);
  assert.equal(reportTrainees.reduce((n, r) => n + r.pendingReviews, 0), 14);
});
