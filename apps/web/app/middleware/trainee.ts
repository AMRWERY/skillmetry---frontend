export default defineNuxtRouteMiddleware(() => {
  const localePath = useLocalePath();
  const auth = useAuthStore();
  // Typing the address of a private page shows the error page, which offers to sign in.
  if (!auth.signedIn) return abortNavigation(createError({ statusCode: 401, fatal: true }));
  // A temporary password from the admin opens nothing until it is replaced.
  if (auth.user?.mustChangePassword) return navigateTo(localePath("/auth/change-password"));
});
