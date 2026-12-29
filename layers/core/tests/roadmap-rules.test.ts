import assert from "node:assert/strict";
import { test } from "node:test";
import { roadmapIssues } from "../utils/roadmap-rules.ts";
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
