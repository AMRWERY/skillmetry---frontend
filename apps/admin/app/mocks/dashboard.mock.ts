// Fictional sample data. Replace with dashboard.api.ts once the backend endpoint exists.
import type { DashboardData } from "~/types/system/dashboard";

export const dashboardMock: DashboardData = {
  totalTrainees: 48,
  notAssessed: 6,
  reviewsWaiting: 14,
  stages: [
    { stage: 1, area: "foundations", completed: 46, total: 48 },
    { stage: 2, area: "vueCore", completed: 41, total: 48 },
    { stage: 3, area: "pinia", completed: 33, total: 48 },
    { stage: 4, area: "nuxtSsr", completed: 24, total: 48 },
  ],
  reviews: [
    {
      id: "r1",
      trainee: "Nadia Mansour",
      kind: "practical",
      task: "Nuxt SSR Hydration Lab",
      priority: "high",
      status: "awaitingReview",
    },
    {
      id: "r2",
      trainee: "Claire Moreau",
      kind: "theory",
      task: "Reactivity & Watchers",
      priority: "high",
      status: "calibration",
    },
    {
      id: "r3",
      trainee: "Omar Al-Zahrani",
      kind: "practical",
      task: "Pinia Cart Store (PR #146)",
      priority: "normal",
      status: "awaitingReview",
    },
    {
      id: "r4",
      trainee: "Rami Khoury",
      kind: "practical",
      task: "Vitest Component Suite",
      priority: "normal",
      status: "awaitingReview",
    },
  ],
  activity: [
    {
      id: "a1",
      type: "approved",
      minutesAgo: 18,
      params: {
        actor: "Amr Mohamed",
        trainee: "Tariq Al-Harbi",
        stage: "Vue 3 Components",
        score: 84,
      },
    },
    {
      id: "a2",
      type: "submitted",
      minutesAgo: 60,
      params: {
        trainee: "Nadia Mansour",
        task: "Nuxt SSR Hydration Lab (PR #149)",
      },
    },
    {
      id: "a3",
      type: "calibration",
      minutesAgo: 180,
      params: { trainee: "Claire Moreau", score: 38 },
    },
    {
      id: "a4",
      type: "enrolled",
      minutesAgo: 300,
      params: { trainee: "Youssef Benali" },
    },
  ],
  gaps: [
    {
      skill: "Nuxt 3 SSR & Hydration",
      below: 12,
      notAssessed: 6,
      tone: "danger",
    },
    {
      skill: "Vitest & Component Testing",
      below: 9,
      notAssessed: 4,
      tone: "warning",
    },
    {
      skill: "Pinia Async & Error Boundaries",
      below: 7,
      notAssessed: 2,
      tone: "neutral",
    },
    {
      skill: "TypeScript Props & Emits",
      below: 5,
      notAssessed: 0,
      tone: "success",
    },
  ],
};