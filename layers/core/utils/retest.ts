import type { Assignment, Retest, RetestState } from "../types/learning.ts";

/** Courses that were unassigned since the re-test was scheduled no longer count. */
export function retestProgress(
  retest: Retest,
  assignments: Assignment[],
): { done: number; total: number } {
  const { trigger } = retest;
  if (trigger.type !== "courses") return { done: 0, total: 0 };
  const listed = assignments.filter((item) => trigger.assignmentIds.includes(item.id));
  return {
    done: listed.filter((item) => item.status === "done").length,
    total: listed.length,
  };
}

export function retestState(
  retest: Retest,
  assignments: Assignment[],
  today: string,
): RetestState {
  if (retest.publishedOn) return "published";
  if (retest.submittedOn) return "submitted";
  if (retest.started) return "open";
  if (retest.trigger.type === "date")
    return today >= retest.trigger.opensOn ? "open" : "scheduled";
  const { done, total } = retestProgress(retest, assignments);
  return done === total ? "open" : "scheduled";
}
