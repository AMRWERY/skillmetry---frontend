import type { SkillId } from "../types/learning.ts";

// Names of the skills the sample dashboards use. Screens backed by the API get names from it.
export const skillNames: Record<SkillId, string> = {
  composition: "Vue 3 Composition API",
  pinia: "Pinia State Management",
  typescript: "TypeScript for Vue Components",
  nuxtSsr: "Nuxt 3 SSR & Route Middleware",
};

export const skillIds = Object.keys(skillNames) as SkillId[];
