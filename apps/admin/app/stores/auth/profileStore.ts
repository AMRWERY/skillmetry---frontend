import type { AuthResult } from "@skillmetry/core/types/auth";

/** The admin's photo, kept on the account. */
export const useProfileStore = defineStore("profile", () => {
  const auth = useAuthStore();
  const base = `${useRuntimeConfig().public.apiBaseUrl}/admin/auth`;
  const fail = useAdminFailure();
  const avatar = ref("");

  const load = async () => {
    try {
      avatar.value = (await $fetch<{ profile: { avatar: string } }>(`${base}/profile`)).profile.avatar;
    } catch {
      // The initials stand in until it can be read.
    }
  };

  /** "" removes the photo. */
  const setAvatar = async (dataUrl: string): Promise<AuthResult> => {
    try {
      await $fetch(`${base}/avatar`, { method: "PUT", body: { avatar: dataUrl } });
      avatar.value = dataUrl;
      return { ok: true };
    } catch (error) {
      return fail(error);
    }
  };

  // The top bar shows the photo on every page.
  watch(
    () => auth.user?.id,
    (id) => {
      if (!import.meta.client) return;
      if (id) void load();
      else avatar.value = "";
    },
    { immediate: true },
  );

  return { avatar, load, setAvatar };
});
