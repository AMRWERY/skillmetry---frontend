import type { AuthResult } from "@skillmetry/core/types/auth";
import type { PasswordRequest } from "~/types/auth/password-request";

/** Candidates who asked the admin to reset their password. */
export const usePasswordRequestStore = defineStore("passwordRequest", () => {
  const base = `${useRuntimeConfig().public.apiBaseUrl}/admin/password-requests`;
  const auth = useAuthStore();
  const fail = useAdminFailure();
  const requests = ref<PasswordRequest[]>([]);
  /** Why the list could not be loaded; "" when it was. */
  const failure = ref("");

  const load = async () => {
    try {
      requests.value = (await $fetch<{ requests: PasswordRequest[] }>(base)).requests;
      failure.value = "";
    } catch (error) {
      const result = await fail(error);
      if (!result.ok) failure.value = result.code;
    }
  };

  const act = async (path: string, method: "POST" | "DELETE", body?: Record<string, string>): Promise<AuthResult> => {
    let result: AuthResult = { ok: true };
    try {
      await atLeast($fetch(`${base}${path}`, { method, body }));
    } catch (error) {
      result = await fail(error);
    }
    // Reload either way, so a request handled elsewhere disappears.
    if (auth.signedIn) await load();
    return result;
  };

  const reset = (id: string, password: string) => act(`/${id}/reset`, "POST", { password });
  const dismiss = (id: string) => act(`/${id}`, "DELETE");

  return { requests, failure, load, reset, dismiss };
});
