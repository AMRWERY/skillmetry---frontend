export default defineNuxtRouteMiddleware((to) => {
  const path = to.path.replace(/^\/(en|ar)(?=\/|$)/, "");
  const localePath = useLocalePath();
  const { signedIn } = useAuthStore();

  if (!signedIn && /^\/staff(\/|$)/.test(path))
    return navigateTo(localePath("/auth/sign-in"));
  if (signedIn && path === "/auth/sign-in") return navigateTo(localePath("/staff"));
});
