import assert from "node:assert/strict";
import { test } from "node:test";
import { keepEffort, roadmapIssues } from "../utils/roadmap-rules.ts";
import type { RoadmapContent, RoadmapModuleDraft } from "../types/authoring.ts";

const mod = (id: string, over: Partial<RoadmapModuleDraft> = {}): RoadmapModuleDraft => ({
  id, title: id, objectives: ["o"], prerequisiteIds: [], effortHours: 4, lessons: ["l"],
  resources: [{ title: "d", url: "https://vuejs.org" }], tasks: [], checkpoint: "", criteria: ["c"], ...over,
});
const codes = (c: RoadmapContent) => roadmapIssues(c).map((i) => i.code);

test("a complete roadmap has no issues", () => assert.deepEqual(codes({ name: "Vue", modules: [mod("a")] }), []));
test("needs a module", () => assert.deepEqual(codes({ name: "Vue", modules: [] }), ["noModules"]));
test("prerequisites must come earlier", () =>
  assert.deepEqual(roadmapIssues({ name: "Vue", modules: [mod("a", { prerequisiteIds: ["b"] }), mod("b")] }),
    [{ code: "prerequisiteOrder", moduleId: "a" }]));
test("blank effort, work and unsafe links are caught", () =>
  assert.deepEqual(codes({ name: "Vue", modules: [mod("a", { effortHours: NaN, lessons: [" "], tasks: [], resources: [{ title: "x", url: "javascript:alert(1)" }] })] }),
    ["effort", "work", "url"]));

test("a cleared effort keeps the last valid one", () => {
  const module = { id: "m", title: "t", objectives: [], prerequisiteIds: [], effortHours: 6, lessons: [], resources: [], tasks: [], checkpoint: "", criteria: [] };
  const before = { name: "r", modules: [module] };
  const next = { name: "r", modules: [{ ...module, effortHours: NaN }, { ...module, id: "n", effortHours: 2 }] };
  assert.deepEqual(keepEffort(next, before).modules.map((item) => item.effortHours), [6, 2]);
});
