import type { ReviewDraft, ReviewQuestion } from "~/types/assessments/review";

/** The mark of an answer that needs no judgment; the same rule as the API's. */
export function answerFraction(question: ReviewQuestion, given: string[]): 0 | 1 {
  if (question.type === "codeOutput") {
    const text = (given[0] ?? "").trim();
    return question.answer.some((line) => line.trim() === text) ? 1 : 0;
  }
  return choiceFraction(question.answer, given);
}

/** 0..1 for each question as marked so far, or null while the evaluator still has to mark it. */
export function reviewFractions(
  questions: ReviewQuestion[],
  answers: Record<string, string[]>,
  draft: ReviewDraft,
) {
  return questions.map((question) => {
    if (question.type === "practical") {
      const score = rubricScore(draft.rubrics[question.id]?.marks ?? {});
      return { question, fraction: score === null ? null : score / 100 };
    }
    if (question.type === "short" || question.type === "debugging") {
      const mark = draft.marks[question.id];
      return { question, fraction: mark === undefined ? null : mark / 4 };
    }
    return { question, fraction: answerFraction(question, answers[question.id] ?? []) };
  });
}

/** Ids of the questions that still block publishing. */
export function unmarkedQuestions(questions: ReviewQuestion[], draft: ReviewDraft) {
  return questions
    .filter((question) => {
      if (question.type === "short" || question.type === "debugging") return draft.marks[question.id] === undefined;
      if (question.type !== "practical") return false;
      const rubric = draft.rubrics[question.id];
      return missingRubric(rubric?.marks ?? {}, rubric?.comments ?? {}).length > 0;
    })
    .map((question) => question.id);
}
