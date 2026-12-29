// Fictional sample data. Replace with skills.api.ts once the backend endpoint exists.
import type { CatalogSkill, SkillCategory } from "@skillmetry/core/types/authoring";

const skill = (
  id: string,
  name: string,
  category: SkillCategory,
  prerequisiteIds: string[] = [],
  rest: Partial<CatalogSkill> = {},
): CatalogSkill => ({
  id,
  name,
  category,
  description: "",
  required: true,
  prerequisiteIds,
  theoryWeight: 40,
  practicalWeight: 60,
  minCoverage: 70,
  active: true,
  ...rest,
});

export const catalogSkills: CatalogSkill[] = [
  skill("html", "HTML Semantics & Forms", "webFoundations"),
  skill("a11y", "Accessibility Basics", "webFoundations", ["html"]),
  skill("css-layout", "Flexbox & Grid Layout", "css", ["html"]),
  skill("css-responsive", "Responsive Design", "css", ["css-layout"]),
  skill("js-core", "JavaScript Scope & Closures", "javascript"),
  skill("js-async", "Async JavaScript", "javascript", ["js-core"]),
  skill("typescript", "TypeScript for Vue Components", "typescript", ["js-core"]),
  skill("git", "Git Branching & Pull Requests", "git", [], { theoryWeight: 100, practicalWeight: 0 }),
  skill("composition", "Vue 3 Composition API", "vue3", ["js-async"]),
  skill("vue-lifecycle", "Lifecycle & Watchers", "vue3", ["composition"]),
  skill("pinia", "Pinia State Management", "vueEcosystem", ["composition"]),
  skill("router", "Vue Router", "vueEcosystem", ["composition"], { required: false }),
  skill("nuxtSsr", "Nuxt 3 SSR & Route Middleware", "nuxt", ["router", "composition"]),
  skill("nuxt-data", "Nuxt Data Fetching", "nuxt", ["nuxtSsr"]),
  skill("testing", "Vitest & Component Testing", "engineering", ["composition"], { required: false, theoryWeight: 0, practicalWeight: 100 }),
  skill("debugging", "Debugging & Decomposition", "engineering", [], { active: false }),
];
