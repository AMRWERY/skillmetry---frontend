/** Language, direction, theme and default SEO tags. Call once from each app.vue. */
export function useAppHead() {
  const { t, locale, localeProperties } = useI18n();
  const { theme } = storeToRefs(useUiStore());

  useSeoMeta({
    description: () => t("app.description"),
    ogDescription: () => t("app.description"),
    ogSiteName: "Skillmetry",
    ogType: "website",
    ogLocale: () => localeProperties.value.language?.replace("-", "_"),
    twitterCard: "summary",
    // Internal platform holding trainee records: keep it out of search engines.
    robots: "noindex, nofollow",
  });

  useHead({
    titleTemplate: (title) =>
      title && title !== "Skillmetry" ? `${title} · Skillmetry` : "Skillmetry",
    htmlAttrs: {
      lang: () => locale.value,
      dir: () => localeProperties.value.dir ?? "ltr",
      "data-theme": () => theme.value,
    },
  });
}