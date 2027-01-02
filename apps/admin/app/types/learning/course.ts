import type { Course } from "@skillmetry/core/types/learning";

export type CourseInput = Omit<Course, "id"> & { id?: string };

export interface AssignInput {
  courseIds: string[];
  candidateIds: string[];
  reason: string;
  dueOn: string;
}

export interface AssignResult {
  created: number;
  skipped: number;
}
