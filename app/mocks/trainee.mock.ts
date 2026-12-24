// Fictional sample data. Replace with trainees.api.ts once the backend endpoint exists.
import type { Trainee } from "~/types/trainee";

export const traineeTotal = 48;

export const trainees: Trainee[] = [
  { id: "TRN-2041", name: "Nadia Mansour", cohort: "Q4-A", stage: { number: 3, name: "Nuxt 3 SSR" }, assessment: { name: "Hydration Lab", score: 88, verified: 4, expected: 4 }, roadmapProgress: 72, evaluator: "Layla Mansour", status: "awaitingApproval", minutesSinceActivity: 60 },
  { id: "TRN-2038", name: "Tariq Al-Harbi", cohort: "Q4-A", stage: { number: 2, name: "Vue 3 Core" }, assessment: { name: "Slots & Emits", score: 84, verified: 4, expected: 5 }, roadmapProgress: 58, evaluator: "Layla Mansour", status: "active", minutesSinceActivity: 18 },
  { id: "TRN-2035", name: "Claire Moreau", cohort: "Q4-B", stage: { number: 1, name: "Foundations" }, assessment: { name: "Watchers Quiz", score: 38, verified: 3, expected: 5 }, roadmapProgress: 31, evaluator: "Karim Haddad", status: "needsCalibration", minutesSinceActivity: 180 },
  { id: "TRN-2044", name: "Youssef Benali", cohort: "Q4-B", stage: null, assessment: { name: "Baseline Diagnostic", score: null, verified: 0, expected: 5 }, roadmapProgress: null, evaluator: null, status: "notAssessed", minutesSinceActivity: 300 },
  { id: "TRN-2031", name: "Lina Haddad", cohort: "Q4-A", stage: { number: 4, name: "Nitro & Tests" }, assessment: { name: "Vitest Suite", score: 92, verified: 5, expected: 5 }, roadmapProgress: 94, evaluator: "Karim Haddad", status: "active", minutesSinceActivity: 1440 },
];
