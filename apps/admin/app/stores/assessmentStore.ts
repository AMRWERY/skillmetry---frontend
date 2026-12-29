import type { AssessmentContent } from "@skillmetry/core/types/authoring";
import { assessmentDocs } from "~/mocks/assessment.mock";

export const useAssessmentStore = defineStore("assessment", () => {
  const { docs, find, add, saveContent, publish, startDraft, endEdit } = useVersionedDocs<AssessmentContent>(
    assessmentDocs,
    "assessment",
    (content) => !assessmentIssues(content, useQuestionStore().questions).length,
    keepTimeLimit,
  );

  const create = () => add({ name: "", sections: [], timeLimit: 30, randomise: false });

  return { docs, find, create, saveContent, publish, startDraft, endEdit };
});
