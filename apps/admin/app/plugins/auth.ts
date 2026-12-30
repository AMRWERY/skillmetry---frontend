/** Finds out who is signed in before the first route guard runs. */
export default defineNuxtPlugin(async () => {
  const auth = useAuthStore();
  if (!auth.loaded) await auth.fetchUser();
});
