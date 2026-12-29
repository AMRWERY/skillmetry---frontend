import { demoAccount } from "~/mocks/account.mock";
import { staffUsers } from "~/mocks/user.mock";

/** Demo session only: there is no backend yet, so this is not real authentication. */
export const useAuthStore = defineStore("auth", () => {
  const session = useCookie<boolean>("skillmetry_staff", {
    default: () => false,
    sameSite: "lax",
  });
  const signedIn = computed(() => session.value === true);
  const user = staffUsers[0]!;

  const signIn = (email: string, password: string) => {
    const ok = matchesAccount(demoAccount, email, password);
    if (ok) session.value = true;
    return ok;
  };
  const signOut = () => {
    session.value = false;
  };

  return { signedIn, user, signIn, signOut };
});
