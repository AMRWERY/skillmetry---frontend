export type SkillCategory =
  | "webFoundations"
  | "css"
  | "javascript"
  | "typescript"
  | "git"
  | "vue3"
  | "vueEcosystem"
  | "nuxt"
  | "engineering";

export interface CatalogSkill {
  id: string;
  name: string;
  category: SkillCategory;
  description: string;
  required: boolean;
  prerequisiteIds: string[];
  theoryWeight: number;
  practicalWeight: number;
  minCoverage: number;
  active: boolean;
}
export type SkillIssue = "name" | "duplicate" | "weights" | "coverage" | "cycle" | "prerequisiteIds";

export type QuestionType =
  | "single"
  | "multiple"
  | "trueFalse"
  | "codeOutput"
  | "short"
  | "debugging"
  | "practical";
export type Difficulty = "easy" | "medium" | "hard";
export type QuestionStatus = "draft" | "inReview" | "published" | "archived";
export type CodeLanguage = "vue" | "ts" | "js" | "css" | "html";

export interface QuestionOption {
  id: string;
  text: string;
}

export interface BankQuestion {
  id: string;
  title: string;
  prompt: string;
  type: QuestionType;
  code: string;
  codeLanguage: CodeLanguage;
  options: QuestionOption[];
  skills: { skillId: string; weight: number }[];
  difficulty: Difficulty;
  points: number;
  minutes: number;
  tags: string[];
  explanation: string;
  /** Correct option ids for choice types, otherwise one expected text. */
  answer: string[];
  requirements: string[];
  criteria: string[];
  status: QuestionStatus;
  updatedOn: string;
}

/** What a trainee may see: no answer key, rationale or workflow state. */
export type QuestionPreview = Omit<
  BankQuestion,
  "answer" | "explanation" | "status" | "updatedOn" | "tags"
>;

export type QuestionIssue =
  | "title"
  | "prompt"
  | "skills"
  | "points"
  | "minutes"
  | "options"
  | "answer"
  | "requirements";

export interface Version<T> {
  number: number;
  content: T;
  publishedOn?: string;
}

export interface VersionedDoc<T> {
  id: string;
  versions: Version<T>[];
}

export interface AssessmentSection {
  id: string;
  title: string;
  instructions: string;
  questionIds: string[];
}

export interface AssessmentContent {
  name: string;
  sections: AssessmentSection[];
  timeLimit: number;
  randomise: boolean;
}

export type AssessmentIssue =
  | "name"
  | "timeLimit"
  | "noSections"
  | "emptySection"
  | "unpublishedQuestion";

export interface AssessmentTotals {
  questions: number;
  points: number;
  minutes: number;
}

export interface RoadmapResource {
  title: string;
  url: string;
}

export interface RoadmapModuleDraft {
  id: string;
  title: string;
  objectives: string[];
  prerequisiteIds: string[];
  effortHours: number;
  lessons: string[];
  resources: RoadmapResource[];
  tasks: string[];
  checkpoint: string;
  criteria: string[];
}

export interface RoadmapContent {
  name: string;
  modules: RoadmapModuleDraft[];
}

export interface RoadmapIssue {
  code:
    | "name"
    | "noModules"
    | "title"
    | "objectives"
    | "effort"
    | "work"
    | "criteria"
    | "prerequisiteOrder"
    | "url";
  moduleId?: string;
}
