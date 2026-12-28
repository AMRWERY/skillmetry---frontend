# Design: test review, assigned courses and re-tests

## Intent

Close the loop between testing and learning. An admin reviews a candidate's test,
assigns courses with a reason, and schedules a re-test. The candidate sees what to
study and why, then sees how the re-test compares with the first test.

"Candidate" means the person the code calls a trainee. Keep `trainee` in code and in
UI text. "Admin" means the staff app (`apps/admin`), candidate app is `apps/web`.

## Goals

- Admin sees every candidate's tests and evaluates each one.
- Admin keeps a course library and assigns items to one candidate, several, or a cohort.
- Every assignment has a reason and a due date, both visible to the candidate.
- Admin schedules a re-test, opening on a date or when chosen courses are finished.
- Both sides compare first test and re-test, skill by skill.
- Candidate sees tests, progress, assigned courses and profile.

## Non-goals

- Backend, real sign-in, or data passing between the two apps.
- Skill-based course suggestions and notifications (deferred by the user).
- Question bank, assessment builder, roadmap builder, reports, users, audit log.
- Hosting course content: an item is a link plus a description.

## Anti-goals

- Showing answer keys, private notes or unpublished scores in the candidate app.
- Overwriting the first result when a re-test is evaluated.
- Showing a skill that was not assessed as 0.

## Approaches

| Approach | Trade-off |
|---|---|
| **Screens only, mock data (chosen)** | Fastest way to settle the design; the apps do not share data |
| Linked demo with temporary shared data | Full click-through, but partly thrown away later |
| Real backend | Real saving and sign-in; a much larger project |

The user chose screens only, with ideas 2 (course library), 3 (reason and due date),
4 (smart re-test) and 5 (before and after).

## Data

Each app has its own mock data and types. The two must tell the same story about the
same people (`TRN-2041`, Nadia Mansour, is the signed-in candidate).

- **Course:** title, kind (course, video, article, docs), link, skill, estimated
  minutes, short description.
- **Assignment:** course, candidate, reason, due date, assigned date, status
  (not started, in progress, done).
- **Test attempt:** candidate, test, attempt number, submitted date, state (needs
  review, published), answers, per-skill scores, overall score, feedback.
- **Re-test:** candidate, test, opens on a date or after a set of assignments is done,
  state (scheduled, open, submitted, published).

## Practical tasks are tests

The user decided that practical tasks count as tests. A submitted task (repository,
preview link, notes) appears in the review queue beside quizzes, is scored with the
rubric, is listed on the candidate profile and can be re-tested. Where this document
says "test", it means both. In the candidate app tasks keep their current page; the
task store holds one submission per task and attempt, so a re-test can be submitted.

## Scoring

Scores are calculated, never typed in by hand.

- Every question and task maps to one or more of the skills shown on Results.
- Choice questions are marked automatically.
- A written answer gets one mark from 0 to 4.
- The PRD 7.3 rubric (six weighted criteria) applies to practical work only.
- A skill's score is the weighted average of its marked items. A skill with no items
  stays "not assessed".

## Candidate app

- **Courses (new page, in the main nav).** Assigned items with kind, skill, reason,
  due date, status and a link. The candidate marks an item in progress or done.
  Overdue items are marked.
- **Home.** A new card with the open assignments and the next re-test.
- **Tests (`/assessments`).** A re-test appears as its own row. While locked it says
  what opens it: the date, or "2 of 3 courses done". Once open it runs in the existing
  test screens. The attempt store holds one attempt per test instead of one in total.
- **Results.** For a re-tested test, each skill shows first score, latest score and the
  change.
- **Profile and roadmap.** Unchanged.
- Course status is saved in a cookie, like attempts are today, and "Reset demo" on
  the profile page clears it.

## Staff app

- **Review queue (existing nav item).** Every test from every candidate, filtered by
  state (needs review, published), cohort and name.
- **Review screen.** The candidate's answers. Choice questions arrive already marked.
  The admin marks written answers and practical work (see Scoring), writes feedback
  and publishes. A criterion below 3 requires a comment. A published review
  is read-only.
- **Courses (new nav item under Growth).** The library: list, filter by skill and
  kind, add and edit.
- **Assign dialog.** Opened from the library, the candidate profile, the bulk bar on
  the candidates list, and the review screen after publishing. Pick courses, pick
  candidates or a cohort, write a reason, set a due date. The candidate's current
  score for the course's skill is shown next to the reason when there is one
  candidate. Assigning a course someone already has open skips that person and says so.
- **Candidate profile.** The Assessments tab lists their tests with "Review" and
  "Schedule re-test". A new Courses tab lists their assignments and statuses.
- **Schedule re-test dialog.** Choose a date (with "in 2 weeks" and "in 1 month"
  shortcuts) or "when these courses are done". One pending re-test per test.
- **Before and after.** Shown on the candidate profile for any re-tested test.
- An open assignment can have its due date changed or be removed. A pending re-test
  can be rescheduled or cancelled. A removed course no longer blocks a re-test; if
  none are left, the re-test opens.
- Changes are kept in Pinia stores and reset on page reload.

## Calls made by the builder

- The candidate marks their own courses done; no admin approval step. PRD FR-019
  prefers review states, so revisit this with the backend.
- A re-test reuses the same questions. Versioned question pools need the backend.
- One role only: no separate admin and evaluator permissions yet.

## Constraints

- Reuse the shared `V*` components and layers; new shared ones go in `layers/ui` with
  the `V` prefix. Other component files are kebab-case.
- Types live in the `types` folders. Store files end in `Store.ts`.
- All text through `const { t } = useI18n()`, in both `en.json` and `ar.json`, with
  RTL working. Internal links use `NuxtLinkLocale`.
- Every new page sets a translated title and description with `useSeoMeta`.
- Every new list has an empty state.

## Done when

Type check passes for both apps, and each flow can be clicked through in English and
Arabic, light and dark, at phone and desktop width:

1. Staff: open the queue, evaluate a test, publish, assign two courses, schedule a
   re-test.
2. Candidate: see the courses and reasons, mark them done, see the re-test open, take
   it.
3. Both: see a before-and-after comparison (from mock data for an already re-tested
   test).
