import type { Assignment, Course } from "@skillmetry/core/types/learning";
import { assignments as assignmentMock, courses as courseMock } from "~/mocks/course.mock";
import type { AssignInput, CourseInput } from "~/types/learning/course";

export const useCourseStore = defineStore("course", () => {
  const courses = ref<Course[]>(structuredClone(courseMock));
  const assignments = ref<Assignment[]>(structuredClone(assignmentMock));

  const save = (input: CourseInput) => {
    const title = input.title.trim();
    const url = input.url.trim();
    if (!title || !isWebUrl(url) || !(input.minutes > 0)) return false;
    const course: Course = {
      ...input,
      title,
      url,
      description: input.description.trim(),
      id: input.id ?? `c-${Date.now()}`,
    };
    const index = courses.value.findIndex((item) => item.id === course.id);
    if (index === -1) courses.value.push(course);
    else courses.value[index] = course;
    return true;
  };

  const assign = (input: AssignInput) => {
    const reason = input.reason.trim();
    const today = todayIso();
    if (!reason || !input.courseIds.length || !input.traineeIds.length) return null;
    if (!isTodayOrLater(input.dueOn, today)) return null;
    const { create, skipped } = planAssignments(assignments.value, input.courseIds, input.traineeIds);
    create.forEach((item, index) =>
      assignments.value.push({
        ...item,
        id: `a-${Date.now()}-${index}`,
        reason,
        assignedOn: today,
        dueOn: input.dueOn,
        status: "notStarted",
      }),
    );
    return { created: create.length, skipped };
  };

  // Finished work is history, so only unfinished assignments can change.
  const unfinished = (id: string) =>
    assignments.value.find((item) => item.id === id && item.status !== "done");

  const changeDue = (id: string, dueOn: string) => {
    const item = unfinished(id);
    if (!item || !isTodayOrLater(dueOn, todayIso())) return false;
    item.dueOn = dueOn;
    return true;
  };

  const remove = (id: string) => {
    if (unfinished(id))
      assignments.value = assignments.value.filter((item) => item.id !== id);
  };

  return { courses, assignments, save, assign, changeDue, remove };
});
