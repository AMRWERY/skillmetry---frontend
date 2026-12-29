# Design: the remaining admin sidebar screens

## Intent

Eight sidebar items in `apps/admin` only show "This screen is not built yet". Build a
working screen for each, so an admin can click through authoring, publishing and
administration and judge the design before the backend exists. Also add the sign-in
pages and a way to sign out, which the admin app does not have.

The product rules come from `docs/01-product-requirements.md` (PRD); the look and
content of each screen from `docs/08-stitch-prompts.md`, using the existing design
system, not a new one.

## Goals

- Every sidebar item opens a page. None shows the "not built" toast.
- Staff can sign out, and the auth forms can be tried (demo only).
- Each page does its main job: filter, add, edit, publish. Changes last until reload.
- The screens tell the same story as the existing mock data (same people, skills,
  cohorts and tests).

## Non-goals

- Backend, real authentication, permission enforcement, sending emails.
- Screens with no sidebar item: add/edit trainee, assign assessment, evaluation report,
  tracks and recommendation rules. The Skills, Roadmap and Activity tabs on the
  trainee profile, and other "not built" buttons inside existing pages, stay as they are.
- Connecting new content to existing flows: a published assessment does not appear in the
  review queue or the trainee app, and a new skill does not appear in courses or scoring.
- Changes to `apps/web`, apart from the shared auth design (added at the user's request).
- Chart library, rich-text editor, drag-and-drop library, or any other new dependency.

## Anti-goals

- Editing a published assessment or roadmap version in place.
- Showing answer keys in a list or in a trainee preview.
- Showing "not assessed" as 0, or presenting reports as hiring predictions.
- A button that looks active and does nothing.

## Approaches

| Approach | Trade-off |
|---|---|
| **A. Working screens on mock data (chosen)** | Most work; every flow can be tried |
| B. Read-only screens | Quick, but the authoring screens would still be dead ends |
| C. Working for three, read-only for five | Finishes the testing flow first, leaves the rest half done |

The user chose A.

## Screens

### Sign-in and sign-out (build first)

Forms follow Stitch prompt 23 and the validation style of the trainee app's sign-in,
with a new `auth` layout (logo, tagline, theme and language switches).

- **Sign in** (`/sign-in`): work email, password with show/hide, link to forgot password,
  loading and error state. No public sign-up.
- **Forgot password** (`/forgot-password`): email, then a confirmation that does not say
  whether the account exists.
- **Reset password** (`/reset-password`): new password and confirm, then back to sign in.
- **Sign out**: the name button in the top bar opens a menu with name, email, role,
  Settings and Sign out.
- **Demo session**: a cookie, like the trainee app. One mock account (shown on the sign-in
  page) signs in as Amr Mohamed. Signed-out visitors to `/staff` pages go to sign-in; signed-in visitors to sign-in go to `/staff`.

### Sidebar screens

Routes are under `/staff`. Build in this order.

1. **Skills** (`/skills`). Category tabs (the nine in Stitch prompt 05) and search. Each
   row: name, required or optional, evidence types, prerequisite count, active. Add and
   edit in a dialog: name, category, description, required, prerequisites (no cycles),
   theory and practical weights (total 100, default 40/60), minimum coverage.
2. **Question Bank** (`/questions`). Search and filters (skill, difficulty, type, status).
   A preview dialog shows the trainee-facing prompt only. Editor at `/questions/[id]`
   (`new` to create): title, prompt, type (single, multiple, true/false, code output,
   short answer, debugging), optional code block, options, skills with weights,
   difficulty, points, minutes, tags, explanation. The answer key sits in a panel marked
   as private. Statuses: draft, in review, published, archived.
3. **Assessment Builder** (`/assessments`, `/assessments/[id]`). List of templates with
   status and version, and "New assessment". The builder has an outline of sections,
   section instructions, adding published questions, reordering with up and down buttons,
   time limit, randomise switch, live totals (questions, points, minutes), skill
   distribution, trainee preview, version history. Publishing needs a name, at least one
   section and no empty section; it makes a read-only version. "New draft" copies the
   latest version.
4. **Roadmaps** (`/roadmaps`, `/roadmaps/[id]`). Same draft and version pattern. Ordered
   modules, each with objectives, prerequisites, effort, lessons and resources, tasks,
   checkpoint and completion criteria. Validation checklist, trainee preview, publish.
5. **Users** (`/users`). Table: name, email, role (admin, evaluator, trainee), status,
   last sign-in, invite state. Invite, change role, deactivate and reactivate, resend
   invite. A panel lists what each role may do (PRD §4). Deactivating asks to confirm;
   the last active admin cannot be removed or demoted.
6. **Audit Log** (`/audit`). Time, actor, action, entity, target, request ID. Filters,
   pagination, detail dialog with before and after. Read-only. Actions taken in screens
   1 to 5 add entries.
7. **Settings** (`/settings`). Organization name, theme (dark, light), language,
   notification switches, security and data-retention information. Theme and language
   apply at once and use the existing UI store and i18n.
8. **Reports** (`/reports`). Filters: date range, cohort, evaluator, skill, stage.
   Sections: trainee pipeline, pending reviews, skill gaps, stage distribution, roadmap
   completion, assessment completion. Bars drawn with CSS, each with a table view. CSV
   download of the filtered rows, "data as of" time, empty state.

## How it is built

- Follows the existing pattern: page in `pages/staff`, components in
  `components/<area>/`, a Pinia `<name>Store.ts`, mock data in `mocks/`, types in `types/`.
- Reuses the `V*` components; a new shared one goes in `layers/ui` with the `V` prefix.
- Rules with logic (publish checks, version copy, prerequisite cycles, last-admin guard,
  CSV escaping including spreadsheet formulas) are pure functions in
  `layers/core/utils`, with tests in `layers/core/tests`.
- All text through `t`, in `en.json` and `ar.json`, with RTL. `NuxtLinkLocale` for links.
  `useSeoMeta` on every page. Every list has an empty state.
- The sidebar gets the eight routes.

## Calls made by the builder

- The screen descriptions above are the full field lists. Stitch guides the look only;
  extras it mentions (usage counts, question version history, proficiency policy, theme
  preview cards) are left out.
- A published question is locked, so published assessments cannot change under it. "Copy
  as draft" makes a new question to edit.
- Practical tasks count as tests (decided in the previous design), so the Question Bank
  also has a "practical task" type: brief, requirements, acceptance criteria, no answer
  key. It can be added to assessments and uses the standard PRD §7.3 rubric; there is no
  rubric editor.
- Reports has its own mock set of 48 trainees matching the dashboard totals, and the CSV
  has one row per filtered trainee.
- Rich text is a plain multi-line field.
- Both apps share the auth design; each has one mock account.
- Without a backend there are no emailed links, so the reset page is opened by
  URL. There is no invitation page (removed at the user's request).
- Admin catalog skills use their own string ids; the four existing skill ids are reused
  and the shared `SkillId` type is not changed.
- The role permission panel is read-only.

## Done when

`pnpm test` and `pnpm typecheck` pass, and each screen works in English and Arabic,
light and dark, at phone and desktop width.
