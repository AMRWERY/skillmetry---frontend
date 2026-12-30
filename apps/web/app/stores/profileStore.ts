import type { AuthResult } from "@skillmetry/core/types/auth";

/** The trainee's name lives on the account. The photo is too big for a cookie, so it stays in localStorage. */
export const useProfileStore = defineStore("profile", () => {
  const auth = useAuthStore();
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

  return { name, email, avatar, setName, setAvatar, reset };
});
