export default defineNuxtRouteMiddleware(() => {
  const localePath = useLocalePath();
  if (!useAuthStore().signedIn) return navigateTo(localePath("/sign-in"));
});
