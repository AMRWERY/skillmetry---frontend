import assert from "node:assert/strict";
import { test } from "node:test";
import { isOverdue, planAssignments } from "../utils/assignment.ts";
import { isTodayOrLater, isWebUrl, todayIso } from "../utils/validate.ts";
import type { Assignment } from "../types/learning.ts";

const open: Assignment = {
  id: "a",
  courseId: "c1",
  traineeId: "t1",
  reason: "r",
  assignedOn: "2026-12-01",
  dueOn: "2027-01-05",
  status: "inProgress",
};

test("overdue starts the day after the due date and ends when done", () => {
  assert.equal(isOverdue(open, "2027-01-05"), false);
  assert.equal(isOverdue(open, "2027-01-06"), true);
  assert.equal(isOverdue({ ...open, status: "done" }, "2027-01-06"), false);
});

test("an open course is not assigned twice, a finished one can be", () => {
  assert.deepEqual(planAssignments([open], ["c1", "c2", "c2"], ["t1", "t1"]), {
    create: [{ courseId: "c2", traineeId: "t1" }],
    skipped: 1,
  });
  assert.equal(planAssignments([{ ...open, status: "done" }], ["c1"], ["t1"]).create.length, 1);
});

test("only web links are accepted", () => {
  assert.equal(isWebUrl("https://pinia.vuejs.org/core-concepts/"), true);
  assert.equal(isWebUrl("javascript:alert(1)"), false);
  assert.equal(isWebUrl("ftp://a.com"), false);
  assert.equal(isWebUrl("https://nohost"), false);
});

test("a date in the past or empty is refused", () => {
  assert.equal(isTodayOrLater("2026-12-28", "2026-12-28"), true);
  assert.equal(isTodayOrLater("2026-12-27", "2026-12-28"), false);
  assert.equal(isTodayOrLater("", "2026-12-28"), false);
  assert.match(todayIso(), /^\d{4}-\d{2}-\d{2}$/);
});
