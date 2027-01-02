// Fictional sample data until roadmaps move to the API.
import type { RoadmapStage } from "~/types/learning/roadmap";

export const roadmapProgress = 64;

export const stages: RoadmapStage[] = [
  {
    number: 1,
    name: "JS & DOM",
    state: "done",
    modules: [
      {
        title: "Scope, closures and async JavaScript",
        state: "done",
        resources: ["MDN: Closures", "MDN: Using promises"],
      },
      {
        title: "DOM events and accessible forms",
        state: "done",
        resources: ["MDN: Event delegation", "W3C WAI: Forms tutorial"],
      },
    ],
  },
  {
    number: 2,
    name: "Vue 3 & Pinia",
    state: "current",
    modules: [
      {
        title: "Composition API and composables",
        state: "done",
        resources: ["Vue docs: Composables"],
      },
      {
        title: "State with Pinia",
        state: "done",
        resources: ["Pinia docs: Core concepts"],
      },
      {
        title: "Typing components and composables",
        state: "current",
        resources: [
          "Vue docs: TypeScript with Composition API",
          "TypeScript handbook: Generics",
        ],
      },
    ],
  },
  {
    number: 3,
    name: "Nuxt 3 SSR",
    state: "locked",
    modules: [
      {
        title: "Data fetching and the server/client boundary",
        state: "locked",
        resources: [],
      },
      {
        title: "Route middleware and server routes",
        state: "locked",
        resources: [],
      },
    ],
  },
];
