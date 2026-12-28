import type { SkillId } from "../types/learning.ts";

// Product names, so they stay untranslated.
export const skillNames: Record<SkillId, string> = {
  composition: "Vue 3 Composition API",
  pinia: "Pinia State Management",
  typescript: "TypeScript for Vue Components",
  nuxtSsr: "Nuxt 3 SSR & Route Middleware",
};

export const skillIds = Object.keys(skillNames) as SkillId[];
