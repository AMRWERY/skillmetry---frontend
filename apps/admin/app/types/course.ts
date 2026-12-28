import type { Course } from "@skillmetry/core/types/learning";

export type CourseInput = Omit<Course, "id"> & { id?: string };

export interface AssignInput {
  courseIds: string[];
  traineeIds: string[];
  reason: string;
  dueOn: string;
}
