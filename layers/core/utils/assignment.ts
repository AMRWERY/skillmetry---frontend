import type { Assignment } from "../types/learning.ts";

export function isOverdue(assignment: Assignment, today: string): boolean {
  return assignment.status !== "done" && assignment.dueOn < today;
}

export function planAssignments(
  existing: Assignment[],
  courseIds: string[],
  traineeIds: string[],
): { create: { courseId: string; traineeId: string }[]; skipped: number } {
  const create: { courseId: string; traineeId: string }[] = [];
  let skipped = 0;
  for (const traineeId of new Set(traineeIds))
    for (const courseId of new Set(courseIds)) {
      const open = existing.some(
        (item) =>
          item.courseId === courseId &&
          item.traineeId === traineeId &&
          item.status !== "done",
      );
      if (open) skipped++;
      else create.push({ courseId, traineeId });
    }
  return { create, skipped };
}
