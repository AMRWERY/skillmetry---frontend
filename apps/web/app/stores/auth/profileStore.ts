import type { AuthResult } from "@skillmetry/core/types/auth";
import type { ProfileDetails } from "~/types/auth/profile";

/** The candidate's own name, photo and cohort, all kept on the account. */
export const useProfileStore = defineStore("profile", () => {
  const auth = useAuthStore();
  const base = useRuntimeConfig().public.apiBaseUrl;
  const fail = useCandidateFailure();
  /** What the admin keeps about this candidate; null until loaded. */
  const details = ref<ProfileDetails | null>(null);
  /** The photo is on the account, so it follows the candidate to any device. */
  const avatar = ref("");
  const loadDetails = async () => {
    details.value = null;
    avatar.value = "";
    try {
      details.value = (await $fetch<{ profile: ProfileDetails }>(`${base}/auth/profile`)).profile;
      avatar.value = details.value.avatar;
    } catch {
      // The page shows a dash; the rest of the profile still works.
    }
  };
  const name = computed(() => auth.user?.name ?? "");
  const email = computed(() => auth.user?.email ?? "");
  const setName = async (value: string): Promise<AuthResult> => {
    if (!isValidName(value)) return { ok: false, code: "VALIDATION" };
    return auth.changeName(value.trim());
  };
  /** "" removes the photo. */
  const setAvatar = async (dataUrl: string): Promise<AuthResult> => {
    try {
      await $fetch(`${base}/auth/avatar`, { method: "PUT", body: { avatar: dataUrl } });
      avatar.value = dataUrl;
      return { ok: true };
    } catch (error) {
      return fail(error);
    }
  };
  const reset = () => {
    details.value = null;
    avatar.value = "";
  };
  // The header shows the photo on every page, and it belongs to whoever is signed in.
  watch(
    () => auth.user?.id,
    (id) => {
      if (!import.meta.client) return;
      if (id) void loadDetails();
      else reset();
    },
    { immediate: true },
  );

  return { details, loadDetails, name, email, avatar, setName, setAvatar, reset };
});
