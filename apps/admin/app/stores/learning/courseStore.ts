import type { AuthResult } from "@skillmetry/core/types/auth";
import type { Assignment, Course } from "@skillmetry/core/types/learning";
import type { AssignInput, AssignResult, CourseInput } from "~/types/learning/course";

export const useCourseStore = defineStore("course", () => {
  const api = `${useRuntimeConfig().public.apiBaseUrl}/admin`;
  const fail = useAdminFailure();
  // useRequestFetch sends the admin's cookie during server rendering.
  const request = useRequestFetch();
  const courses = ref<Course[]>([]);
  const assignments = ref<Assignment[]>([]);
  /** Why the last load failed; "" when it did not. */
  const failure = ref("");

  const run = async (work: () => Promise<unknown>): Promise<AuthResult> => {
    try {
      await work();
      return { ok: true };
    } catch (error) {
      return fail(error);
    }
  };

  const loadAssignments = async () => {
    assignments.value = (await request<{ assignments: Assignment[] }>(`${api}/course-assignments`)).assignments;
  };

  const load = async () => {
    const result = await run(async () => {
      courses.value = (await request<{ courses: Course[] }>(`${api}/courses`)).courses;
      await loadAssignments();
    });
    failure.value = result.ok ? "" : result.code;
    return result;
  };

  const save = ({ id, ...body }: CourseInput) =>
    run(async () => {
      const { course } = await atLeast($fetch<{ course: Course }>(id ? `${api}/courses/${encodeURIComponent(id)}` : `${api}/courses`, {
        method: id ? "PUT" : "POST",
        body,
      }));
      const index = courses.value.findIndex((item) => item.id === course.id);
      if (index === -1) courses.value.push(course);
      else courses.value[index] = course;
    });

  /** How many were given and how many the candidates already had, or why it failed. */
  const assign = async (input: AssignInput): Promise<(AssignResult & { ok: true }) | Extract<AuthResult, { ok: false }>> => {
    let counts: AssignResult = { created: 0, skipped: 0 };
    const result = await run(async () => {
      counts = await atLeast($fetch<AssignResult>(`${api}/course-assignments`, { method: "POST", body: input }));
      await loadAssignments();
    });
    return result.ok ? { ok: true, ...counts } : result;
  };

  const changeDue = (id: string, dueOn: string) =>
    run(async () => {
      await atLeast($fetch(`${api}/course-assignments/${encodeURIComponent(id)}`, { method: "PATCH", body: { dueOn } }));
      await loadAssignments();
    });

  const remove = (id: string) =>
    run(async () => {
      await atLeast($fetch(`${api}/course-assignments/${encodeURIComponent(id)}`, { method: "DELETE" }));
      await loadAssignments();
    });

  return { courses, assignments, failure, load, save, assign, changeDue, remove };
});
