import type { AuthResult } from "@skillmetry/core/types/auth";

/** Turns a failed admin request into a result, and sends an ended session back to sign-in. Call in store setup. */
export function useAdminFailure() {
  const auth = useAuthStore();
  const localePath = useLocalePath();

  return async (error: unknown): Promise<AuthResult> => {
    const reason = apiFailure(error);
    if (reason.code === "UNAUTHENTICATED") {
      auth.user = null;
      await navigateTo(localePath("/auth/sign-in"));
    }
    return { ok: false, ...reason };
  };
}
