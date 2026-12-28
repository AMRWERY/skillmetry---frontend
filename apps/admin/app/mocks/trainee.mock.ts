// Fictional sample data. Replace with trainees.api.ts once the backend endpoint exists.
import type { Trainee, TraineeProfile } from "~/types/trainee";

export const traineeTotal = 48;

export const trainees: Trainee[] = [
  {
    id: "TRN-2041",
    name: "Nadia Mansour",
    cohort: "Q4-A",
    stage: { number: 3, name: "Nuxt 3 SSR" },
    assessment: { name: "Hydration Lab", score: 88, verified: 4, expected: 4 },
    roadmapProgress: 72,
    evaluator: "Layla Mansour",
    status: "awaitingApproval",
    minutesSinceActivity: 60,
  },
  {
    id: "TRN-2038",
    name: "Tariq Al-Harbi",
    cohort: "Q4-A",
    stage: { number: 2, name: "Vue 3 Core" },
    assessment: { name: "Slots & Emits", score: 84, verified: 4, expected: 5 },
    roadmapProgress: 58,
    evaluator: "Layla Mansour",
    status: "active",
    minutesSinceActivity: 18,
  },
  {
    id: "TRN-2035",
    name: "Claire Moreau",
    cohort: "Q4-B",
    stage: { number: 1, name: "Foundations" },
    assessment: { name: "Watchers Quiz", score: 38, verified: 3, expected: 5 },
    roadmapProgress: 31,
    evaluator: "Karim Haddad",
    status: "needsCalibration",
    minutesSinceActivity: 180,
  },
  {
    id: "TRN-2044",
    name: "Youssef Benali",
    cohort: "Q4-B",
    stage: null,
    assessment: {
      name: "Baseline Diagnostic",
      score: null,
      verified: 0,
      expected: 5,
    },
    roadmapProgress: null,
    evaluator: null,
    status: "notAssessed",
    minutesSinceActivity: 300,
  },
  {
    id: "TRN-2031",
    name: "Lina Haddad",
    cohort: "Q4-A",
    stage: { number: 4, name: "Nitro & Tests" },
    assessment: { name: "Vitest Suite", score: 92, verified: 5, expected: 5 },
    roadmapProgress: 94,
    evaluator: "Karim Haddad",
    status: "active",
    minutesSinceActivity: 1440,
  },
];

/** Only one trainee has a filled-in profile; the others show empty states. */
export const traineeProfiles: Record<string, TraineeProfile> = {
  "TRN-2041": {
    email: "nadia.mansour@acme-eng.internal",
    startedOn: "2026-11-18",
    currentStage: { number: 2, name: "Vue 3 Composition" },
    assessmentCount: 6,
    recommendation: {
      stage: 3,
      title: "Nuxt 3 SSR & Data Fetching",
      signal: 83,
      confidence: "high",
      reason:
        "Nadia scored 88% on Composition API & Reactivity and 84% on Pinia State Management across 7 verified coding artifacts. TypeScript Generics is at 68%, so Stage 3 includes a guided typed-composable warm-up.",
      generatedOn: "2026-12-23",
      rubric: "v3.5",
    },
    roadmap: {
      progress: 64,
      stages: [
        { number: 1, name: "JS & DOM" },
        { number: 2, name: "Vue 3 & Pinia" },
        { number: 3, name: "Nuxt 3 SSR" },
      ],
    },
    submission: {
      title: "Lab 04 — Pinia Cart & Optimistic Sync",
      submittedOn: "2026-12-22",
      passed: 12,
      total: 12,
      score: 84,
    },
    skills: [
      { skill: "Vue 3 Composition API", score: 88, verified: 4, expected: 4 },
      { skill: "Pinia State Management", score: 84, verified: 3, expected: 3 },
      {
        skill: "TypeScript for Vue Components",
        score: 68,
        verified: 2,
        expected: 3,
      },
      {
        skill: "Nuxt 3 SSR & Route Middleware",
        score: null,
        verified: 0,
        expected: 3,
        awaitingStage: 3,
      },
    ],
    timeline: [
      {
        id: "e1",
        title: "Stage 3 recommendation generated",
        date: "2026-12-23",
        detail: "Awaiting Layla Mansour",
        tone: "primary",
      },
      {
        id: "e2",
        title: "Pinia Cart lab reviewed (84%)",
        date: "2026-12-22",
        detail: "Trainee-visible feedback published",
        tone: "success",
      },
      {
        id: "e3",
        title: "Theoretical Quiz: Reactivity & Lifecycle (88%)",
        date: "2026-12-16",
        detail: "Auto-graded",
        tone: "neutral",
      },
      {
        id: "e4",
        title: "Promoted to Stage 2 — Vue 3 Composition",
        date: "2026-12-02",
        detail: "Approved by Layla Mansour",
        tone: "neutral",
      },
    ],
    feedback: {
      title: "Lab 04 — Pinia Cart & Optimistic Sync",
      date: "2026-12-22",
      body: "Clean store decomposition and solid rollback handling on failed API mutations. Before moving into Nuxt 3 composables, tighten generic return types on useCartSync so error states narrow without type assertions.",
    },
    privateNote: {
      author: "Layla Mansour",
      date: "2026-12-22",
      body: "Strong reactive mental model, but tends to reach for `any` under time pressure. Pair with a senior frontend mentor for 30 minutes on TypeScript generics before unlocking Nuxt server-route labs.",
    },
  },
};