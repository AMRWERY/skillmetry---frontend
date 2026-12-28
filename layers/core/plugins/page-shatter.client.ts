export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter();
  const ui = useUiStore();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let pane: ReturnType<typeof freezePage> | undefined;
  let fallback: ReturnType<typeof setTimeout> | undefined;
  let started = false;

  const release = () => {
    clearTimeout(fallback);
    pane?.shatter();
    pane = undefined;
  };

  router.beforeEach((to, from) => {
    pane?.remove();
    pane = undefined;
    // Not on first load, not for query or hash changes, not while the language transition runs.
    if (
      !started ||
      to.path === from.path ||
      ui.switchingLocale ||
      reducedMotion.matches
    )
      return;
    const screen = document.getElementById("__nuxt");
    if (screen) pane = freezePage(screen, lastPointer());
  });

  router.afterEach((_to, _from, failure) => {
    if (failure) {
      pane?.remove();
      pane = undefined;
    } else if (pane) {
      // page:finish does not fire if the same page component is reused.
      fallback = setTimeout(release, 900);
    }
  });
  router.onError(() => pane?.remove());

  nuxtApp.hook("page:finish", () => {
    // One frame so the new page is painted underneath before the glass moves.
    requestAnimationFrame(release);
  });
  nuxtApp.hook("app:mounted", () => {
    started = true;
  });
});