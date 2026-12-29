import assert from "node:assert/strict";
import { test } from "node:test";
import { assessmentIssues, assessmentTotals, keepTimeLimit, skillDistribution } from "../utils/assessment-rules.ts";
import type { AssessmentContent, BankQuestion } from "../types/authoring.ts";

const q = (id: string, status: BankQuestion["status"]) =>
  ({ id, status, points: 10, minutes: 5, skills: [{ skillId: "a", weight: 1 }, { skillId: "b", weight: 1 }] }) as BankQuestion;
const qs = [q("q1", "published"), q("q2", "archived")];
const section = (questionIds: string[]) => ({ id: "s", title: "S", instructions: "", questionIds });
const content = (over: Partial<AssessmentContent> = {}): AssessmentContent =>
  ({ name: "A", timeLimit: 30, randomise: false, sections: [section(["q1"])], ...over });

test("an empty assessment cannot publish", () =>
  assert.deepEqual(assessmentIssues(content({ name: " ", sections: [] }), qs), ["name", "noSections"]));
test("empty sections and cleared time block publishing", () =>
  assert.deepEqual(assessmentIssues(content({ timeLimit: NaN, sections: [section([])] }), qs), ["timeLimit", "emptySection"]));
test("an archived question blocks publishing", () =>
  assert.deepEqual(assessmentIssues(content({ sections: [section(["q2"])] }), qs), ["unpublishedQuestion"]));
test("totals and distribution", () => {
  assert.deepEqual(assessmentTotals(content(), qs), { questions: 1, points: 10, minutes: 5 });
  assert.deepEqual(skillDistribution(content(), qs), [{ skillId: "a", points: 5 }, { skillId: "b", points: 5 }]);
});

test("a cleared time limit keeps the last valid one", () => {
  const before = { name: "a", sections: [], timeLimit: 30, randomise: false };
  assert.equal(keepTimeLimit({ ...before, name: "b", timeLimit: "" as unknown as number }, before).timeLimit, 30);
  assert.equal(keepTimeLimit({ ...before, timeLimit: 45 }, before).timeLimit, 45);
});
