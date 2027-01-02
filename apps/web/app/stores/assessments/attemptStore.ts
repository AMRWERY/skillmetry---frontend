import type { Attempt } from "~/types/assessments/attempt";

type Timing = Pick<Attempt, "startedAt" | "submittedAt">;
type Work = Pick<Attempt, "answers" | "flagged">;

const STORAGE_KEY = "skillmetry_answers";

/**
 * Demo attempts, one per test and try. Times go in a cookie so the server can guard the pages;
 * answers go in localStorage, because browsers silently drop a cookie over about 4 KB.
 */
export const useAttemptStore = defineStore("attempt", () => {
  const timings = useCookie<Record<string, Timing>>("skillmetry_attempts", {
    default: () => ({}),
  });
  const work = ref<Record<string, Work>>({});

  let loaded = false;
  const load = () => {
    if (loaded || !import.meta.client) return;
    loaded = true;
    try {
      work.value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    } catch {
      work.value = {};
    }
  };
  // After hydration, so the first client render matches the server's.
  if (import.meta.client) onNuxtReady(load);
  const persist = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(work.value));

  const get = (key: string): Attempt | undefined => {
    const timing = timings.value[key];
    return timing && { answers: {}, flagged: [], ...work.value[key], ...timing };
  };
  const isSubmitted = (key: string) => !!timings.value[key]?.submittedAt;

  /** The saved work of an attempt that can still be changed. */
  const editable = (key: string) => {
    load();
    if (!timings.value[key] || isSubmitted(key)) return;
    return (work.value[key] ??= { answers: {}, flagged: [] });
  };

  const start = (key: string) => {
    timings.value[key] ??= { startedAt: Date.now() };
  };
  const answer = (key: string, questionId: string, value: string[]) => {
    const entry = editable(key);
    if (!entry) return;
    entry.answers[questionId] = value;
    persist();
  };
  const toggleFlag = (key: string, questionId: string) => {
    const entry = editable(key);
    if (!entry) return;
    entry.flagged = entry.flagged.includes(questionId)
      ? entry.flagged.filter((id) => id !== questionId)
      : [...entry.flagged, questionId];
    persist();
  };
  // Submitting twice keeps the first submission time.
  const submit = (key: string) => {
    const timing = timings.value[key];
    if (timing) timing.submittedAt ??= Date.now();
  };
  const reset = () => {
    timings.value = {};
    work.value = {};
    localStorage.removeItem(STORAGE_KEY);
  };

  return { get, isSubmitted, start, answer, toggleFlag, submit, reset };
});
