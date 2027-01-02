import type {
  Assignment,
  Course,
  Retest,
  SkillScore,
} from "@skillmetry/core/types/learning";
import type { Assessment, Feedback, Question, SkillResult } from "~/types/assessments/assessment";
import type { PracticalTask } from "~/types/assessments/attempt";
import type { RoadmapStage } from "~/types/learning/roadmap";
import type { TraineeAccount } from "~/types/auth/profile";

// Demo data for one trainee, consistent with the staff app. Only published, trainee-visible information belongs here.
export const account: TraineeAccount = {
  id: "TRN-2041",
  cohort: "Q4-A",
  evaluator: "Amr Mohamed",
  startedOn: "2026-11-18",
};

export const roadmapProgress = 64;

export const assessments: Assessment[] = [
  {
    id: "typescript-checkpoint",
    title: "Checkpoint: TypeScript for Vue",
    summary: "Props, emits, generics and narrowing inside components.",
    minutes: 20,
    dueOn: "2027-01-08",
    questionCount: 6,
    state: "open",
  },
  {
    id: "reactivity-quiz",
    title: "Theoretical Quiz: Reactivity & Lifecycle",
    summary: "Refs, computed values, watchers and lifecycle hooks.",
    minutes: 25,
    dueOn: "2026-12-18",
    questionCount: 12,
    state: "published",
    score: 88,
    publishedOn: "2026-12-16",
  },
  {
    id: "typescript-generics-quiz",
    title: "Quiz: TypeScript Generics",
    summary: "Generic composables, constraints and inference.",
    minutes: 10,
    dueOn: "2026-12-20",
    questionCount: 3,
    state: "published",
    score: 52,
    publishedOn: "2026-12-20",
  },
  {
    id: "pinia-quiz",
    title: "Quiz: Pinia Stores",
    summary: "State, getters, actions and store composition.",
    minutes: 10,
    dueOn: "2026-12-22",
    questionCount: 3,
    state: "published",
    score: 84,
    publishedOn: "2026-12-22",
  },
];

const checkpointQuestions: Question[] = [
  {
    id: "q1",
    kind: "single",
    section: "TypeScript",
    prompt:
      "Which declaration types a component prop named items as a list of strings?",
    options: [
      "defineProps<{ items: string[] }>()",
      "defineProps<{ items: String }>()",
      "defineProps(items: string[])",
      "defineProps<string[]>()",
    ],
  },
  {
    id: "q2",
    kind: "single",
    section: "Vue reactivity",
    prompt: "What does this log?",
    code: "const count = ref(1);\nconst double = computed(() => count.value * 2);\ncount.value = 3;\nconsole.log(double.value);",
    options: ["2", "3", "6", "undefined"],
  },
  {
    id: "q3",
    kind: "multiple",
    section: "Narrowing",
    prompt:
      "Which of these narrow a value of type string | number? Choose all that apply.",
    options: [
      "typeof value === 'string'",
      "value as string",
      "Number.isInteger(value)",
      "A user-defined type guard",
    ],
  },
  {
    id: "q4",
    kind: "single",
    section: "Components",
    prompt:
      "A child needs to tell its parent that a row was removed. What should it use?",
    options: [
      "Mutate the prop",
      "Emit a typed event",
      "Write to window",
      "Call the parent's method through $parent",
    ],
  },
  {
    id: "q5",
    kind: "single",
    section: "Generics",
    prompt:
      "True or false: a generic component can infer its type parameter from the props it receives.",
    options: ["True", "False"],
  },
  {
    id: "q6",
    kind: "short",
    section: "Debugging",
    prompt:
      "A composable returns data typed as any. Explain how you would give it a useful type and why that matters.",
  },
];

const genericsQuestions: Question[] = [
  {
    id: "g1",
    kind: "single",
    section: "Generics",
    prompt: "What does T extends { id: string } require of T?",
    options: [
      "T has at least a string id",
      "T has only a string id",
      "T is a class",
      "T is a string",
    ],
  },
  {
    id: "g2",
    kind: "single",
    section: "Generics",
    prompt: "What type does first([1, 2]) return for function first<T>(list: T[]): T?",
    options: ["number", "unknown", "any", "number[]"],
  },
  {
    id: "g3",
    kind: "short",
    section: "Generics",
    prompt: "Explain when a composable should be generic.",
  },
];

const piniaQuestions: Question[] = [
  {
    id: "p1",
    kind: "single",
    section: "Pinia",
    prompt: "What keeps reactivity when destructuring state from a store?",
    options: ["storeToRefs", "toRaw", "Object spread", "markRaw"],
  },
  {
    id: "p2",
    kind: "single",
    section: "Pinia",
    prompt: "Where should an API call that changes store state live?",
    options: ["In an action", "In a getter", "In a template", "In a plugin"],
  },
  {
    id: "p3",
    kind: "short",
    section: "Pinia",
    prompt: "Explain how you would roll back a failed optimistic update.",
  },
];

export const questionsByTest: Record<string, Question[]> = {
  "typescript-checkpoint": checkpointQuestions,
  "typescript-generics-quiz": genericsQuestions,
  "pinia-quiz": piniaQuestions,
};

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
];

export const retests: Retest[] = [
  {
    id: "rt-1",
    traineeId: "TRN-2041",
    testId: "typescript-generics-quiz",
    trigger: { type: "courses", assignmentIds: ["a-101", "a-102"] },
  },
];

/** Published results of tests that have already been re-taken. */
export const comparisons: { testId: string; first: SkillScore[]; latest: SkillScore[] }[] = [
  {
    testId: "pinia-quiz",
    first: [{ skill: "pinia", score: 55 }],
    latest: [{ skill: "pinia", score: 84 }],
  },
];

export const tasks: PracticalTask[] = [
  {
    id: "typed-composable",
    title: "Lab 05 — Typed data composable",
    brief:
      "Build a composable that loads a product list and exposes loading, error and data states with precise types.",
    dueOn: "2027-01-12",
    requirements: [
      "No any in the public return type",
      "Loading, empty and error states are visible",
      "At least three unit tests with Vitest",
      "Keyboard accessible retry action",
    ],
  },
];

export const skills: SkillResult[] = [
  {
    skill: "Vue 3 Composition API",
    score: 88,
    verified: 4,
    expected: 4,
    assessedOn: "2026-12-16",
  },
  {
    skill: "Pinia State Management",
    score: 84,
    verified: 3,
    expected: 3,
    assessedOn: "2026-12-22",
  },
  {
    skill: "TypeScript for Vue Components",
    score: 68,
    verified: 2,
    expected: 3,
    assessedOn: "2026-12-22",
  },
  {
    skill: "Nuxt 3 SSR & Route Middleware",
    score: null,
    verified: 0,
    expected: 3,
  },
];

export const feedback: Feedback[] = [
  {
    title: "Lab 04 — Pinia Cart & Optimistic Sync",
    date: "2026-12-22",
    body: "Clean store decomposition and solid rollback handling on failed API mutations. Before moving into Nuxt 3 composables, tighten generic return types on useCartSync so error states narrow without type assertions.",
  },
];

export const stages: RoadmapStage[] = [
  {
    number: 1,
    name: "JS & DOM",
    state: "done",
    modules: [
      {
        title: "Scope, closures and async JavaScript",
        state: "done",
        resources: ["MDN: Closures", "MDN: Using promises"],
      },
      {
        title: "DOM events and accessible forms",
        state: "done",
        resources: ["MDN: Event delegation", "W3C WAI: Forms tutorial"],
      },
    ],
  },
  {
    number: 2,
    name: "Vue 3 & Pinia",
    state: "current",
    modules: [
      {
        title: "Composition API and composables",
        state: "done",
        resources: ["Vue docs: Composables"],
      },
      {
        title: "State with Pinia",
        state: "done",
        resources: ["Pinia docs: Core concepts"],
      },
      {
        title: "Typing components and composables",
        state: "current",
        resources: [
          "Vue docs: TypeScript with Composition API",
          "TypeScript handbook: Generics",
        ],
      },
    ],
  },
  {
    number: 3,
    name: "Nuxt 3 SSR",
    state: "locked",
    modules: [
      {
        title: "Data fetching and the server/client boundary",
        state: "locked",
        resources: [],
      },
      {
        title: "Route middleware and server routes",
        state: "locked",
        resources: [],
      },
    ],
  },
];