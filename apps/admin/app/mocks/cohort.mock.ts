// Fictional sample data. Replace with cohorts.api.ts once the backend endpoint exists.
import type { CohortTrainee, SkillCoverageItem } from "~/types/candidates/cohort";

export const cohortSize = 48;

export const cohortTrainees: CohortTrainee[] = [
  {
    id: "TRN-2041",
    name: "Nadia Mansour",
    track: "nuxt",
    score: 88,
    artifacts: { verified: 4, expected: 4 },
    stage: { number: 3, name: "Nuxt.js SSR" },
    status: "awaitingApproval",
  },
  {
    id: "TRN-2038",
    name: "Tariq Al-Harbi",
    track: "vue",
    score: 84,
    artifacts: { verified: 4, expected: 5 },
    stage: { number: 2, name: "Vue 3 Components" },
    status: "approved",
  },
  {
    id: "TRN-2044",
    name: "Youssef Benali",
    track: "nuxt",
    score: null,
    artifacts: { verified: 0, expected: 5 },
    stage: null,
    status: "pendingBaseline",
  },
  {
    id: "TRN-2035",
    name: "Claire Moreau",
    track: "vue",
    score: 38,
    artifacts: { verified: 3, expected: 5 },
    stage: { number: 1, name: "Reactivity Basics" },
    status: "needsCalibration",
  },
  {
    id: "TRN-2031",
    name: "Lina Haddad",
    track: "nuxt",
    score: 92,
    artifacts: { verified: 5, expected: 5 },
    stage: { number: 4, name: "Nitro & Testing" },
    status: "approved",
  },
];

export const skillCoverage: SkillCoverageItem[] = [
  {
    skill: "Vue 3 Reactivity & Composables",
    score: 86,
    assessed: 46,
    notAssessed: 2,
  },
  {
    skill: "Pinia State & Async Patterns",
    score: 74,
    assessed: 42,
    notAssessed: 6,
  },
  {
    skill: "Nuxt 3 SSR & Data Fetching",
    score: 58,
    assessed: 39,
    notAssessed: 9,
  },
];