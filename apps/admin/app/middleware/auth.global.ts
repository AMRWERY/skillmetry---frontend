export default defineNuxtRouteMiddleware((to) => {
  const path = to.path.replace(/^\/(en|ar)(?=\/|$)/, "");
  const localePath = useLocalePath();
  const { signedIn } = useAuthStore();

  if (!signedIn && /^\/staff(\/|$)/.test(path))
    return abortNavigation(createError({ statusCode: 401, fatal: true }));
  if (signedIn && path === "/auth/sign-in") return navigateTo(localePath("/staff"));
});
