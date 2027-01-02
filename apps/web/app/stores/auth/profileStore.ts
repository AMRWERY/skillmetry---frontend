import type { AuthResult } from "@skillmetry/core/types/auth";
import type { ProfileDetails } from "~/types/auth/profile";

/** The trainee's name lives on the account. The photo is too big for a cookie, so it stays in localStorage. */
export const useProfileStore = defineStore("profile", () => {
  const auth = useAuthStore();
  const base = useRuntimeConfig().public.apiBaseUrl;
  /** What the admin keeps about this candidate; null until loaded. */
  const details = ref<ProfileDetails | null>(null);
  const loadDetails = async () => {
    details.value = null;
    try {
      details.value = (await $fetch<{ profile: ProfileDetails }>(`${base}/auth/profile`)).profile;
    } catch {
      // The page shows a dash; the rest of the profile still works.
    }
  };
  // initOnMounted: the server cannot read localStorage, so hydrate with the defaults first.
  const saved = useLocalStorage<{ owner: string; avatar: string }>(
    "skillmetry_profile",
    { owner: "", avatar: "" },
    { initOnMounted: true, mergeDefaults: true },
  );

  const name = computed(() => auth.user?.name ?? "");
  const email = computed(() => auth.user?.email ?? "");
  // A shared browser must not show one candidate's photo to the next.
  const avatar = computed(() => (saved.value.owner === auth.user?.id ? saved.value.avatar : ""));

  const setName = async (value: string): Promise<AuthResult> => {
    if (!isValidName(value)) return { ok: false, code: "VALIDATION" };
    return auth.changeName(value.trim());
  };
  const setAvatar = (dataUrl: string) => {
    saved.value = { owner: auth.user?.id ?? "", avatar: dataUrl };
  };
  const reset = () => {
    saved.value = { owner: "", avatar: "" };
  };

  return { details, loadDetails, name, email, avatar, setName, setAvatar, reset };
});
