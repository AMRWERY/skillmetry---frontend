import type { TaskSubmission } from "~/types/portal";

export const useTaskStore = defineStore("task", () => {
  const submission = useCookie<TaskSubmission | null>("skillmetry_task", {
    default: () => null,
  });

  const submit = (values: Omit<TaskSubmission, "submittedOn">) => {
    submission.value = {
      ...values,
      submittedOn: new Date().toISOString().slice(0, 10),
    };
  };
  const reset = () => {
    submission.value = null;
  };

  return { submission, submit, reset };
});