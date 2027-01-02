import type { AuthResult, AuthUser } from "@skillmetry/core/types/auth";

/** The admin's session. The API holds it in an HttpOnly cookie; this only mirrors who it belongs to. */
export const useAuthStore = defineStore("auth", () => {
  const base = `${useRuntimeConfig().public.apiBaseUrl}/admin/auth`;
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

  const signIn = async (email: string, password: string): Promise<AuthResult> => {
    try {
      user.value = (await atLeast($fetch<{ user: AuthUser }>(`${base}/login`, { method: "POST", body: { email, password } }))).user;
      return { ok: true };
    } catch (error) {
      return { ok: false, ...apiFailure(error) };
    }
  };
  /** The session only ends when the server says so; otherwise a reload would bring it back. */
  const signOut = async (): Promise<AuthResult> => {
    try {
      await $fetch(`${base}/logout`, { method: "POST" });
    } catch (error) {
      return { ok: false, ...apiFailure(error) };
    }
    user.value = null;
    return { ok: true };
  };

  /** The server ends every session, this one included. */
  const changePassword = async (current: string, password: string): Promise<AuthResult> => {
    try {
      await atLeast($fetch(`${base}/password`, { method: "POST", body: { current, password } }));
      user.value = null;
      return { ok: true };
    } catch (error) {
      return { ok: false, ...apiFailure(error) };
    }
  };

  return { user, loaded, signedIn, fetchUser, signIn, signOut, changePassword };
});
