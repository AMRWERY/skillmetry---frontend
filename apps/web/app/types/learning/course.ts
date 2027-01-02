import type { Assignment, Course } from "@skillmetry/core/types/learning";

export type AssignedCourse = Assignment & { course: Course; overdue: boolean };
