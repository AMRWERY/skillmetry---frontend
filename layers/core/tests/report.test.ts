import assert from "node:assert/strict";
import { test } from "node:test";
import { filterReport, summarise } from "../utils/report.ts";
import type { ReportFilters, ReportTrainee } from "../types/admin.ts";

const row = (over: Partial<ReportTrainee>): ReportTrainee => ({
  id: "a", name: "a", cohort: "Q4-A", stage: 2, skills: { pinia: 40 },
  roadmapProgress: 40, assessment: "completed", pendingReviews: 0, activeOn: "2026-12-10", ...over,
});
const rows = [row({}), row({ id: "b", stage: null, roadmapProgress: null, assessment: "notStarted", skills: {} })];
const filters = (over: Partial<ReportFilters>): ReportFilters =>
  ({ from: "", to: "", cohort: "all", stage: "all", skill: "all", ...over });

test("a skill with no score is not assessed, not a low score", () =>
  assert.deepEqual(summarise(rows, ["pinia"]).gaps, [{ skill: "pinia", below: 1, notAssessed: 1 }]));
test("filters by stage and date", () => {
  assert.equal(filterReport(rows, filters({ stage: "2" })).length, 1);
  assert.equal(filterReport(rows, filters({ from: "2027-01-01", to: "2026-01-01" })).length, 0);
});
