import type { ThemeName } from "../types/theme";

/** Shell preferences, kept in cookies so the server renders them correctly. */
export const useUiStore = defineStore("ui", () => {
  const theme = useCookie<ThemeName>("skillmetry_theme", {
    default: () => "dark",
  });

  const switchingLocale = ref(false);

  const toggleTheme = () =>
    withViewTransition(() => {
      theme.value = theme.value === "dark" ? "light" : "dark";
      // useHead writes this later; the transition needs it before it captures the new page.
      document.documentElement.dataset.theme = theme.value;
    }, "theme");

  return { theme, switchingLocale, toggleTheme };
});