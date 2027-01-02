import assert from "node:assert/strict";
import { test } from "node:test";
import {
  choiceFraction,
  compareScores,
  missingMarks,
  missingRubric,
  overallScore,
  rubricScore,
  scoredQuestions,
  skillScores,
} from "../utils/scoring.ts";
import type { MarkableQuestion } from "../types/learning.ts";

const all = (mark: number) => ({
  correctness: mark,
  structure: mark,
  reactivity: mark,
  readability: mark,
  accessibility: mark,
  errors: mark,
});

test("a choice answer scores only for the exact set, in any order", () => {
  assert.equal(choiceFraction(["a", "b"], ["b", "a"]), 1);
  assert.equal(choiceFraction(["a", "b"], ["a"]), 0);
  assert.equal(choiceFraction(["a"], ["a", "b"]), 0);
  assert.equal(choiceFraction(["a"], []), 0);
});

test("the rubric gives a weighted 0-100 total once all six are marked", () => {
  assert.equal(rubricScore(all(4)), 100);
  assert.equal(rubricScore(all(0)), 0);
  assert.equal(rubricScore({ ...all(0), correctness: 4 }), 30);
  const { errors, ...five } = all(4);
  assert.equal(rubricScore(five), null);
});

test("a criterion below 3 needs a comment", () => {
  assert.deepEqual(missingRubric({ ...all(3), errors: 2 }, { errors: "  " }), ["errors"]);
  assert.deepEqual(missingRubric({ ...all(3), errors: 2 }, { errors: "No retry." }), []);
  assert.equal(missingRubric({}, {}).length, 6);
});

test("written answers need a mark from 0 to 4", () => {
  const questions: MarkableQuestion[] = [
    { id: "a", kind: "single", skills: [], weight: 1 },
    { id: "b", kind: "short", skills: [], weight: 1 },
    { id: "c", kind: "short", skills: [], weight: 1 },
  ];
  assert.deepEqual(missingMarks(questions, { b: 0, c: 5 }), ["c"]);
  assert.deepEqual(missingMarks(questions, {}), ["b", "c"]);
});

test("questions become scored items", () => {
  const items = scoredQuestions(
    [
      { id: "a", kind: "single", skills: ["typescript"], weight: 2, correct: ["x"] },
      { id: "b", kind: "short", skills: ["pinia"], weight: 1 },
      { id: "c", kind: "short", skills: ["pinia"], weight: 1 },
    ],
    { a: ["x"] },
    { b: 3 },
  );
  assert.deepEqual(items.map((item) => item.fraction), [1, 0.75, null]);
});

test("a skill score is a weighted average, and no items means null", () => {
  const scores = skillScores([
    { skills: ["typescript"], weight: 1, fraction: 1 },
    { skills: ["typescript"], weight: 3, fraction: 0 },
    { skills: ["typescript"], weight: 5, fraction: null },
  ]);
  assert.equal(scores.length, 4);
  assert.equal(scores.find((x) => x.skill === "typescript")?.score, 25);
  assert.equal(scores.find((x) => x.skill === "pinia")?.score, null);
  assert.equal(overallScore([{ skills: [], weight: 1, fraction: null }]), null);
  assert.equal(
    overallScore([
      { skills: [], weight: 1, fraction: 1 },
      { skills: [], weight: 1, fraction: 0.5 },
    ]),
    75,
  );
});

test("comparison shows the change, and none when a side is not assessed", () => {
  const rows = compareScores(
    [
      { skill: "pinia", score: 55 },
      { skill: "typescript", score: null },
      { skill: "nuxtSsr", score: null },
    ],
    [
      { skill: "pinia", score: 84 },
      { skill: "typescript", score: 60 },
      { skill: "nuxtSsr", score: null },
    ],
  );
  assert.deepEqual(rows, [
    { skill: "pinia", first: 55, latest: 84, change: 29 },
    { skill: "typescript", first: null, latest: 60, change: null },
  ]);
});

test("skills from the catalog that the built-in list does not name are scored too", () => {
  const scores = skillScores([{ skills: ["js-core"], weight: 10, fraction: 0.5 }]);
  assert.equal(scores.find((item) => item.skill === "js-core")?.score, 50);
});
