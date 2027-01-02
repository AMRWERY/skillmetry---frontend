import type { AssignmentStatus } from "@skillmetry/core/types/learning";
import { assignments, courses } from "~/mocks/portal.mock";
import type { AssignedCourse } from "~/types/learning/course";

const statusList: AssignmentStatus[] = ["notStarted", "inProgress", "done"];

export const useCourseStore = defineStore("course", () => {
  const statuses = useCookie<Record<string, AssignmentStatus>>("skillmetry_courses", {
    default: () => ({}),
  });

  /** The assigned courses with the trainee's own progress applied. */
  const current = computed(() =>
    assignments.map((item) => {
      const saved = statuses.value[item.id];
      return { ...item, status: saved && statusList.includes(saved) ? saved : item.status };
    }),
  );

  const rows = computed<AssignedCourse[]>(() => {
    const today = todayIso();
    return current.value
      .flatMap((item) => {
        const course = courses.find((x) => x.id === item.courseId);
        return course ? [{ ...item, course, overdue: isOverdue(item, today) }] : [];
      })
      .sort(
        (a, b) =>
          Number(a.status === "done") - Number(b.status === "done") ||
          a.dueOn.localeCompare(b.dueOn),
      );
  });

  const setStatus = (id: string, status: AssignmentStatus) => {
    if (assignments.some((item) => item.id === id)) statuses.value[id] = status;
  };
  const reset = () => {
    statuses.value = {};
  };

  return { current, rows, setStatus, reset };
});
