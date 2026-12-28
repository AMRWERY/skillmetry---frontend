// Fictional sample data. Keep in step with apps/web/app/mocks/portal.mock.ts.
import type { Assignment, Course, Retest } from "@skillmetry/core/types/learning";

export const courses: Course[] = [
  {
    id: "c-ts-generics",
    title: "TypeScript handbook: Generics",
    kind: "docs",
    url: "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    skill: "typescript",
    minutes: 40,
    description: "Type parameters, constraints and inference.",
  },
  {
    id: "c-ts-vue",
    title: "Vue with TypeScript",
    kind: "video",
    url: "https://vuejs.org/guide/typescript/composition-api.html",
    skill: "typescript",
    minutes: 30,
    description: "Typing props, emits, refs and composables.",
  },
  {
    id: "c-pinia",
    title: "Pinia core concepts",
    kind: "course",
    url: "https://pinia.vuejs.org/core-concepts/",
    skill: "pinia",
    minutes: 60,
    description: "Stores, state, getters and actions.",
  },
  {
    id: "c-nuxt-data",
    title: "Nuxt data fetching",
    kind: "article",
    url: "https://nuxt.com/docs/getting-started/data-fetching",
    skill: "nuxtSsr",
    minutes: 45,
    description: "useFetch, useAsyncData and the server boundary.",
  },
];

const assigned = { traineeId: "TRN-2041", assignedOn: "2026-12-23", dueOn: "2027-01-05" };
const genericsReason = "Your TypeScript generics score was 52%.";

export const assignments: Assignment[] = [
  { ...assigned, id: "a-101", courseId: "c-ts-generics", reason: genericsReason, status: "done" },
  { ...assigned, id: "a-102", courseId: "c-ts-vue", reason: genericsReason, status: "inProgress" },
  { ...assigned, id: "a-103", courseId: "c-pinia", reason: "Your first Pinia quiz scored 55%.", status: "done" },
  {
    id: "a-104",
    courseId: "c-nuxt-data",
    traineeId: "TRN-2035",
    reason: "Watchers quiz scored 38%; start with data flow.",
    assignedOn: "2026-12-10",
    dueOn: "2026-12-22",
    status: "notStarted",
  },
];

export const retests: Retest[] = [
  {
    id: "rt-1",
    traineeId: "TRN-2041",
    testId: "typescript-generics-quiz",
    trigger: { type: "courses", assignmentIds: ["a-101", "a-102"] },
  },
];
