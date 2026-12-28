import { account } from "~/mocks/portal.mock";

/** The trainee's own name and photo. A photo is too big for a cookie, so both live in localStorage. */
export const useProfileStore = defineStore("profile", () => {
  // initOnMounted: the server cannot read localStorage, so hydrate with the defaults first.
  const saved = useLocalStorage<{ name: string; avatar: string }>(
    "skillmetry_profile",
    { name: "", avatar: "" },
    { initOnMounted: true, mergeDefaults: true },
  );

  const name = computed(() => saved.value.name || account.name);
  const avatar = computed(() => saved.value.avatar);

  const setName = (value: string) => {
    if (!isValidName(value)) return false;
    saved.value = { ...saved.value, name: value.trim() };
    return true;
  };
  const setAvatar = (dataUrl: string) => {
    saved.value = { ...saved.value, avatar: dataUrl };
  };
  const reset = () => {
    saved.value = { name: "", avatar: "" };
  };

  return { name, avatar, setName, setAvatar, reset };
});
