import type {
  MarkableQuestion,
  RubricCriterion,
  ScoredItem,
  SkillDelta,
  SkillId,
  SkillScore,
} from "../types/learning.ts";

/** Weights from docs/01-product-requirements.md §7.3. */
export const rubricWeights: Record<RubricCriterion, number> = {
  correctness: 30,
  structure: 20,
  reactivity: 15,
  readability: 15,
  accessibility: 10,
  errors: 10,
};

const criteria = Object.keys(rubricWeights) as RubricCriterion[];

const isMark = (mark: number | undefined): mark is number =>
  typeof mark === "number" && mark >= 0 && mark <= 4;

export function choiceFraction(correct: string[], given: string[]): 0 | 1 {
  return correct.length === given.length &&
    correct.every((option) => given.includes(option))
    ? 1
    : 0;
}

export function rubricScore(
  marks: Partial<Record<RubricCriterion, number>>,
): number | null {
  let total = 0;
  for (const criterion of criteria) {
    const mark = marks[criterion];
    if (!isMark(mark)) return null;
    total += (mark / 4) * rubricWeights[criterion];
  }
  return Math.round(total);
}

export function missingMarks(
  questions: MarkableQuestion[],
  marks: Record<string, number>,
): string[] {
  return questions
    .filter((question) => question.kind === "short" && !isMark(marks[question.id]))
    .map((question) => question.id);
}

export function missingRubric(
  marks: Partial<Record<RubricCriterion, number>>,
  comments: Partial<Record<RubricCriterion, string>>,
): RubricCriterion[] {
  return criteria.filter((criterion) => {
    const mark = marks[criterion];
    return !isMark(mark) || (mark < 3 && !comments[criterion]?.trim());
  });
}

export function scoredQuestions(
  questions: MarkableQuestion[],
  answers: Record<string, string[]>,
  marks: Record<string, number>,
): ScoredItem[] {
  return questions.map((question) => {
    const mark = marks[question.id];
    let fraction: number | null = null;
    if (question.kind !== "short")
      fraction = choiceFraction(question.correct ?? [], answers[question.id] ?? []);
    else if (isMark(mark)) fraction = mark / 4;
    return { skills: question.skills, weight: question.weight, fraction };
  });
}

export function overallScore(items: ScoredItem[]): number | null {
  let earned = 0;
  let possible = 0;
  for (const item of items) {
    if (item.fraction === null) continue;
    earned += item.fraction * item.weight;
    possible += item.weight;
  }
  return possible ? Math.round((earned / possible) * 100) : null;
}

export function skillScores(items: ScoredItem[]): SkillScore[] {
  const skills = [...new Set(["composition", "pinia", "typescript", "nuxtSsr", ...items.flatMap((item) => item.skills)])];
  return skills.map((skill) => ({
    skill,
    score: overallScore(items.filter((item) => item.skills.includes(skill))),
  }));
}

export function compareScores(
  first: SkillScore[],
  latest: SkillScore[],
): SkillDelta[] {
  const pick = (scores: SkillScore[], skill: SkillId) =>
    scores.find((item) => item.skill === skill)?.score ?? null;
  const skills = [...new Set([...first, ...latest].map((item) => item.skill))];
  return skills
    .map((skill) => {
      const before = pick(first, skill);
      const after = pick(latest, skill);
      return {
        skill,
        first: before,
        latest: after,
        change: before === null || after === null ? null : after - before,
      };
    })
    .filter((row) => row.first !== null || row.latest !== null);
}
