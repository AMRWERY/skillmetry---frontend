import assert from "node:assert/strict";
import { test } from "node:test";
import { canMove, pruneAnswer, questionIssues, saveIssues, toPreview } from "../utils/question-rules.ts";
import type { BankQuestion } from "../types/authoring.ts";

const question = (over: Partial<BankQuestion> = {}): BankQuestion => ({
  id: "q", title: "t", prompt: "p", type: "single", code: "", codeLanguage: "ts",
  options: [{ id: "o1", text: "a" }, { id: "o2", text: "b" }], skills: [{ skillId: "a", weight: 1 }],
  difficulty: "easy", points: 5, minutes: 2, tags: [], explanation: "", answer: ["o1"],
  requirements: [], criteria: [], status: "draft", updatedOn: "2026-12-01", ...over,
});

test("a complete question has no issues", () => assert.deepEqual(questionIssues(question()), []));
test("a single choice needs exactly one answer", () => assert.deepEqual(questionIssues(question({ answer: ["o1", "o2"] })), ["answer"]));
test("an answer must be one of the options", () => assert.deepEqual(questionIssues(question({ answer: ["gone"] })), ["answer"]));
test("cleared numbers are rejected", () => assert.deepEqual(questionIssues(question({ points: NaN, minutes: 0 })), ["points", "minutes"]));
test("a practical task needs requirements, not an answer", () => {
  const task = { type: "practical" as const, options: [], answer: [] };
  assert.deepEqual(questionIssues(question({ ...task, requirements: [], criteria: [] })), ["requirements"]);
  assert.deepEqual(questionIssues(question({ ...task, requirements: ["r"], criteria: ["c"] })), []);
});
test("published questions can only be archived", () => {
  assert.equal(canMove("published", "draft"), false);
  assert.equal(canMove("published", "archived"), true);
  assert.equal(canMove("archived", "published"), false);
});
test("the preview carries no answer key", () => {
  const preview = toPreview(question({ explanation: "why" })) as Record<string, unknown>;
  assert.equal("answer" in preview, false);
  assert.equal("explanation" in preview, false);
});

test("a plain draft save still rejects cleared numbers", () => {
  const cleared = question({ points: "" as unknown as number, minutes: NaN, skills: [{ skillId: "a", weight: NaN }] });
  assert.deepEqual(saveIssues(cleared, "draft"), ["skills", "points", "minutes"]);
});
test("an unfinished draft can be saved with a title and valid numbers", () =>
  assert.deepEqual(saveIssues(question({ prompt: "", skills: [], answer: [] }), "draft"), []));
test("a question in review must stay complete", () =>
  assert.deepEqual(saveIssues(question({ prompt: "" }), "inReview"), ["prompt"]));
test("removing an option removes it from the answer", () =>
  assert.deepEqual(pruneAnswer(["o1", "o3"], [{ id: "o1", text: "a" }, { id: "o2", text: "b" }]), ["o1"]));
