import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

const currentDir = fileURLToPath(new URL(".", import.meta.url));

// Shared layer: the design system (styles and V* components).
export default defineNuxtConfig({
  css: [`${currentDir}assets/css/main.css`],
  vite: {
    plugins: [tailwindcss()],
  },
  components: [{ path: `${currentDir}components`, pathPrefix: false }],
});
