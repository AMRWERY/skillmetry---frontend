export default defineNuxtRouteMiddleware(() => {
  const localePath = useLocalePath();
  const auth = useAuthStore();
  if (!auth.signedIn) return navigateTo(localePath("/auth/sign-in"));
  // A temporary password from the admin opens nothing until it is replaced.
  if (auth.user?.mustChangePassword) return navigateTo(localePath("/auth/change-password"));
});
