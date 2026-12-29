import type { BankQuestion, QuestionStatus } from "@skillmetry/core/types/authoring";
import { bankQuestions } from "~/mocks/question.mock";

export const useQuestionStore = defineStore("question", () => {
  const questions = ref<BankQuestion[]>(structuredClone(bankQuestions));

  const find = (id: string) => questions.value.find((item) => item.id === id);

  /** Published and archived questions are locked, so assessments cannot change under anyone. */
  const saveDraft = (input: BankQuestion, next?: QuestionStatus) => {
    const current = find(input.id);
    if (current && !["draft", "inReview"].includes(current.status)) return false;
    if (saveIssues(input, next ?? current?.status ?? "draft").length) return false;
    const question: BankQuestion = {
      ...(JSON.parse(JSON.stringify(input)) as BankQuestion),
      title: input.title.trim(),
      status: current?.status ?? "draft",
      updatedOn: todayIso(),
    };
    useAuditStore().record(current ? "updated" : "created", "question", question.title, current, question);
    if (current) Object.assign(current, question);
    else questions.value.unshift(question);
    return true;
  };

  const move = (id: string, status: QuestionStatus) => {
    const question = find(id);
    if (!question || !canMove(question.status, status)) return false;
    if ((status === "inReview" || status === "published") && questionIssues(question).length)
      return false;
    const action =
      status === "published" ? "published" : status === "archived" ? "archived" : "statusChanged";
    useAuditStore().record(action, "question", question.title, { status: question.status }, { status });
    question.status = status;
    question.updatedOn = todayIso();
    return true;
  };

  const copyAsDraft = (id: string) => {
    const source = find(id);
    if (!source) return;
    const copy: BankQuestion = {
      ...(JSON.parse(JSON.stringify(source)) as BankQuestion),
      id: `q-${Date.now()}`,
      status: "draft",
      updatedOn: todayIso(),
    };
    questions.value.unshift(copy);
    useAuditStore().record("created", "question", copy.title);
    return copy.id;
  };

  return { questions, find, saveDraft, move, copyAsDraft };
});
