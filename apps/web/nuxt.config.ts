export default defineNuxtConfig({
  extends: ["@skillmetry/ui", "@skillmetry/core"],
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  devServer: { port: 3002 },
  components: [{ path: "components", pathPrefix: false }],
  i18n: {
    restructureDir: "app/i18n",
    locales: [
      { code: "en", file: "en.json" },
      { code: "ar", file: "ar.json" },
    ],
  },
});
