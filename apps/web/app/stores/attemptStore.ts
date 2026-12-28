import type { Attempt } from "~/types/portal";

/** Demo attempts, one per test and try, kept in a cookie so a reload loses nothing. */
export const useAttemptStore = defineStore("attempt", () => {
  const attempts = useCookie<Record<string, Attempt>>("skillmetry_attempts", {
    default: () => ({}),
  });

  const get = (key: string): Attempt | undefined => attempts.value[key];
  const isSubmitted = (key: string) => !!get(key)?.submittedAt;

  const start = (key: string) => {
    attempts.value[key] ??= { startedAt: Date.now(), answers: {}, flagged: [] };
  };
  const answer = (key: string, questionId: string, value: string[]) => {
    const attempt = get(key);
    if (attempt && !attempt.submittedAt) attempt.answers[questionId] = value;
  };
  const toggleFlag = (key: string, questionId: string) => {
    const attempt = get(key);
    if (!attempt) return;
    attempt.flagged = attempt.flagged.includes(questionId)
      ? attempt.flagged.filter((id) => id !== questionId)
      : [...attempt.flagged, questionId];
  };
  // Submitting twice keeps the first submission time.
  const submit = (key: string) => {
    const attempt = get(key);
    if (attempt) attempt.submittedAt ??= Date.now();
  };
  const reset = () => {
    attempts.value = {};
  };

  return { get, isSubmitted, start, answer, toggleFlag, submit, reset };
});
