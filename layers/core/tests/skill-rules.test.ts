import assert from "node:assert/strict";
import { test } from "node:test";
import { skillIssues } from "../utils/skill-rules.ts";
import type { CatalogSkill } from "../types/authoring.ts";

const skill = (id: string, over: Partial<CatalogSkill> = {}): CatalogSkill => ({
  id, name: id, category: "git", description: "", required: true, prerequisiteIds: [],
  theoryWeight: 40, practicalWeight: 60, minCoverage: 70, active: true, ...over,
});

test("a valid skill has no issues", () => assert.deepEqual(skillIssues(skill("a"), []), []));
test("weights must total 100", () => assert.deepEqual(skillIssues(skill("a", { theoryWeight: 50 }), []), ["weights"]));
test("a cleared weight is rejected", () => assert.deepEqual(skillIssues(skill("a", { theoryWeight: NaN }), []), ["weights"]));
test("names are unique ignoring case", () =>
  assert.deepEqual(skillIssues(skill("b", { name: " pinia " }), [skill("a", { name: "Pinia" })]), ["duplicate"]));
test("prerequisites cannot loop", () => {
  const all = [skill("a"), skill("b", { prerequisiteIds: ["a"] }), skill("c", { prerequisiteIds: ["b"] })];
  assert.deepEqual(skillIssues(skill("a", { prerequisiteIds: ["c"] }), all), ["cycle"]);
  assert.deepEqual(skillIssues(skill("a", { prerequisiteIds: ["a"] }), all), ["cycle"]);
});
