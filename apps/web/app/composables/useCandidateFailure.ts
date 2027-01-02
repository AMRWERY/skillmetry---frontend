import type { AuthResult } from "@skillmetry/core/types/auth";

/** Turns a failed candidate request into a result, and forgets a session the API has ended. Call in store setup. */
export function useCandidateFailure() {
  const auth = useAuthStore();

  return (error: unknown): Extract<AuthResult, { ok: false }> => {
    const reason = apiFailure(error);
    if (reason.code === "UNAUTHENTICATED") auth.user = null;
    return { ok: false, ...reason };
  };
}
