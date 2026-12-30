// Shared layer: modules, translations, stores, utilities and public files for every app.
export default defineNuxtConfig({
  modules: [
    "@pinia/nuxt",
    "@nuxtjs/i18n",
    "@vee-validate/nuxt",
    "@vueuse/nuxt",
    "@nuxt/icon",
    "@nuxt/fonts",
  ],
  i18n: {
    defaultLocale: "en",
    strategy: "prefix",
    locales: [
      {
        code: "en",
        language: "en-US",
        name: "English",
        dir: "ltr",
        file: "en.json",
      },
      {
        code: "ar",
        language: "ar-EG",
        name: "العربية",
        dir: "rtl",
        file: "ar.json",
      },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "skillmetry_locale",
      redirectOn: "root",
    },
  },
  veeValidate: { autoImports: true },
  runtimeConfig: {
    // Server only (NUXT_API_UPSTREAM): where /api/v1 is forwarded to.
    apiUpstream: "http://127.0.0.1:4000",
    public: { apiBaseUrl: "/api/v1" },
  },
  fonts: {
    defaults: { weights: [400, 500, 600, 700], styles: ["normal"] },
    families: [
      {
        name: "Montserrat",
        provider: "google",
        subsets: ["latin", "latin-ext"],
        global: true,
      },
      {
        name: "Alexandria",
        provider: "google",
        subsets: ["arabic"],
        global: true,
      },
    ],
  },
  icon: {
    mode: "svg",
    clientBundle: { scan: true },
  },
  app: {
    head: {
      title: "Skillmetry",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
      ],
    },
  },
});