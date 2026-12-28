import type { Attempt } from "~/types/portal";

/** The one open demo attempt, kept in a cookie so a reload or a closed tab loses nothing. */
export const useAttemptStore = defineStore("attempt", () => {
  const attempt = useCookie<Attempt | null>("skillmetry_attempt", {
    default: () => null,
  });
  const submitted = computed(() => !!attempt.value?.submittedAt);

  const start = () => {
    attempt.value ??= { startedAt: Date.now(), answers: {}, flagged: [] };
  };
  const answer = (questionId: string, value: string[]) => {
    if (attempt.value && !submitted.value)
      attempt.value.answers[questionId] = value;
  };
  const toggleFlag = (questionId: string) => {
    if (!attempt.value) return;
    const { flagged } = attempt.value;
    attempt.value.flagged = flagged.includes(questionId)
      ? flagged.filter((id) => id !== questionId)
      : [...flagged, questionId];
  };
  // Submitting twice keeps the first submission time.
  const submit = () => {
    if (attempt.value) attempt.value.submittedAt ??= Date.now();
  };
  const reset = () => {
    attempt.value = null;
  };

  return { attempt, submitted, start, answer, toggleFlag, submit, reset };
});