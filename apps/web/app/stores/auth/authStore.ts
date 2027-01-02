import type { AuthResult, AuthUser } from "@skillmetry/core/types/auth";

/** The candidate's session. The API holds it in an HttpOnly cookie; this only mirrors who it belongs to. */
export const useAuthStore = defineStore("auth", () => {
  const base = `${useRuntimeConfig().public.apiBaseUrl}/auth`;
  const user = ref<AuthUser | null>(null);
  const loaded = ref(false);
  const signedIn = computed(() => user.value !== null);

  const fetchUser = async () => {
    // useRequestFetch sends the visitor's cookie during server rendering.
    const request = useRequestFetch();
    try {
      user.value = (await request<{ user: AuthUser }>(`${base}/me`)).user;
      loaded.value = true;
    } catch (error) {
      user.value = null;
      // An unreachable API is not an answer, so the browser asks again.
      loaded.value = apiFailure(error).code === "UNAUTHENTICATED";
    }
  };

  const send = async (path: string, body: Record<string, string>, method: "POST" | "PATCH" = "POST"): Promise<AuthResult> => {
    try {
      const response = await atLeast($fetch<{ user?: AuthUser }>(`${base}${path}`, { method, body }));
      if (response.user) user.value = response.user;
      return { ok: true };
    } catch (error) {
      return { ok: false, ...apiFailure(error) };
    }
  };

  const signIn = (email: string, password: string) => send("/login", { email, password });
  const register = (name: string, email: string, password: string) => send("/register", { name, email, password });
  const requestReset = (email: string) => send("/password-requests", { email });
  const changePassword = (password: string) => send("/password", { password });
  const changeName = (name: string) => send("/me", { name }, "PATCH");
  /** The session only ends when the server says so; otherwise a reload would bring it back. */
  const signOut = async (): Promise<AuthResult> => {
    try {
      await $fetch(`${base}/logout`, { method: "POST" });
    } catch (error) {
      return { ok: false, ...apiFailure(error) };
    }
    user.value = null;
    // The next person on this browser must not see this one's work.
    useProfileStore().reset();
    useAssessmentStore().reset();
    useAttemptStore().reset();
    useCourseStore().reset();
    return { ok: true };
  };

  return { user, loaded, signedIn, fetchUser, signIn, register, requestReset, changePassword, changeName, signOut };
});
