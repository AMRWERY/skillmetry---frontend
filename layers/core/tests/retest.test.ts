import assert from "node:assert/strict";
import { test } from "node:test";
import { retestProgress, retestState } from "../utils/retest.ts";
import type { Assignment, Retest } from "../types/learning.ts";

const assignment = (id: string, status: Assignment["status"]): Assignment => ({
  id,
  courseId: "c",
  traineeId: "t",
  reason: "r",
  assignedOn: "2026-12-01",
  dueOn: "2027-01-05",
  status,
});
const base = { id: "r1", traineeId: "t", testId: "quiz" };
const byDate: Retest = { ...base, trigger: { type: "date", opensOn: "2027-01-10" } };
const byCourses: Retest = { ...base, trigger: { type: "courses", assignmentIds: ["a", "b"] } };

test("a dated re-test opens on its date", () => {
  assert.equal(retestState(byDate, [], "2027-01-09"), "scheduled");
  assert.equal(retestState(byDate, [], "2027-01-10"), "open");
});

test("a course re-test opens when every remaining course is done", () => {
  const half = [assignment("a", "done"), assignment("b", "inProgress")];
  assert.equal(retestState(byCourses, half, "2027-01-01"), "scheduled");
  assert.deepEqual(retestProgress(byCourses, half), { done: 1, total: 2 });
  const done = [assignment("a", "done"), assignment("b", "done")];
  assert.equal(retestState(byCourses, done, "2027-01-01"), "open");
  assert.equal(retestState(byCourses, [], "2027-01-01"), "open");
});

test("submitted and published take over from the trigger", () => {
  const sent = { ...byDate, submittedOn: "2027-01-11" };
  assert.equal(retestState(sent, [], "2027-01-01"), "submitted");
  assert.equal(retestState({ ...sent, publishedOn: "2027-01-12" }, [], "2027-01-01"), "published");
});

test("a re-test that has been started is not locked again", () => {
  const half = [assignment("a", "done"), assignment("b", "inProgress")];
  assert.equal(retestState({ ...byCourses, started: true }, half, "2027-01-01"), "open");
});
