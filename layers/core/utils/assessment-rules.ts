import type {
  AssessmentContent,
  AssessmentIssue,
  AssessmentTotals,
  BankQuestion,
} from "../types/authoring.ts";
import { isPositive } from "./validate.ts";

const chosen = (content: AssessmentContent, questions: BankQuestion[]) =>
  content.sections
    .flatMap((section) => section.questionIds)
    .flatMap((id) => questions.filter((question) => question.id === id));

export function assessmentIssues(
  content: AssessmentContent,
  questions: BankQuestion[],
): AssessmentIssue[] {
  const issues: AssessmentIssue[] = [];
  if (!content.name.trim()) issues.push("name");
  if (!isPositive(content.timeLimit)) issues.push("timeLimit");
  if (!content.sections.length) issues.push("noSections");
  if (content.sections.some((section) => !section.questionIds.length)) issues.push("emptySection");
  const ids = content.sections.flatMap((section) => section.questionIds);
  if (ids.some((id) => questions.find((item) => item.id === id)?.status !== "published"))
    issues.push("unpublishedQuestion");
  return issues;
}

export function assessmentTotals(
  content: AssessmentContent,
  questions: BankQuestion[],
): AssessmentTotals {
  const list = chosen(content, questions);
  return {
    questions: list.length,
    points: list.reduce((sum, item) => sum + item.points, 0),
    minutes: list.reduce((sum, item) => sum + item.minutes, 0),
  };
}

export function skillDistribution(
  content: AssessmentContent,
  questions: BankQuestion[],
): { skillId: string; points: number }[] {
  const points = new Map<string, number>();
  for (const question of chosen(content, questions)) {
    const total = question.skills.reduce((sum, item) => sum + item.weight, 0);
    for (const { skillId, weight } of question.skills)
      points.set(skillId, (points.get(skillId) ?? 0) + (question.points * weight) / total);
  }
  return [...points]
    .map(([skillId, value]) => ({ skillId, points: Math.round(value * 10) / 10 }))
    .sort((a, b) => b.points - a.points);
}

export function keepTimeLimit(next: AssessmentContent, previous: AssessmentContent): AssessmentContent {
  return isPositive(next.timeLimit) ? next : { ...next, timeLimit: previous.timeLimit };
}
