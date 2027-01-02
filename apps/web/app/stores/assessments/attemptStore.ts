import type { AuthResult } from "@skillmetry/core/types/auth";
import type { Attempt, SaveState } from "~/types/assessments/attempt";

const AUTOSAVE_DELAY = 600;

/** The attempt being taken. The API keeps the answers and the clock; this mirrors them while typing. */
export const useAttemptStore = defineStore("attempt", () => {
  const base = `${useRuntimeConfig().public.apiBaseUrl}/me/assessments`;
  const fail = useCandidateFailure();
  // useRequestFetch sends the candidate's cookie during server rendering.
  const request = useRequestFetch();
  /** Which assigned assessment the attempt belongs to. */
  const assessmentId = ref("");
  const attempt = ref<Attempt | null>(null);
  /** When the time is over, on this device's clock. */
  const endsAt = ref(0);
  const saveState = ref<SaveState>("saved");
  const submitted = computed(() => !!attempt.value?.submittedAt);
  const url = (id: string, path: string) => `${base}/${encodeURIComponent(id)}${path}`;

  const keep = (id: string, next: Attempt) => {
    assessmentId.value = id;
    attempt.value = next;
    endsAt.value = Date.now() + next.remainingMs;
    saveState.value = "saved";
  };

  const run = async (work: () => Promise<void>): Promise<AuthResult> => {
    try {
      await work();
      return { ok: true };
    } catch (error) {
      return fail(error);
    }
  };

  const open = async (id: string): Promise<AuthResult> => {
    // Send what is still unsaved first, so the answer includes it.
    await autosave.flush();
    if (assessmentId.value !== id) attempt.value = null;
    return run(async () => keep(id, (await request<{ attempt: Attempt }>(url(id, "/attempt"))).attempt));
  };

  const start = (id: string) =>
    run(async () => keep(id, (await atLeast($fetch<{ attempt: Attempt }>(url(id, "/start"), { method: "POST" }))).attempt));

  const autosave = createAutosave<Pick<Attempt, "answers" | "flagged">>(
    (id) =>
      id === assessmentId.value && attempt.value
        ? { answers: attempt.value.answers, flagged: attempt.value.flagged }
        : undefined,
    async (id, body) => {
      const result = await run(() => $fetch(url(id, "/attempt"), { method: "PUT", body }));
      if (result.ok) {
        saveState.value = "saved";
        return true;
      }
      saveState.value = "failed";
      // Submitted meanwhile, by the clock or in another tab: nothing more can be saved.
      if (result.code === "SUBMITTED") {
        autosave.discard(id);
        await run(async () => keep(id, (await $fetch<{ attempt: Attempt }>(url(id, "/attempt"))).attempt));
      }
      return false;
    },
    AUTOSAVE_DELAY,
  );

  const changed = () => {
    saveState.value = "saving";
    autosave.touch(assessmentId.value);
  };
  const answer = (questionId: string, value: string[]) => {
    if (!attempt.value || submitted.value) return;
    attempt.value.answers = { ...attempt.value.answers, [questionId]: value };
    changed();
  };
  const toggleFlag = (questionId: string) => {
    if (!attempt.value || submitted.value) return;
    const { flagged } = attempt.value;
    attempt.value.flagged = flagged.includes(questionId)
      ? flagged.filter((id) => id !== questionId)
      : [...flagged, questionId];
    changed();
  };

  const submit = async (): Promise<AuthResult> => {
    const id = assessmentId.value;
    await autosave.flush();
    return run(async () => {
      await atLeast($fetch(url(id, "/submit"), { method: "POST" }));
      if (attempt.value) attempt.value.submittedAt = new Date().toISOString();
      autosave.discard(id);
    });
  };

  const reset = () => {
    autosave.discard(assessmentId.value);
    assessmentId.value = "";
    attempt.value = null;
  };

  return {
    assessmentId,
    attempt,
    endsAt,
    saveState,
    submitted,
    open,
    start,
    answer,
    toggleFlag,
    submit,
    flush: () => autosave.flush(),
    reset,
  };
});
