import type { Question } from "~/types/assessments/assessment";

/** One sitting of an assigned assessment, as the API returns it. */
export interface Attempt {
  id: string;
  number: number;
  remainingMs: number;
  submittedAt?: string;
  answers: Record<string, string[]>;
  flagged: string[];
  questions: Question[];
}

export type SaveState = "saved" | "saving" | "failed";
