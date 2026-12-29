// Fictional sample data. Replace with assessments.api.ts once the backend endpoint exists.
import type { AssessmentContent, VersionedDoc } from "@skillmetry/core/types/authoring";

export const assessmentDocs: VersionedDoc<AssessmentContent>[] = [
  {
    id: "onboarding",
    versions: [
      {
        number: 1,
        publishedOn: "2026-12-01",
        content: {
          name: "Onboarding Assessment",
          timeLimit: 45,
          randomise: false,
          sections: [
            { id: "s1", title: "Vue Reactivity", instructions: "Answer every question.", questionIds: ["r1", "r2", "r3"] },
            { id: "s2", title: "TypeScript", instructions: "", questionIds: ["g1", "g2", "g3"] },
            { id: "s3", title: "Practical", instructions: "Submit a repository link.", questionIds: ["typed-composable"] },
          ],
        },
      },
    ],
  },
  {
    id: "foundations-check",
    versions: [
      {
        number: 1,
        content: {
          name: "Foundations Check",
          timeLimit: 20,
          randomise: true,
          sections: [{ id: "s1", title: "Basics", instructions: "", questionIds: ["q-multiple"] }],
        },
      },
    ],
  },
];
