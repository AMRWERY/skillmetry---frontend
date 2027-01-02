// Fictional sample data. Replace with reviews.api.ts once the backend endpoint exists.
import type { TestAttempt, TestDefinition } from "~/types/assessments/review";

const choice = (
  id: string,
  skill: "composition" | "pinia" | "typescript",
  weight: number,
  prompt: string,
  options: string[],
) => ({
  id,
  kind: "single" as const,
  skills: [skill],
  weight,
  prompt,
  options,
  // The first option is the right one in these samples.
  correct: [options[0]!],
});

const written = (
  id: string,
  skill: "composition" | "pinia" | "typescript",
  weight: number,
  prompt: string,
) => ({ id, kind: "short" as const, skills: [skill], weight, prompt });

export const testDefinitions: TestDefinition[] = [
  {
    id: "reactivity-quiz",
    title: "Theoretical Quiz: Reactivity & Lifecycle",
    kind: "quiz",
    skills: ["composition"],
    questions: [
      choice("r1", "composition", 25, "Which hook runs after the component is in the DOM?", ["onMounted", "onBeforeMount", "setup"]),
      choice("r2", "composition", 25, "What does computed() give you?", ["A cached derived value", "A watcher", "A plain copy"]),
      written("r3", "composition", 50, "When would you use watch instead of computed?"),
    ],
  },
  {
    id: "typescript-generics-quiz",
    title: "Quiz: TypeScript Generics",
    kind: "quiz",
    skills: ["typescript"],
    questions: [
      choice("g1", "typescript", 27, "What does T extends { id: string } require of T?", ["T has at least a string id", "T has only a string id", "T is a class", "T is a string"]),
      choice("g2", "typescript", 23, "What type does first([1, 2]) return for function first<T>(list: T[]): T?", ["number", "unknown", "any", "number[]"]),
      written("g3", "typescript", 50, "Explain when a composable should be generic."),
    ],
  },
  {
    id: "pinia-quiz",
    title: "Quiz: Pinia Stores",
    kind: "quiz",
    skills: ["pinia"],
    questions: [
      choice("p1", "pinia", 23, "What keeps reactivity when destructuring state from a store?", ["storeToRefs", "toRaw", "Object spread", "markRaw"]),
      choice("p2", "pinia", 13, "Where should an API call that changes store state live?", ["In an action", "In a getter", "In a template", "In a plugin"]),
      written("p3", "pinia", 64, "Explain how you would roll back a failed optimistic update."),
    ],
  },
  {
    id: "typed-composable",
    title: "Lab 05 — Typed data composable",
    kind: "task",
    skills: ["typescript"],
    questions: [],
  },
  {
    id: "pinia-cart",
    title: "Lab 04 — Pinia Cart & Optimistic Sync",
    kind: "task",
    skills: ["pinia"],
    questions: [],
  },
];

const empty = { marks: {}, rubric: {}, comments: {}, feedback: "" };

export const testAttempts: TestAttempt[] = [
  {
    id: "att-1",
    testId: "typed-composable",
    traineeId: "TRN-2041",
    attempt: 1,
    submittedOn: "2026-12-27",
    state: "needsReview",
    answers: {},
    work: {
      repositoryUrl: "https://github.com/acme-eng/nadia-typed-composable",
      previewUrl: "https://typed-composable.example.com",
      notes: "Retry is keyboard accessible. Tests cover loading and error.",
    },
  },
  {
    id: "att-2",
    testId: "reactivity-quiz",
    traineeId: "TRN-2038",
    attempt: 1,
    submittedOn: "2026-12-26",
    state: "needsReview",
    answers: {
      r1: ["onMounted"],
      r2: ["A watcher"],
      r3: ["When I need a side effect, such as saving a draft."],
    },
  },
  {
    id: "att-3",
    testId: "pinia-quiz",
    traineeId: "TRN-2041",
    attempt: 2,
    submittedOn: "2026-12-22",
    state: "published",
    answers: {
      p1: ["storeToRefs"],
      p2: ["In an action"],
      p3: ["Keep the previous value and restore it when the request fails."],
    },
    review: { ...empty, marks: { p3: 3 }, feedback: "Clear rollback plan.", publishedOn: "2026-12-22" },
  },
  {
    id: "att-4",
    testId: "pinia-cart",
    traineeId: "TRN-2041",
    attempt: 1,
    submittedOn: "2026-12-22",
    state: "published",
    answers: {},
    work: {
      repositoryUrl: "https://github.com/acme-eng/nadia-pinia-cart",
      previewUrl: "",
      notes: "",
    },
    review: {
      marks: {},
      rubric: { correctness: 4, structure: 3, reactivity: 4, readability: 3, accessibility: 3, errors: 2 },
      comments: { errors: "Tighten the error type on useCartSync." },
      feedback: "Clean store decomposition and solid rollback handling.",
      publishedOn: "2026-12-22",
    },
  },
  {
    id: "att-5",
    testId: "typescript-generics-quiz",
    traineeId: "TRN-2041",
    attempt: 1,
    submittedOn: "2026-12-20",
    state: "published",
    answers: {
      g1: ["T has at least a string id"],
      g2: ["unknown"],
      g3: ["When the data type differs between callers."],
    },
    review: { ...empty, marks: { g3: 2 }, feedback: "Practise inference from arguments.", publishedOn: "2026-12-20" },
  },
  {
    id: "att-6",
    testId: "reactivity-quiz",
    traineeId: "TRN-2041",
    attempt: 1,
    submittedOn: "2026-12-16",
    state: "published",
    answers: {
      r1: ["onMounted"],
      r2: ["A cached derived value"],
      r3: ["For side effects."],
    },
    review: { ...empty, marks: { r3: 3 }, feedback: "Good mental model.", publishedOn: "2026-12-16" },
  },
  {
    id: "att-7",
    testId: "pinia-quiz",
    traineeId: "TRN-2041",
    attempt: 1,
    submittedOn: "2026-12-01",
    state: "published",
    answers: {
      p1: ["storeToRefs"],
      p2: ["In a getter"],
      p3: ["Reload the page."],
    },
    review: { ...empty, marks: { p3: 2 }, feedback: "Revisit actions and rollback.", publishedOn: "2026-12-01" },
  },
];
