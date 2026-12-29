// Fictional sample data. Replace with roadmaps.api.ts once the backend endpoint exists.
import type { RoadmapContent, RoadmapModuleDraft, VersionedDoc } from "@skillmetry/core/types/authoring";

const module = (id: string, title: string, prerequisiteIds: string[], lessons: string[]): RoadmapModuleDraft => ({
  id,
  title,
  objectives: [`Apply ${title} in a small feature`],
  prerequisiteIds,
  effortHours: 8,
  lessons,
  resources: [{ title: "Vue documentation", url: "https://vuejs.org/guide/introduction.html" }],
  tasks: [`Build an exercise using ${title}`],
  checkpoint: "Code walkthrough with your evaluator",
  criteria: ["Exercise reviewed and approved"],
});

export const roadmapDocs: VersionedDoc<RoadmapContent>[] = [
  {
    id: "vue-nuxt",
    versions: [
      {
        number: 1,
        publishedOn: "2026-12-01",
        content: {
          name: "Vue & Nuxt Foundations",
          modules: [
            module("m1", "JavaScript & TypeScript", [], ["Closures", "Async", "Narrowing"]),
            module("m2", "Composition API", ["m1"], ["Refs", "Computed", "Watchers"]),
            module("m3", "Component Design", ["m2"], ["Props and emits", "Slots"]),
            module("m4", "Pinia State", ["m3"], ["Stores", "Actions"]),
            module("m5", "Nuxt Routing & Data", ["m3"], ["Pages", "useFetch"]),
            module("m6", "SSR & Hydration", ["m5"], ["Server rendering", "Middleware"]),
          ],
        },
      },
    ],
  },
  {
    id: "nuxt-advanced",
    versions: [
      {
        number: 1,
        content: { name: "Nuxt Advanced", modules: [module("m1", "Nitro Server Routes", [], ["Handlers"])] },
      },
    ],
  },
];
