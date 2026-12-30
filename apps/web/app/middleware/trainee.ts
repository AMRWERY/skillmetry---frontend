export default defineNuxtRouteMiddleware(() => {
  const localePath = useLocalePath();
  const auth = useAuthStore();
  if (!auth.signedIn) return navigateTo(localePath("/sign-in"));
  // A temporary password from the admin opens nothing until it is replaced.
  if (auth.user?.mustChangePassword) return navigateTo(localePath("/change-password"));
});
