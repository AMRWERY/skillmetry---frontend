// Fictional sample data. Replace with questions.api.ts once the backend endpoint exists.
import type { BankQuestion } from "@skillmetry/core/types/authoring";
import { testDefinitions } from "~/mocks/review.mock";

const base: Omit<BankQuestion, "id" | "title" | "prompt" | "type"> = {
  code: "",
  codeLanguage: "ts",
  options: [],
  skills: [],
  difficulty: "medium",
  points: 10,
  minutes: 3,
  tags: [],
  explanation: "",
  answer: [],
  requirements: [],
  criteria: [],
  status: "published",
  updatedOn: "2026-12-10",
};

const fromTests: BankQuestion[] = testDefinitions.flatMap((test): BankQuestion[] =>
  test.kind === "task"
    ? [
        {
          ...base,
          id: test.id,
          title: test.title,
          prompt: `Build and submit: ${test.title}`,
          type: "practical" as const,
          skills: test.skills.map((skillId) => ({ skillId, weight: 1 })),
          difficulty: "hard" as const,
          points: 100,
          minutes: 90,
          requirements: ["Handle loading, empty and error states", "Submit a repository link"],
          criteria: ["Works as described", "Typed without any", "Keyboard accessible"],
        },
      ]
    : test.questions.map((question) => {
        const options = (question.options ?? []).map((text, index) => ({ id: `o${index + 1}`, text }));
        return {
          ...base,
          id: question.id,
          title: question.prompt,
          prompt: question.prompt,
          type: question.kind,
          options,
          answer: options.filter((option) => question.correct?.includes(option.text)).map((option) => option.id),
          skills: question.skills.map((skillId) => ({ skillId, weight: 1 })),
          points: question.weight,
        };
      }),
);

export const bankQuestions: BankQuestion[] = [
  ...fromTests,
  {
    ...base,
    id: "q-hydration",
    title: "Explain SSR hydration",
    prompt: "Why can a hydration mismatch happen, and how would you fix it?",
    type: "short",
    skills: [{ skillId: "nuxtSsr", weight: 1 }],
    status: "inReview",
  },
  {
    ...base,
    id: "q-output",
    title: "Output of a computed",
    prompt: "What does this log?",
    type: "codeOutput",
    code: "const n = ref(1)\nconst d = computed(() => n.value * 2)\nn.value = 3\nconsole.log(d.value)",
    answer: ["6"],
    skills: [{ skillId: "composition", weight: 1 }],
    difficulty: "easy",
  },
  {
    ...base,
    id: "q-debug",
    title: "Lost reactivity",
    prompt: "The count never updates. Explain the fix.",
    type: "debugging",
    code: "const { count } = useCounterStore()",
    skills: [{ skillId: "pinia", weight: 1 }],
    status: "draft",
  },
  {
    ...base,
    id: "q-truefalse",
    title: "Props are read-only",
    prompt: "A child component may assign to its props.",
    type: "trueFalse",
    options: [
      { id: "o1", text: "True" },
      { id: "o2", text: "False" },
    ],
    answer: ["o2"],
    skills: [{ skillId: "composition", weight: 1 }],
    difficulty: "easy",
  },
  {
    ...base,
    id: "q-multiple",
    title: "Flex alignment",
    prompt: "Which properties align items in a flex container?",
    type: "multiple",
    options: [
      { id: "o1", text: "align-items" },
      { id: "o2", text: "justify-content" },
      { id: "o3", text: "float" },
    ],
    answer: ["o1", "o2"],
    skills: [{ skillId: "css-layout", weight: 1 }],
  },
  {
    ...base,
    id: "q-old",
    title: "Options API lifecycle",
    prompt: "Name the Options API mounted hook.",
    type: "short",
    skills: [{ skillId: "composition", weight: 1 }],
    status: "archived",
  },
];
