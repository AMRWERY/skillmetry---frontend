import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: [
    "@vueuse/nuxt",
    "@pinia/nuxt",
    "@nuxtjs/i18n",
    "@vee-validate/nuxt",
    "@nuxt/icon",
    "@nuxt/fonts",
  ],
  vite: {
    plugins: [tailwindcss()],
  },

  runtimeConfig: {
    public: {
      apiBaseUrl: "http://localhost:4000/api/v1",
    },
  },

  i18n: {
    restructureDir: "app/i18n",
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
  fonts: {
    defaults: { weights: [400, 500, 600, 700], styles: ["normal"] },
    families: [
      { name: "Montserrat", provider: "google", subsets: ["latin", "latin-ext"], global: true },
      { name: "Alexandria", provider: "google", subsets: ["arabic"], global: true },
    ],
  },
  icon: {
    mode: "svg",
    clientBundle: { scan: true },
  },
  veeValidate: {
    autoImports: true,
  },
  components: [
    {
      path: "components",
      // path: resolve(layerDir, "components"),
      pathPrefix: false,
    },
  ],
  css: [
    "~/assets/css/tailwind.css",
    "~/assets/css/design-tokens.css",
    "~/assets/css/motion.css",
  ],
  app: {
    head: {
      title: "Skillmetry",
      script: [{}],
      noscript: [],
      link: [{}],
      meta: [
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1",
        },
        {
          charset: "utf-8",
        },
      ],
    },
    pageTransition: { name: "page", mode: "out-in" },
    layoutTransition: { name: "layout", mode: "out-in" },
  },
});