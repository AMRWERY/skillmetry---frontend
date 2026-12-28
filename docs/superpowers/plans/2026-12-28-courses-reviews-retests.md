# Test review, assigned courses and re-tests: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Staff review tests and practical tasks, assign courses and schedule re-tests; trainees see what to study, take re-tests and compare results.

**Architecture:** Screens only, on mock data. Pure rules (scoring, re-test state, assignment planning) and safe shared types live in `layers/core`, tested with Node's built-in runner. Each app keeps its own mocks and Pinia stores.

**Tech Stack:** Nuxt 4, Vue 3, Pinia, vee-validate, @nuxtjs/i18n, pnpm workspace, Node 24 `node --test` (no new dependency).

**Spec:** `docs/superpowers/specs/2026-12-28-courses-reviews-retests-design.md`

All paths are relative to `frontend/`.

## Global Constraints

- Code and UI text say `trainee`; "candidate" is the user's word for the same person.
- No backend; the two apps do not share data.
- All text through `const { t } = useI18n()` (never `$t`), in both `en.json` and `ar.json`; RTL must work (logical classes `ms-`, `me-`, `start-`, `end-`).
- Internal links use `nuxt-link-locale`. Every new page calls `useSeoMeta` with translated `title`, `ogTitle`, `description`, `ogDescription`.
- Types only in `types` folders. Store files end in `Store.ts`. Shared components get a `V` prefix in `layers/ui/components`; other component files are kebab-case.
- Trainee app never receives correct answers, private notes or unpublished scores.
- A skill with no marked items is `null` ("not assessed"), never 0.
- A new re-test result never overwrites the first one.
- Every new list has an empty state. Reuse `V*` components and `sm-*` classes.
- Do not commit unless the user asks.

## Review Focus

- Typing the URL of a locked re-test: redirect to `/assessments`, no timer starts.
- Publishing with an unmarked written answer or incomplete rubric: refused, gaps named.
- Publishing an already published review: nothing changes.
- A course link that is not `http(s)` (for example `javascript:`): rejected by the form and the store.
- A due date or re-test date in the past: refused.

## Shared demo story (both apps' mocks must match)

Today is 2026-12-28. Trainee `TRN-2041`, Nadia Mansour.

| Test id | Title | Kind | Skill | Results |
|---|---|---|---|---|
| `typescript-checkpoint` | existing | quiz | typescript | open (web only) |
| `reactivity-quiz` | existing | quiz | composition | 88, 2026-12-16 |
| `typescript-generics-quiz` | Quiz: TypeScript Generics | quiz | typescript | 52, 2026-12-20; re-test waits on `a-101`, `a-102` |
| `pinia-quiz` | Quiz: Pinia Stores | quiz | pinia | 55 on 2026-12-01; re-test 84 on 2026-12-22 |
| `typed-composable` | existing Lab 05 | task | typescript | staff: submitted 2026-12-27, needs review |

Courses: `c-ts-generics` (docs, typescript, typescriptlang.org handbook generics), `c-ts-vue` (video, typescript, vuejs.org TypeScript guide), `c-pinia` (course, pinia, pinia.vuejs.org), `c-nuxt-data` (article, nuxtSsr, nuxt.com data fetching).

Assignments for `TRN-2041`, assigned 2026-12-23, due 2027-01-05: `a-101` c-ts-generics **done**, `a-102` c-ts-vue **inProgress**, `a-103` c-pinia **done**. Reason for the TypeScript two: "Your TypeScript generics score was 52%." So marking `a-102` done opens the re-test.

## File structure

```
layers/core/types/learning.ts              shared types
layers/core/utils/{scoring,retest,assignment,validate,skills}.ts
layers/core/tests/{scoring,retest,assignment}.test.ts
layers/ui/components/VScoreComparison.vue
apps/web/app/stores/{courseStore,retestStore}.ts   (attemptStore, taskStore change)
apps/web/app/pages/courses.vue
apps/web/app/components/courses/course-card.vue
apps/admin/app/types/{review,course}.ts
apps/admin/app/mocks/{review,course}.mock.ts
apps/admin/app/stores/{reviewStore,courseStore,retestStore}.ts
apps/admin/app/pages/staff/reviews/{index,[id]}.vue
apps/admin/app/pages/staff/courses.vue
apps/admin/app/components/reviews/{review-table,answer-list,rubric-form}.vue
apps/admin/app/components/courses/{course-table,course-form-dialog,assign-dialog}.vue
apps/admin/app/components/trainees/{trainee-tests,trainee-courses,retest-dialog}.vue
```

---

### Task 1: Shared types and rules

**Files:** Create `layers/core/types/learning.ts`, the five utils and three test files above. Modify root `package.json`: add `"test": "node --test \"layers/core/tests/*.test.ts\""`.

Utils are auto-imported by both apps. They must not import each other (Node runs them directly); type imports use `import type ... from "../types/learning.ts"`. Tests import utils with the `.ts` extension.

**Interfaces — Produces:**

```ts
export type SkillId = "composition" | "pinia" | "typescript" | "nuxtSsr";
export type CourseKind = "course" | "video" | "article" | "docs";
export type AssignmentStatus = "notStarted" | "inProgress" | "done";
export interface Course { id: string; title: string; kind: CourseKind; url: string; skill: SkillId; minutes: number; description: string }
export interface Assignment { id: string; courseId: string; traineeId: string; reason: string; assignedOn: string; dueOn: string; status: AssignmentStatus }
export type RetestTrigger = { type: "date"; opensOn: string } | { type: "courses"; assignmentIds: string[] };
export type RetestState = "scheduled" | "open" | "submitted" | "published";
export interface Retest { id: string; traineeId: string; testId: string; trigger: RetestTrigger; submittedOn?: string; publishedOn?: string }
export type RubricCriterion = "correctness" | "structure" | "reactivity" | "readability" | "accessibility" | "errors";
export interface MarkableQuestion { id: string; kind: "single" | "multiple" | "short"; skills: SkillId[]; weight: number; correct?: string[] }
export interface ScoredItem { skills: SkillId[]; weight: number; fraction: number | null }
export interface SkillScore { skill: SkillId; score: number | null }
export interface SkillDelta { skill: SkillId; first: number | null; latest: number | null; change: number | null }

// skills.ts
export const skillNames: Record<SkillId, string>; // the four names already in web portal.mock `skills`
export const skillIds: SkillId[];

// scoring.ts
export const rubricWeights: Record<RubricCriterion, number>; // 30, 20, 15, 15, 10, 10 in the order of the type
export function choiceFraction(correct: string[], given: string[]): 0 | 1;
export function rubricScore(marks: Partial<Record<RubricCriterion, number>>): number | null; // null unless all six are marked
export function missingMarks(questions: MarkableQuestion[], marks: Record<string, number>): string[]; // short question ids without a 0..4 mark
export function missingRubric(marks: Partial<Record<RubricCriterion, number>>, comments: Partial<Record<RubricCriterion, string>>): RubricCriterion[]; // unmarked, or < 3 with blank comment
export function scoredQuestions(questions: MarkableQuestion[], answers: Record<string, string[]>, marks: Record<string, number>): ScoredItem[];
export function skillScores(items: ScoredItem[]): SkillScore[]; // always all four skills
export function overallScore(items: ScoredItem[]): number | null; // weighted, rounded
export function compareScores(first: SkillScore[], latest: SkillScore[]): SkillDelta[]; // omits skills null in both

// retest.ts
export function retestProgress(retest: Retest, assignments: Assignment[]): { done: number; total: number }; // counts only assignments that still exist
export function retestState(retest: Retest, assignments: Assignment[], today: string): RetestState;

// assignment.ts
export function isOverdue(assignment: Assignment, today: string): boolean;
export function planAssignments(existing: Assignment[], courseIds: string[], traineeIds: string[]): { create: { courseId: string; traineeId: string }[]; skipped: number };

// validate.ts
export function isWebUrl(value: string): boolean;          // http or https with a dotted host
export function isTodayOrLater(date: string, today: string): boolean; // false for ""
export function todayIso(): string;                          // YYYY-MM-DD
```

- [ ] **Step 1: Baseline.** Run `pnpm typecheck`. Record the result; later runs must not be worse.
- [ ] **Step 2: Write the failing tests** (`node:test` + `node:assert/strict`):
  - `choiceFraction` is 1 for the same set in another order; 0 for a subset, a superset and no answer.
  - `rubricScore` of all 4 is 100, all 0 is 0, only correctness 4 is 30; five marks gives `null`.
  - `missingRubric` flags a 2 with `"  "` as comment, not a 2 with a comment, not a 3.
  - `missingMarks` flags an unmarked short question and a mark of 5; ignores choice questions.
  - `skillScores`: weights 1 (fraction 1) and 3 (fraction 0) on typescript gives 25; pinia is `null`; a `null` fraction is left out.
  - `compareScores`: 55 → 84 gives change 29; `null` → 60 gives change `null`.
  - `retestState`: date trigger is `scheduled` the day before and `open` on the day; courses trigger is `scheduled` at 1 of 2, `open` at 2 of 2, `open` when no listed assignment exists; `submittedOn` gives `submitted`; `publishedOn` gives `published`.
  - `isOverdue` false on the due day, true the day after, false when done.
  - `planAssignments` skips a course the trainee has open, creates it again when the old one is done, and ignores duplicate input ids.
  - `isWebUrl` rejects `javascript:alert(1)` and `ftp://a.com`; `isTodayOrLater` rejects yesterday and `""`.
- [ ] **Step 3:** Run `pnpm test`. Expected: FAIL, modules not found.
- [ ] **Step 4:** Implement the types and utils with the signatures above.
- [ ] **Step 5:** Run `pnpm test`. Expected: all pass.

### Task 2: Shared before-and-after view

**Files:** Create `layers/ui/components/VScoreComparison.vue`. Modify `layers/core/i18n/locales/{en,ar}.json`.

**Interfaces — Consumes:** `SkillDelta`, `skillNames`. **Produces:** `<VScoreComparison :rows="SkillDelta[]" />`, rows showing skill name (`dir="ltr"`), first, latest and signed change.

- [ ] **Step 1:** Add keys `comparison.{heading,skill,first,latest,change,empty}`; "not assessed" reuses `common.notAssessed`.
- [ ] **Step 2:** Implement: a `table` with `th scope`, `sm-num` numbers, `text-success` / `text-danger` for a change above / below zero, `empty` text for no rows. The number carries its sign so colour is not the only cue.
- [ ] **Step 3:** `pnpm typecheck` is no worse than the baseline.

### Task 3: Trainee app data and stores

**Files:** Modify `apps/web/app/types/portal.ts`, `mocks/portal.mock.ts`, `stores/{attemptStore,taskStore}.ts`, `pages/profile.vue`; create `stores/{courseStore,retestStore}.ts`.

**Interfaces — Produces:**

```ts
// mock
export const courses: Course[]; export const assignments: Assignment[]; export const retests: Retest[];
export const questionsByTest: Record<string, Question[]>; // replaces `questions`
export const comparisons: { testId: string; first: SkillScore[]; latest: SkillScore[] }[]; // pinia-quiz 55 → 84
// courseStore
rows: ComputedRef<(Assignment & { course: Course; overdue: boolean })[]>; // done last, then by dueOn
setStatus(id: string, status: AssignmentStatus): void; reset(): void;  // cookie "skillmetry_courses": Record<id, status>
// attemptStore — cookie "skillmetry_attempts": Record<key, Attempt>
get(key): Attempt | undefined; isSubmitted(key): boolean; start(key); answer(key, questionId, value);
toggleFlag(key, questionId); submit(key); reset()
// taskStore — cookie "skillmetry_tasks": Record<key, TaskSubmission>
get(key): TaskSubmission | undefined; submit(key, values); reset()
// retestStore
rows: ComputedRef<(Retest & { state: RetestState; progress: { done: number; total: number } })[]>;
keyFor(testId: string): string; // `${testId}:retest` when that test has an open or submitted re-test, else testId
```

`retestStore` fills `submittedOn` from the attempt or task store under `${testId}:retest` before calling `retestState`. `courseStore.rows` overlays cookie statuses on the mock assignments and ignores unknown ids.

- [ ] **Step 1:** Add the mock data from the demo story. `typescript-generics-quiz` and `pinia-quiz` are `published` entries in `assessments` (52 and 84) with 3 questions each; `reactivity-quiz` needs none.
- [ ] **Step 2:** Implement the stores; update every caller of the old `attempt` / `submission` API (`home.vue`, `assessments/*`, `tasks/[id].vue`, `profile.vue`) so behaviour is unchanged. Profile reset also calls `courseStore.reset()`.
- [ ] **Step 3:** `pnpm typecheck` passes. `pnpm dev:web`: start a test, answer, reload, submit, submit Lab 05, reset demo; all behave as before.

### Task 4: Trainee courses page

**Files:** Create `apps/web/app/pages/courses.vue`, `components/courses/course-card.vue`; modify `components/layout/site-header.vue`, `pages/home.vue`, `i18n/locales/{en,ar}.json`.

**Interfaces — Consumes:** `courseStore.rows`, `setStatus`, `retestStore.rows`.

- [ ] **Step 1:** Page (`middleware: "trainee"`): cards with title, kind, skill, minutes, description, reason, due date, `VBadge` for status and overdue, link with `target="_blank" rel="noopener noreferrer"`, a status control (`VSegmented`: not started, in progress, done). Empty state.
- [ ] **Step 2:** Add `{ to: "/courses", label: "nav.courses" }` after assessments. Add a home card listing up to 3 open assignments and the next unpublished re-test.
- [ ] **Step 3:** `pnpm typecheck` passes. In the browser: statuses survive reload; EN and AR, light and dark, phone width.

### Task 5: Trainee re-tests and comparison

**Files:** Modify `pages/assessments/{index,[id]/index,[id]/attempt}.vue`, `pages/tasks/[id].vue`, `pages/results.vue`, locales.

- [ ] **Step 1:** Tests list: one extra row per unpublished re-test. `scheduled` shows the date or "{done} of {total} courses done" and no button; `open` links to the test; `submitted` shows the existing awaiting badge.
- [ ] **Step 2:** Test pages accept a test that is `open`, or that has an `open` re-test (`submitted` shows the done screen). Use `retestStore.keyFor(id)` for every attempt call and `questionsByTest[id]`. A `scheduled` re-test redirects to the localized `/assessments` from route middleware; unknown ids stay 404. Task page uses the same key.
- [ ] **Step 3:** Results: a `VScoreComparison` section per entry in `comparisons`, with `compareScores`.
- [ ] **Step 4:** `pnpm typecheck` passes. In the browser: open `/en/assessments/typescript-generics-quiz` while locked → lands on the list; mark `a-102` done → re-test opens → take it → shows awaiting results; first score 52 is still listed.

### Task 6: Staff data and stores

**Files:** Create `apps/admin/app/types/{review,course}.ts`, `mocks/{review,course}.mock.ts`, `stores/{reviewStore,courseStore,retestStore}.ts`.

**Interfaces — Produces:**

```ts
// types/review.ts
export type TestKind = "quiz" | "task"; export type AttemptState = "needsReview" | "published";
export interface StaffQuestion extends MarkableQuestion { prompt: string; code?: string; options?: string[] }
export interface TestDefinition { id: string; title: string; kind: TestKind; skills: SkillId[]; questions: StaffQuestion[] } // task: questions = []
export interface ReviewDraft { marks: Record<string, number>; rubric: Partial<Record<RubricCriterion, number>>; comments: Partial<Record<RubricCriterion, string>>; feedback: string }
export interface TestAttempt { id: string; testId: string; traineeId: string; attempt: number; submittedOn: string; state: AttemptState; answers: Record<string, string[]>; work?: { repositoryUrl: string; previewUrl: string; notes: string }; review?: ReviewDraft & { publishedOn: string } }
// types/course.ts
export type CourseInput = Omit<Course, "id"> & { id?: string };
export interface AssignInput { courseIds: string[]; traineeIds: string[]; reason: string; dueOn: string }
// reviewStore
attempts: Ref<TestAttempt[]>; tests: TestDefinition[];
publish(id: string, draft: ReviewDraft): boolean; // false if gaps or already published
results(id: string): { skills: SkillScore[]; overall: number | null }; // quiz: scoredQuestions; task: one item, fraction rubricScore/100, over test.skills
// courseStore
courses: Ref<Course[]>; assignments: Ref<Assignment[]>;
save(input: CourseInput): boolean;  // false for blank title or !isWebUrl
assign(input: AssignInput): { created: number; skipped: number } | null; // null for blank reason, nothing picked or past date
changeDue(id: string, dueOn: string): boolean; remove(id: string): void; // both only for assignments not done
// retestStore
retests: Ref<Retest[]>;
schedule(traineeId: string, testId: string, trigger: RetestTrigger): boolean; // false if one is pending, date past, or no assignment ids
reschedule(id: string, trigger: RetestTrigger): boolean; cancel(id: string): void;
pending(traineeId: string, testId: string): Retest | undefined;
```

- [ ] **Step 1:** Mocks follow the demo story. Also one `needsReview` quiz with a written answer (`TRN-2038`) so both review forms can be tried.
- [ ] **Step 2:** Implement the stores with in-memory `ref` state. Publishing attempt 2 or later sets `publishedOn` on the matching pending re-test. An existing published attempt is never edited.
- [ ] **Step 3:** `pnpm typecheck` passes.

### Task 7: Review queue and review screen

**Files:** Create `pages/staff/reviews/{index,[id]}.vue`, `components/reviews/{review-table,answer-list,rubric-form}.vue`; modify `components/layout/app-sidebar.vue` (`reviewQueue` gets `to: "/staff/reviews"`, badge = real `needsReview` count), dashboard `review-queue-card.vue` (its open button links there), locales.

- [ ] **Step 1:** Queue: filters state (`VSegmented`), cohort (`VSelect`), name search; columns trainee, test, kind, attempt, submitted, state, score, action. `crumbs: ["nav.reviewQueue"]`. Empty state.
- [ ] **Step 2:** Review screen: unknown id → 404 in middleware, as on the trainee profile. Quiz: each answer, choice ones showing correct/incorrect, written ones with a 0–4 input. Task: links (opened only if `isWebUrl`) and notes, then six criteria each with 0–4 and comment. Feedback box. Publish calls `publish`; gaps from `missingMarks` / `missingRubric` are marked inline with `role="alert"`. Published reviews render read-only with skill and overall scores.
- [ ] **Step 3:** `pnpm typecheck` passes. In the browser: publish the Lab 05 review with a 2 and no comment (refused), then with a comment (published, read-only, queue badge drops).

### Task 8: Course library and assigning

**Files:** Create `pages/staff/courses.vue`, `components/courses/{course-table,course-form-dialog,assign-dialog}.vue`; modify sidebar (`{ key: "courses", icon: "menu-book-outline", to: "/staff/courses" }` first under growth), `trainee-table.vue` (bulk "Assign courses"), `profile-header.vue` (button "Assign courses"), review screen (button after publishing), locales.

**Interfaces — Produces:** `<AssignDialog v-model="boolean" :trainee-ids="string[]" :course-ids="string[]" />` (both arrays are preselections).

- [ ] **Step 1:** Library: filter by skill and kind, add and edit in a `VDialog` with vee-validate (title required, `isWebUrl`, minutes > 0). Empty state.
- [ ] **Step 2:** Assign dialog: course checkboxes, trainee checkboxes plus one button per cohort that ticks it, required reason, due date (`type="date"`, `min` today). With exactly one trainee, show their `assessment` score beside each course of that skill where `results` exist. Toast reports created and skipped counts. Body scrolls (`max-h-[60vh] overflow-y-auto`).
- [ ] **Step 3:** `pnpm typecheck` passes. In the browser: all four entry points open with the right preselection; assigning twice reports a skip.

### Task 9: Profile tabs, re-tests and comparison

**Files:** Create `components/trainees/{trainee-tests,trainee-courses,retest-dialog}.vue`; modify `pages/staff/trainees/[id].vue`, locales.

- [ ] **Step 1:** Add tab `courses` after `assessments`. Both tabs work for trainees without a profile. The assessments tab count is the number of attempts.
- [ ] **Step 2:** Tests tab: each attempt with score or "needs review", "Review" link, "Schedule re-test" on published ones; a pending re-test shows its state, "Reschedule" and "Cancel". `VScoreComparison` for tests with two published attempts.
- [ ] **Step 3:** Courses tab: assignments with status, reason, due date; change due date and remove for unfinished ones.
- [ ] **Step 4:** Re-test dialog: date (with "in 2 weeks" and "in 1 month" buttons) or courses (checkboxes, unfinished ones preselected; option disabled when there are none).
- [ ] **Step 5:** `pnpm test`, `pnpm typecheck` and `pnpm build` pass. Run the three "Done when" flows in the spec, EN and AR, light and dark, phone and desktop.
