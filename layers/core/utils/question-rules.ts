import type {
  BankQuestion,
  QuestionIssue,
  QuestionOption,
  QuestionPreview,
  QuestionStatus,
} from "../types/authoring.ts";
import { isPositive } from "./validate.ts";

export function questionIssues(question: BankQuestion): QuestionIssue[] {
  const { type, options, answer, skills } = question;
  const issues: QuestionIssue[] = [];
  const filled = (lines: string[]) => lines.some((line) => line.trim());

  if (!question.title.trim()) issues.push("title");
  if (!question.prompt.trim()) issues.push("prompt");
  if (!skills.length || !skills.every((item) => isPositive(item.weight))) issues.push("skills");
  if (!isPositive(question.points)) issues.push("points");
  if (!isPositive(question.minutes)) issues.push("minutes");

  if (type === "single" || type === "multiple" || type === "trueFalse") {
    if (options.length < 2 || options.some((option) => !option.text.trim())) issues.push("options");
    const known = answer.every((id) => options.some((option) => option.id === id));
    const count = type === "multiple" ? answer.length >= 1 : answer.length === 1;
    if (!known || !count) issues.push("answer");
  }
  if (type === "codeOutput" && !filled(answer)) issues.push("answer");
  if (type === "practical" && !(filled(question.requirements) && filled(question.criteria)))
    issues.push("requirements");
  return issues;
}

const moves: Record<QuestionStatus, QuestionStatus[]> = {
  draft: ["inReview", "published"],
  inReview: ["draft", "published"],
  published: ["archived"],
  archived: [],
};

export function canMove(from: QuestionStatus, to: QuestionStatus): boolean {
  return moves[from].includes(to);
}

export function toPreview(question: BankQuestion): QuestionPreview {
  const { answer, explanation, status, updatedOn, tags, ...preview } = question;
  return preview;
}

/** What blocks a save. Drafts may be unfinished, but never hold a broken number. */
export function saveIssues(question: BankQuestion, status: QuestionStatus): QuestionIssue[] {
  if (status === "inReview" || status === "published") return questionIssues(question);
  const issues: QuestionIssue[] = [];
  if (!question.title.trim()) issues.push("title");
  if (!question.skills.every((item) => isPositive(item.weight))) issues.push("skills");
  if (!isPositive(question.points)) issues.push("points");
  if (!isPositive(question.minutes)) issues.push("minutes");
  return issues;
}

export function pruneAnswer(answer: string[], options: QuestionOption[]): string[] {
  return answer.filter((id) => options.some((option) => option.id === id));
}
