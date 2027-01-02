import type { TaskSubmission } from "~/types/assessments/attempt";

export const useTaskStore = defineStore("task", () => {
  const submissions = useCookie<Record<string, TaskSubmission>>("skillmetry_tasks", {
    default: () => ({}),
  });

  const get = (key: string): TaskSubmission | undefined => submissions.value[key];
  const submit = (key: string, values: Omit<TaskSubmission, "submittedOn">) => {
    submissions.value[key] = { ...values, submittedOn: todayIso() };
  };
  const reset = () => {
    submissions.value = {};
  };

  return { get, submit, reset };
});
