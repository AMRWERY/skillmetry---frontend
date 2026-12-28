import type {
  Assessment,
  Feedback,
  PracticalTask,
  Question,
  RoadmapStage,
  SkillResult,
  TraineeAccount,
} from "~/types/portal";

// Demo data for one trainee, consistent with the staff app. Only published, trainee-visible information belongs here.
export const account: TraineeAccount = {
  name: "Nadia Mansour",
  email: "nadia.mansour@acme-eng.internal",
  id: "TRN-2041",
  cohort: "Q4-A",
  evaluator: "Layla Mansour",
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
];

export const questions: Question[] = [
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