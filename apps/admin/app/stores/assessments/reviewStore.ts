import type { SkillScore } from "@skillmetry/core/types/learning";
import { testAttempts, testDefinitions } from "~/mocks/review.mock";
import type { ReviewDraft, TestAttempt, TestDefinition } from "~/types/assessments/review";

export const useReviewStore = defineStore("review", () => {
  const tests: TestDefinition[] = testDefinitions;
  const attempts = ref<TestAttempt[]>(structuredClone(testAttempts));

  const waiting = computed(
    () => attempts.value.filter((item) => item.state === "needsReview").length,
  );

  const testOf = (testId: string) => tests.find((item) => item.id === testId);

  const byTrainee = (traineeId: string) =>
    attempts.value.filter((item) => item.traineeId === traineeId);

  /** Scores exist only once a review is published. */
  const results = (id: string): { skills: SkillScore[]; overall: number | null } => {
    const attempt = attempts.value.find((item) => item.id === id);
    const test = attempt && testOf(attempt.testId);
    const review = attempt?.review;
    if (!attempt || !test || !review)
      return { skills: skillScores([]), overall: null };
    const score = rubricScore(review.rubric);
    const items =
      test.kind === "task"
        ? [{ skills: test.skills, weight: 1, fraction: score === null ? null : score / 100 }]
        : scoredQuestions(test.questions, attempt.answers, review.marks);
    return { skills: skillScores(items), overall: overallScore(items) };
  };

  const publish = (id: string, draft: ReviewDraft) => {
    const attempt = attempts.value.find((item) => item.id === id);
    const test = attempt && testOf(attempt.testId);
    if (!attempt || !test || attempt.state === "published") return false;
    const gaps =
      test.kind === "task"
        ? missingRubric(draft.rubric, draft.comments)
        : missingMarks(test.questions, draft.marks);
    if (gaps.length) return false;

    attempt.review = {
      marks: { ...draft.marks },
      rubric: { ...draft.rubric },
      comments: { ...draft.comments },
      feedback: draft.feedback.trim(),
      publishedOn: todayIso(),
    };
    attempt.state = "published";
    if (attempt.attempt > 1)
      useRetestStore().complete(attempt.traineeId, attempt.testId);
    return true;
  };

  return { tests, attempts, waiting, testOf, byTrainee, results, publish };
});
