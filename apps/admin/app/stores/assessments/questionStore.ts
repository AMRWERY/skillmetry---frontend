import type { BankQuestion, QuestionStatus } from "@skillmetry/core/types/authoring";
import type { SaveResult } from "~/types/assessments/assessment";

/** The question bank. The server enforces the same rules and keeps the answer keys. */
export const useQuestionStore = defineStore("question", () => {
  const base = `${useRuntimeConfig().public.apiBaseUrl}/admin/questions`;
  const fail = useAdminFailure();
  // useRequestFetch sends the admin's cookie during server rendering.
  const request = useRequestFetch();
  const questions = ref<BankQuestion[]>([]);
  /** Why the last load or change failed; "" when it did not. */
  const failure = ref("");

  const find = (id: string) => questions.value.find((item) => item.id === id);

  const load = async () => {
    try {
      questions.value = (await request<{ questions: BankQuestion[] }>(base)).questions;
      failure.value = "";
    } catch (error) {
      const result = await fail(error);
      if (!result.ok) failure.value = result.code;
    }
  };

  const send = async (path: string, method: "POST" | "PUT", body: object): Promise<SaveResult> => {
    try {
      const { question } = await atLeast($fetch<{ question: BankQuestion }>(`${base}${path}`, { method, body }));
      const current = find(question.id);
      const action = !current
        ? "created"
        : current.status === question.status
          ? "updated"
          : question.status === "published" || question.status === "archived"
            ? question.status
            : "statusChanged";
      useAuditStore().record(action, "question", question.title, current, question);
      if (current) Object.assign(current, question);
      else questions.value.unshift(question);
      failure.value = "";
      return { ok: true, id: question.id };
    } catch (error) {
      return fail(error);
    }
  };

  /** Published and archived questions are locked, so assessments cannot change under anyone. */
  const saveDraft = async (input: BankQuestion, next?: QuestionStatus): Promise<SaveResult> => {
    const current = find(input.id);
    const status = next ?? current?.status ?? "draft";
    const body = { question: { ...input, title: input.title.trim() }, status };
    return current ? send(`/${current.id}`, "PUT", body) : send("", "POST", body);
  };

  const move = async (id: string, status: QuestionStatus) => {
    const result = await send(`/${id}/status`, "POST", { status });
    if (!result.ok) failure.value = result.code;
    return result.ok;
  };

  const copyAsDraft = async (id: string) => {
    const source = find(id);
    if (!source) return;
    const result = await send("", "POST", { question: source, status: "draft" });
    if (!result.ok) failure.value = result.code;
    return result.id;
  };

  return { questions, failure, find, load, saveDraft, move, copyAsDraft };
});
