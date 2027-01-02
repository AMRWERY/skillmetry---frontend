/**
 * For route middleware that loads data: returning this sends an expired session to sign-in.
 * Call it before the first await, and return the result of the function it gives back.
 */
export function useSignInRedirect() {
  const auth = useAuthStore();
  const localePath = useLocalePath();
  return () => (auth.signedIn ? undefined : navigateTo(localePath("/auth/sign-in")));
}
