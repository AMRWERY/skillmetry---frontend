# Admin Sidebar Screens and Auth Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Working mock-data screens for the eight unbuilt sidebar items in `apps/admin`, plus auth pages and sign-out.

**Architecture:** Rules are pure functions in `layers/core/utils` with their types in `layers/core/types`, tested with `node --test`. Each screen is a page over a Pinia store seeded from a mock file; nothing persists past reload except cookies (session, theme).

**Tech Stack:** Nuxt 4, Vue 3, TypeScript 6, Pinia, vee-validate (auto-imported `useForm`), `@nuxtjs/i18n`, Tailwind, `@nuxt/icon` (`material-symbols`).

**Spec:** `docs/superpowers/specs/2026-12-29-admin-sidebar-screens-design.md` (read it with this plan)

## Global Constraints

- No new dependency. No change to `apps/web`.
- Shared components live in `layers/ui` with the `V` prefix; other component files are kebab-case in `components/<area>/` (auto-registered without path prefix).
- No `interface`/`type` declarations in components, pages, stores or utils; they go in `types/` folders.
- Store files end in `Store.ts`. Links use `NuxtLinkLocale`; programmatic navigation uses `useLocalePath()`.
- All visible text through `const { t } = useI18n()`, added to **both** `apps/admin/app/i18n/locales/en.json` and `ar.json`. RTL works (use logical classes `ps-`, `start-`, `ms-`).
- Every page sets translated `title`, `ogTitle`, `description`, `ogDescription` with `useSeoMeta`, and `definePageMeta({ layout: "staff", crumbs: [...] })` for staff pages.
- Every list has an empty state. No button that looks active and does nothing. No `notBuilt` in new code.
- "Not assessed" is `null`, never shown as 0. Answer keys never appear in lists or previews.
- A published assessment or roadmap version is never edited in place. A published question is locked.
- Utils in `layers/core` import each other and types with relative paths ending `.ts` (tests run in plain Node).
- Follow existing patterns: `pages/staff/courses.vue` (list page), `components/courses/course-form-dialog.vue` (form dialog), `VDialog`, `VSelect`, `VSegmented`, `VTabs`, `VBadge`, `sm-card`, `sm-btn`, `sm-input`.

**Commands** (from the repo root):
- Tests: `pnpm test` → all pass, 0 fail.
- Types: `pnpm --filter @skillmetry/admin typecheck` → exits 0.
- Run: `pnpm dev:admin` → http://localhost:3001

**Screen check** (the last verification step of every UI task): run the app and click through the new screen in `/en` and `/ar`, dark and light, at 390 px and 1440 px. No console errors, no horizontal page scroll, no untranslated keys.

## Review Focus

1. An id in the URL that does not exist (`/staff/questions/nope`, `/assessments/nope`, `/roadmaps/nope`, also after a reload drops a new item) → a "not found" card with a link back, not a crash. (Tasks 4, 5, 6)
2. A draft assessment holding a question that was archived after being added → publishing is blocked and says why. (Task 5)
3. A cleared number field (`""`/`NaN`) in weights, points, minutes, effort or time limit → rejected with a message, never saved as 0 or NaN. (Tasks 3–6)
4. CSV cells containing commas, quotes, newlines, Arabic, or starting `= + - @` → opens correctly in a spreadsheet and runs no formula. (Task 9)
5. Inviting an email that already exists with different case or surrounding spaces → refused. (Task 7)

## File Structure

```
layers/core/types/authoring.ts     skills, questions, assessments, roadmaps
layers/core/types/admin.ts         users, audit, reports, settings
layers/core/utils/                 validate (extended), paginate, skill-rules, question-rules,
                                   versioning, assessment-rules, roadmap-rules, user-rules, csv, report
layers/core/tests/<name>.test.ts   one per util file, plus locales.test.ts
apps/admin/app/
  layouts/auth.vue   middleware/auth.global.ts
  pages/sign-in, forgot-password, reset-password, invite
  pages/staff/audit, skills, questions/{index,[id]}, assessments/{index,[id]},
              roadmaps/{index,[id]}, users, settings, reports
  components/<area>/  stores/<area>Store.ts  mocks/<area>.mock.ts
```

Each UI task also sets `to` on its item in `components/layout/app-sidebar.vue`.
Audit is built second (the spec lists it sixth) because every later screen records into it.

---

### Task 1: Sign-in pages and sign-out

**Files:**
- Modify: `layers/core/utils/validate.ts`, `apps/admin/app/components/layout/app-topbar.vue`, both locale files
- Create: `layers/core/types/admin.ts`, `layers/core/tests/auth.test.ts`, `layers/core/tests/locales.test.ts`
- Create in `apps/admin/app`: `mocks/user.mock.ts`, `stores/authStore.ts`, `middleware/auth.global.ts`, `layouts/auth.vue`, `pages/{sign-in,forgot-password,reset-password,invite}.vue`, `components/auth/password-field.vue`, `components/layout/user-menu.vue`

**Interfaces — Produces:**
- `isEmail(value: string): boolean`, `isPassword(value: string): boolean` (8 or more characters)
- `types/admin.ts`: `UserRole = "admin"|"evaluator"|"trainee"`; `UserStatus = "active"|"deactivated"`; `InviteState = "accepted"|"pending"|"expired"`; `StaffUser { id, name, email, role, status, invite, lastSignIn?: string }`
- `staffUsers: StaffUser[]` — `U-01` Amr Mohamed, admin; a second active admin; Karim Haddad, evaluator; Nadia Mansour and Tariq Al-Harbi, trainees; one pending, one expired, one deactivated (`former@acme-eng.internal`). Emails end `@acme-eng.internal`.
- `useAuthStore()`: `signedIn: boolean`, `user: StaffUser` (`U-01`), `signIn(email: string): boolean` (false for a deactivated user's email, case-insensitive), `signOut(): void`; cookie `skillmetry_staff`, `sameSite: "lax"`

- [ ] **Step 1: Write failing tests**

```ts
// auth.test.ts
test("email needs a dotted domain", () => {
  assert.equal(isEmail("layla@acme-eng.internal"), true);
  for (const bad of ["", "layla", "layla@acme", "a b@c.d"]) assert.equal(isEmail(bad), false);
});
test("password needs 8 characters", () => {
  assert.equal(isPassword("1234567"), false);
  assert.equal(isPassword("12345678"), true);
});
```

`locales.test.ts`: read `apps/admin/app/i18n/locales/{en,ar}.json` with `readFileSync`, flatten to dotted key paths, `assert.deepEqual` the sorted lists. Name it `"admin en and ar have the same keys"`.

- [ ] **Step 2:** `pnpm test` → `auth.test.ts` fails (not exported).
- [ ] **Step 3:** Implement the validators, types, mock and store.
- [ ] **Step 4:** `auth.global.ts`: strip `/^\/(en|ar)/` from `to.path`; a path starting `/staff` while signed out → `localePath("/sign-in")`; `/sign-in` while signed in → `localePath("/staff")`.
- [ ] **Step 5:** `auth` layout: centred column with logo (`/svg/skillmetry-mark-animated.svg`), `app.name`, `app.tagline`, `VToggleLocale`, `VToggleTheme`.
- [ ] **Step 6:** The four pages, each `definePageMeta({ layout: "auth" })`, validating as `apps/web/app/pages/sign-in.vue` does.
  - `password-field.vue`: `v-model`, props `label`, `autocomplete`, `error?`; show/hide button with translated `aria-label` and `aria-pressed`.
  - Sign-in: button disabled with a spinner for about 400 ms; `signIn` false → `role="alert"` message; true → `/staff`. A note says this is a demo. Link to forgot password. No sign-up link.
  - Forgot: after submit show "If an account exists for that email, a reset link has been sent." and a link back.
  - Reset: new + confirm (must match) → success message and link to sign-in.
  - Invite: same two fields; `?expired=1` shows "This invitation has expired. Ask an admin to send a new one." and no form.
- [ ] **Step 7:** `user-menu.vue` replaces the `notBuilt` button in the top bar: button with `aria-expanded`; panel with name, email, translated role, a Settings link (add it in Task 8; until then only Sign out), and Sign out (`signOut()` then `localePath("/sign-in")`). Closes on Escape, outside click (`onClickOutside`) and route change.
- [ ] **Step 8:** `pnpm test`, typecheck, screen check. Also: `/en/staff` signed out lands on sign-in; `former@acme-eng.internal` is refused.
- [ ] **Step 9: Commit** `feat(admin): add auth pages, demo session and sign-out`

### Task 2: Audit log

**Files:**
- Modify: `layers/core/types/admin.ts`, `layers/ui/components/VPagination.vue`, sidebar, locales
- Create: `layers/core/utils/paginate.ts`, `layers/core/tests/paginate.test.ts`; in `apps/admin/app`: `mocks/audit.mock.ts`, `stores/auditStore.ts`, `pages/staff/audit.vue`, `components/audit/{audit-table,audit-detail-dialog}.vue`

**Interfaces — Produces:**
- `AuditEntity = "skill"|"question"|"assessment"|"roadmap"|"user"|"settings"|"review"`
- `AuditAction = "created"|"updated"|"published"|"archived"|"statusChanged"|"invited"|"roleChanged"|"deactivated"|"reactivated"|"inviteResent"`
- `AuditEntry { id, at: string (ISO), actor: string, action: AuditAction, entity: AuditEntity, target: string, requestId: string, before?: Record<string, unknown>, after?: Record<string, unknown> }`
- `useAuditStore()`: `entries` (newest first), `record(action: AuditAction, entity: AuditEntity, target: string, before?: object, after?: object): void` — actor is `useAuthStore().user.name`; `before`/`after` are stored as deep copies
- `paginate<T>(list: T[], page: number, size: number): { rows: T[]; page: number; pages: number }` — `page` clamped to 1..`pages`; `pages` is at least 1

- [ ] **Step 1: Failing tests**

```ts
const list = [1, 2, 3, 4, 5];
test("returns one page", () => assert.deepEqual(paginate(list, 2, 2), { rows: [3, 4], page: 2, pages: 3 }));
test("clamps a page past the end", () => assert.deepEqual(paginate(list, 9, 2), { rows: [5], page: 3, pages: 3 }));
test("an empty list has one empty page", () => assert.deepEqual(paginate([], 1, 10), { rows: [], page: 1, pages: 1 }));
```

- [ ] **Step 2:** `pnpm test` → fails. Implement. → passes.
- [ ] **Step 3:** `VPagination`: add `pages?: number` and `v-model:page` (default 1). With `pages` set it renders working buttons; without it the current markup is unchanged.
- [ ] **Step 4:** Mock of about 25 entries including a score change and a recommendation override (PRD FR-022), using the existing people.
- [ ] **Step 5:** Page: filters (actor, action, entity, search on target), table (time, actor, action, entity, target, request ID; stacked cards on phone), 10 per page, filter change returns to page 1, detail dialog listing each changed field's before and after. Read-only. Sidebar `auditLog` → `/staff/audit`.
- [ ] **Step 6:** test, typecheck, screen check. **Commit** `feat(admin): add audit log`

### Task 3: Skills

**Files:**
- Create: `layers/core/types/authoring.ts`, `layers/core/utils/skill-rules.ts`, `layers/core/tests/skill-rules.test.ts`; in `apps/admin/app`: `mocks/skill.mock.ts`, `stores/skillStore.ts`, `pages/staff/skills.vue`, `components/skills/{skill-table,skill-form-dialog}.vue`
- Modify: sidebar, locales

**Interfaces — Produces:**
- `SkillCategory = "webFoundations"|"css"|"javascript"|"typescript"|"git"|"vue3"|"vueEcosystem"|"nuxt"|"engineering"`
- `CatalogSkill { id, name, category, description, required: boolean, prerequisiteIds: string[], theoryWeight: number, practicalWeight: number, minCoverage: number, active: boolean }`
- `skillIssues(skill: CatalogSkill, all: CatalogSkill[]): ("name"|"duplicate"|"weights"|"coverage"|"cycle")[]` — weights are whole numbers 0–100 summing to 100; coverage 0–100; duplicate is a trimmed, case-insensitive name match on another id
- `useSkillStore()`: `skills`, `nameOf(id: string): string`, `save(skill: CatalogSkill): boolean` (records audit)

- [ ] **Step 1: Failing tests.** Base fixture `skill(id, over)` with 40/60, coverage 70.

```ts
test("a valid skill has no issues", () => assert.deepEqual(skillIssues(skill("a"), []), []));
test("weights must total 100", () => assert.deepEqual(skillIssues(skill("a", { theoryWeight: 50 }), []), ["weights"]));
test("a cleared weight is rejected", () => assert.deepEqual(skillIssues(skill("a", { theoryWeight: NaN }), []), ["weights"]));
test("names are unique ignoring case", () =>
  assert.deepEqual(skillIssues(skill("b", { name: " pinia " }), [skill("a", { name: "Pinia" })]), ["duplicate"]));
test("prerequisites cannot loop", () => {
  const all = [skill("a"), skill("b", { prerequisiteIds: ["a"] }), skill("c", { prerequisiteIds: ["b"] })];
  assert.deepEqual(skillIssues(skill("a", { prerequisiteIds: ["c"] }), all), ["cycle"]);
  assert.deepEqual(skillIssues(skill("a", { prerequisiteIds: ["a"] }), all), ["cycle"]);
});
```

- [ ] **Step 2:** fail → implement → pass.
- [ ] **Step 3:** Mock: about 16 skills over all nine categories; include ids `composition`, `pinia`, `typescript`, `nuxtSsr` with the names in `layers/core/utils/skills.ts`.
- [ ] **Step 4:** Page: `VTabs` (All + nine categories, with counts), search, table (name, required/optional, evidence types derived from weights above 0, prerequisite count, active) and add/edit dialog with every `CatalogSkill` field; new ids are `sk-${Date.now()}`. Issues show beside their fields. Sidebar `skills` → `/staff/skills`.
- [ ] **Step 5:** test, typecheck, screen check. **Commit** `feat(admin): add skill catalog`

### Task 4: Question Bank and editor

**Files:**
- Modify: `layers/core/types/authoring.ts`, sidebar, locales
- Create: `layers/core/utils/question-rules.ts`, `layers/core/tests/question-rules.test.ts`; in `apps/admin/app`: `mocks/question.mock.ts`, `stores/questionStore.ts`, `pages/staff/questions/{index,[id]}.vue`, `components/questions/{question-table,question-preview,question-preview-dialog,question-fields,question-options,answer-key-panel,question-skills}.vue`, `layers/ui/components/VNotFound.vue`

**Interfaces:**
- Consumes: `useSkillStore().skills`/`nameOf`, `useAuditStore().record`
- Produces:
  - `QuestionType = "single"|"multiple"|"trueFalse"|"codeOutput"|"short"|"debugging"|"practical"`; `Difficulty = "easy"|"medium"|"hard"`; `QuestionStatus = "draft"|"inReview"|"published"|"archived"`; `CodeLanguage = "vue"|"ts"|"js"|"css"|"html"`
  - `BankQuestion { id, title, prompt, type, code: string, codeLanguage, options: { id: string; text: string }[], skills: { skillId: string; weight: number }[], difficulty, points: number, minutes: number, tags: string[], explanation: string, answer: string[], requirements: string[], criteria: string[], status, updatedOn: string }` — `answer` holds correct option ids for choice types, or one expected text
  - `QuestionPreview = Omit<BankQuestion, "answer"|"explanation"|"status"|"updatedOn"|"tags">`
  - `questionIssues(q): ("title"|"prompt"|"skills"|"points"|"minutes"|"options"|"answer"|"requirements")[]`
  - `canMove(from: QuestionStatus, to: QuestionStatus): boolean`
  - `toPreview(q: BankQuestion): QuestionPreview`
  - `useQuestionStore()`: `questions`, `find(id)`, `saveDraft(q): boolean` (needs a title; only draft or inReview), `move(id, status): boolean`, `copyAsDraft(id): string | undefined` (new id)
  - `VNotFound` props `{ to: string; linkLabel: string; message: string }`

Rules: issues — title/prompt non-blank; at least one skill, each weight a number above 0; points and minutes above 0; `single`, `multiple`, `trueFalse`: 2+ options, none blank; `single`/`trueFalse` exactly one answer, `multiple` at least one, every answer an existing option id; `codeOutput`: non-blank expected output; `short`/`debugging`: answer optional; `practical`: 1+ non-blank requirement and criterion, no answer. Moves: draft→inReview, inReview→draft, draft|inReview→published, published→archived; nothing else. `inReview` and `published` require no issues.

- [ ] **Step 1: Failing tests.** Fixture `question(over)` = valid `single` with options `o1`,`o2`, answer `["o1"]`.

```ts
test("a complete question has no issues", () => assert.deepEqual(questionIssues(question()), []));
test("a single choice needs exactly one answer", () => assert.deepEqual(questionIssues(question({ answer: ["o1", "o2"] })), ["answer"]));
test("an answer must be one of the options", () => assert.deepEqual(questionIssues(question({ answer: ["gone"] })), ["answer"]));
test("cleared numbers are rejected", () => assert.deepEqual(questionIssues(question({ points: NaN, minutes: 0 })), ["points", "minutes"]));
test("a practical task needs requirements, not an answer", () => {
  const task = { type: "practical" as const, options: [], answer: [] };
  assert.deepEqual(questionIssues(question({ ...task, requirements: [], criteria: [] })), ["requirements"]);
  assert.deepEqual(questionIssues(question({ ...task, requirements: ["r"], criteria: ["c"] })), []);
});
test("published questions can only be archived", () => {
  assert.equal(canMove("published", "draft"), false);
  assert.equal(canMove("published", "archived"), true);
  assert.equal(canMove("archived", "published"), false);
});
test("the preview carries no answer key", () => {
  const preview = toPreview(question({ explanation: "why" })) as Record<string, unknown>;
  assert.equal("answer" in preview, false);
  assert.equal("explanation" in preview, false);
});
```

- [ ] **Step 2:** fail → implement → pass.
- [ ] **Step 3:** Mock: the nine questions from `mocks/review.mock.ts` (published), its two tasks as `practical`, and a few drafts, one in review, one archived, covering every type.
- [ ] **Step 4:** List: search, filters (skill, difficulty, type, status), table (title and short prompt, type, skill tags, difficulty, points, minutes, status, updated, actions: preview, open, copy as draft, archive). `question-preview` takes a `QuestionPreview` only.
- [ ] **Step 5:** Editor (`[id]`, `new` creates `q-${Date.now()}`): fields per spec; code block is a `textarea` with `dir="ltr"` and a language select, no run action; `trueFalse` fixes two options (True/False); changing type clears `options` and `answer`. Answer key sits in its own bordered panel labelled private. Buttons: Save draft, Submit for review, Publish; failures list the issues. Published or archived: all fields disabled, only Copy as draft (and Archive). Unknown id → `VNotFound`. Sidebar `questionBank` → `/staff/questions`.
- [ ] **Step 6:** test, typecheck, screen check plus `/en/staff/questions/nope`. **Commit** `feat(admin): add question bank and editor`

### Task 5: Assessment Builder

**Files:**
- Modify: `layers/core/types/authoring.ts`, sidebar, locales
- Create: `layers/core/utils/{versioning,assessment-rules}.ts`, `layers/core/tests/{versioning,assessment-rules}.test.ts`; in `apps/admin/app`: `mocks/assessment.mock.ts`, `stores/assessmentStore.ts`, `pages/staff/assessments/{index,[id]}.vue`, `components/assessments/{assessment-outline,section-editor,question-picker-dialog,assessment-summary,assessment-preview-dialog,version-history}.vue`

**Interfaces:**
- Consumes: `useQuestionStore().questions`, `toPreview`, `question-preview.vue`, `VNotFound`, `useSkillStore().nameOf`
- Produces:
  - `Version<T> { number: number; content: T; publishedOn?: string }`, `VersionedDoc<T> { id: string; versions: Version<T>[] }`
  - `latest<T>(doc): Version<T>`; `newDraft<T>(doc): VersionedDoc<T>` (returns `doc` unchanged if latest is a draft, else appends a deep copy numbered +1); `publishLatest<T>(doc, today: string): VersionedDoc<T>` (no-op if already published); both return new objects
  - `moveItem<T>(list: T[], index: number, delta: -1 | 1): T[]` (in `versioning.ts`; out of range returns a copy unchanged)
  - `AssessmentContent { name, sections: { id, title, instructions: string; questionIds: string[] }[], timeLimit: number, randomise: boolean }`
  - `assessmentIssues(content, questions): ("name"|"timeLimit"|"noSections"|"emptySection"|"unpublishedQuestion")[]`
  - `assessmentTotals(content, questions): { questions: number; points: number; minutes: number }`
  - `skillDistribution(content, questions): { skillId: string; points: number }[]` — a question's points split in proportion to its skill weights, sorted by points descending

- [ ] **Step 1: Failing tests**

```ts
// versioning.test.ts  (doc = one published version 1 with content { name: "A" })
test("a new draft copies the published version", () => {
  const next = newDraft(doc);
  latest(next).content.name = "B";
  assert.equal(latest(next).number, 2);
  assert.equal(next.versions[0]!.content.name, "A");
});
test("a second draft is not added", () => assert.equal(newDraft(newDraft(doc)).versions.length, 2));
test("publishing keeps the first date", () => assert.equal(latest(publishLatest(doc, "2030-01-01")).publishedOn, "2026-12-01"));
test("moving past an end changes nothing", () => assert.deepEqual(moveItem([1, 2], 0, -1), [1, 2]));
test("moves an item down", () => assert.deepEqual(moveItem([1, 2, 3], 0, 1), [2, 1, 3]));
```

```ts
// assessment-rules.test.ts  (published q1: 10 points, 5 minutes, skills a:1 b:1; archived q2)
test("an empty assessment cannot publish", () =>
  assert.deepEqual(assessmentIssues(content({ name: " ", sections: [] }), qs), ["name", "noSections"]));
test("empty sections and cleared time block publishing", () =>
  assert.deepEqual(assessmentIssues(content({ timeLimit: NaN, sections: [section([])] }), qs), ["timeLimit", "emptySection"]));
test("an archived question blocks publishing", () =>
  assert.deepEqual(assessmentIssues(content({ sections: [section(["q2"])] }), qs), ["unpublishedQuestion"]));
test("totals and distribution", () => {
  const c = content({ sections: [section(["q1"])] });
  assert.deepEqual(assessmentTotals(c, qs), { questions: 1, points: 10, minutes: 5 });
  assert.deepEqual(skillDistribution(c, qs), [{ skillId: "a", points: 5 }, { skillId: "b", points: 5 }]);
});
```

- [ ] **Step 2:** fail → implement → pass.
- [ ] **Step 3:** Store `useAssessmentStore()`: `docs: VersionedDoc<AssessmentContent>[]`, `find(id)`, `create(): string`, `saveContent(id, content): boolean` (draft only), `addQuestions(id, sectionId, ids): number` (skips ones already in any section), `publish(id): boolean` (no issues), `startDraft(id)`. Mock: one published "Onboarding Assessment" with 3 sections, one draft.
- [ ] **Step 4:** List: name, status, version, questions, points, updated; New assessment. Empty state.
- [ ] **Step 5:** Builder: section outline with add, rename, remove, up/down; section instructions; picker dialog of **published** questions with search; question up/down and remove; time limit, randomise; summary with totals and a CSS-bar skill distribution (with the numbers as text); trainee preview dialog using `question-preview`; version history that opens any version read-only; Publish lists issues; New draft on a published one. Unknown id → `VNotFound`. Sidebar `assessmentBuilder` → `/staff/assessments`.
- [ ] **Step 6:** test, typecheck, screen check. Also archive a question used in the draft and confirm publishing is refused. **Commit** `feat(admin): add assessment builder`

### Task 6: Roadmaps

**Files:**
- Modify: `layers/core/types/authoring.ts`, sidebar, locales
- Create: `layers/core/utils/roadmap-rules.ts`, `layers/core/tests/roadmap-rules.test.ts`; in `apps/admin/app`: `mocks/roadmap.mock.ts`, `stores/roadmapStore.ts`, `pages/staff/roadmaps/{index,[id]}.vue`, `components/roadmaps/{module-list,module-editor,line-list-field,resource-list-field,roadmap-checklist,roadmap-preview-dialog}.vue`
- Reuse `components/assessments/version-history.vue`

**Interfaces:**
- Consumes: `VersionedDoc`, `newDraft`, `publishLatest`, `latest`, `moveItem`, `isWebUrl`, `VNotFound`
- Produces:
  - `RoadmapModuleDraft { id, title: string, objectives: string[], prerequisiteIds: string[], effortHours: number, lessons: string[], resources: { title: string; url: string }[], tasks: string[], checkpoint: string, criteria: string[] }`
  - `RoadmapContent { name: string; modules: RoadmapModuleDraft[] }`
  - `RoadmapIssue { code: "name"|"noModules"|"title"|"objectives"|"effort"|"work"|"criteria"|"prerequisiteOrder"|"url"; moduleId?: string }`
  - `roadmapIssues(content): RoadmapIssue[]` — `objectives`/`criteria`: at least one non-blank line; `effort`: above 0; `work`: no non-blank lesson or task; `prerequisiteOrder`: a prerequisite is not an earlier module in the list; `url`: a resource with a blank title or failing `isWebUrl`

- [ ] **Step 1: Failing tests** (fixture `mod(id, over)` = valid module)

```ts
const codes = (c: RoadmapContent) => roadmapIssues(c).map((i) => i.code);
test("a complete roadmap has no issues", () => assert.deepEqual(codes({ name: "Vue", modules: [mod("a")] }), []));
test("needs a module", () => assert.deepEqual(codes({ name: "Vue", modules: [] }), ["noModules"]));
test("prerequisites must come earlier", () =>
  assert.deepEqual(roadmapIssues({ name: "Vue", modules: [mod("a", { prerequisiteIds: ["b"] }), mod("b")] }),
    [{ code: "prerequisiteOrder", moduleId: "a" }]));
test("blank effort, work and unsafe links are caught", () =>
  assert.deepEqual(codes({ name: "Vue", modules: [mod("a", { effortHours: NaN, lessons: [" "], tasks: [], resources: [{ title: "x", url: "javascript:alert(1)" }] })] }),
    ["effort", "work", "url"]));
```

- [ ] **Step 2:** fail → implement → pass.
- [ ] **Step 3:** Store `useRoadmapStore()` with the same method names as `useAssessmentStore` (`docs`, `find`, `create`, `saveContent`, `publish`, `startDraft`). Mock: "Vue & Nuxt Foundations", published, 6 modules (PRD pilot content), and one draft.
- [ ] **Step 4:** List page and editor: ordered module list with up/down, selected module editor, checklist that lists issues by module (selecting one opens that module), version history, trainee preview (no private data), "published versions cannot be edited" notice, Publish, New draft. Removing a module also removes it from others' prerequisites. Unknown id → `VNotFound`. Sidebar `roadmaps` → `/staff/roadmaps`.
- [ ] **Step 5:** test, typecheck, screen check. **Commit** `feat(admin): add roadmap builder`

### Task 7: Users and roles

**Files:**
- Create: `layers/core/utils/user-rules.ts`, `layers/core/tests/user-rules.test.ts`; in `apps/admin/app`: `stores/userStore.ts`, `pages/staff/users.vue`, `components/users/{user-table,invite-dialog,role-permissions}.vue`
- Modify: `stores/authStore.ts` (`signIn` checks `useUserStore().users`), sidebar, locales

**Interfaces:**
- Consumes: `StaffUser`, `staffUsers`, `isEmail`, `useAuditStore().record`, `VDialog`
- Produces:
  - `userGuard(users: StaffUser[], id: string, change: { role?: UserRole; status?: UserStatus }, selfId: string): "lastAdmin"|"self"|null` — `self`: deactivating your own account; `lastAdmin`: the change removes the only active admin whose invite is accepted
  - `inviteIssues(input: { name: string; email: string }, users: StaffUser[]): ("name"|"email"|"duplicate")[]`
  - `useUserStore()`: `users`, `invite({name,email,role}): boolean`, `changeRole(id, role)`, `setStatus(id, status)` (both return the guard result), `resendInvite(id): boolean` (pending or expired → pending)

- [ ] **Step 1: Failing tests** (`users` = admin `u1`, evaluator `u2`, pending admin `u3`)

```ts
test("the last active admin cannot be demoted", () =>
  assert.equal(userGuard(users, "u1", { role: "evaluator" }, "u1"), "lastAdmin"));
test("you cannot deactivate yourself", () =>
  assert.equal(userGuard(users, "u1", { status: "deactivated" }, "u1"), "self"));
test("another user can be deactivated", () =>
  assert.equal(userGuard(users, "u2", { status: "deactivated" }, "u1"), null));
test("a duplicate email is refused whatever its case", () =>
  assert.deepEqual(inviteIssues({ name: "X", email: "  LAYLA@acme-eng.internal " }, users), ["duplicate"]));
```

- [ ] **Step 2:** fail → implement → pass. `invite` stores the email trimmed and lowercased.
- [ ] **Step 3:** Page: search, role and status filters, table (name, email, role select, status, last sign-in, invite state, actions), invite dialog, deactivate confirmation dialog, role permissions panel from PRD §4 (read-only). A refused guard shows a toast saying why and the select reverts. Every change records an audit entry with before/after. Sidebar `users` → `/staff/users`.
- [ ] **Step 4:** test, typecheck, screen check. **Commit** `feat(admin): add user management`

### Task 8: Settings and system theme

**Files:**
- Modify: `layers/core/types/theme.ts`, `layers/core/stores/uiStore.ts`, `components/layout/user-menu.vue` (add the Settings link), sidebar, locales
- Create: `layers/core/utils/theme.ts`, `layers/core/tests/theme.test.ts`; in `apps/admin/app`: `plugins/system-theme.client.ts`, `stores/settingsStore.ts`, `pages/staff/settings.vue`

**Interfaces — Produces:**
- `ThemePreference = ThemeName | "system"`
- `resolveTheme(preference: ThemePreference, prefersDark: boolean): ThemeName`
- `useUiStore()` adds `themePreference` (cookie `skillmetry_theme_preference`, default `null` meaning "use `theme`") and `setThemePreference(value: ThemePreference)`; `toggleTheme` also sets the preference to the chosen explicit theme. Existing behaviour in `apps/web` is unchanged.
- `useSettingsStore()`: `organization: string`, `notifications: { assignment, review, feedback, dueDate: boolean }`, `save(input): boolean` (organization non-blank; records audit)

- [ ] **Step 1: Failing tests**

```ts
test("system follows the device", () => {
  assert.equal(resolveTheme("system", true), "dark");
  assert.equal(resolveTheme("system", false), "light");
});
test("an explicit theme ignores the device", () => assert.equal(resolveTheme("light", true), "light"));
```

- [ ] **Step 2:** fail → implement → pass. The plugin watches `usePreferredDark()` and, when the preference is `system`, sets `theme` (also on first load).
- [ ] **Step 3:** Page sections: Organization; Appearance (`VSegmented` dark/light/system, applies at once); Language (`VSegmented`, uses `setLocale` as `VToggleLocale` does); Notifications (checkbox switches); Security and Data retention (read-only text). Save button for organization and notifications with a toast. Sidebar `settings` → `/staff/settings`.
- [ ] **Step 4:** test, typecheck, screen check. Also with "system" selected, flip the OS or DevTools colour scheme, and confirm `apps/web` typechecks: `pnpm --filter @skillmetry/web typecheck`.
- [ ] **Step 5: Commit** `feat(admin): add settings and system theme`

### Task 9: Reports

**Files:**
- Modify: `layers/core/types/admin.ts`, sidebar, locales
- Create: `layers/core/utils/{csv,report}.ts`, `layers/core/tests/{csv,report}.test.ts`; in `apps/admin/app`: `mocks/report.mock.ts`, `pages/staff/reports.vue`, `components/reports/{report-filters,report-section}.vue`

**Interfaces:**
- Consumes: `dashboardMock` totals (48 trainees, 6 not assessed, 14 reviews waiting), `skillNames`, `skillIds`
- Produces:
  - `ReportTrainee { id, name, cohort, evaluator: string | null, stage: number | null, skills: Record<SkillId, number | null>, roadmapProgress: number | null, assessment: "notStarted"|"inProgress"|"completed", pendingReviews: number, activeOn: string }`
  - `ReportFilters { from: string, to: string, cohort: string, evaluator: string, stage: string, skill: string }` — `""` for an open date, `"all"` otherwise
  - `filterReport(rows, filters): ReportTrainee[]` — `skill` does not drop trainees
  - `summarise(rows, skills: SkillId[]): { pipeline: { notAssessed, inProgress, assessed }, pendingReviews: number, gaps: { skill, below, notAssessed }[], stages: { stage: number, count }[], roadmap: { bucket: "notStarted"|"under50"|"over50"|"done", count }[], assessments: { state, count }[] }` — `below` is score under 60; `null` counts only as not assessed; `pipeline.notAssessed` is `stage === null`, `inProgress` is stage set and assessment not completed, `assessed` the rest
  - `toCsv(headers: string[], rows: (string | number | null)[][]): string` — UTF-8 BOM, CRLF, quote cells containing `"`, comma, CR or LF with quotes doubled; `null` → empty; prefix `'` to **strings** starting `=`, `+`, `-`, `@`, tab or CR

- [ ] **Step 1: Failing tests**

```ts
// csv.test.ts
const body = (cell: string | number | null) => toCsv(["h"], [[cell]]).slice("\uFEFFh\r\n".length);
test("starts with a BOM and keeps Arabic", () => assert.equal(toCsv(["الاسم"], []), "\uFEFFالاسم"));
test("quotes commas, quotes and newlines", () => assert.equal(body('a,"b"\nc'), '"a,""b""\nc"'));
test("neutralises formulas", () => {
  for (const bad of ["=1+1", "+1", "-1", "@x"]) assert.equal(body(bad), `'${bad}`);
});
test("numbers and empties stay plain", () => {
  assert.equal(body(-5), "-5");
  assert.equal(body(null), "");
});
```

```ts
// report.test.ts  (fixtures: A stage 2, pinia 40; B stage null, all skills null)
test("not assessed is not a low score", () =>
  assert.deepEqual(summarise(rows, ["pinia"]).gaps, [{ skill: "pinia", below: 1, notAssessed: 1 }]));
test("filters by stage and date", () => {
  assert.equal(filterReport(rows, filters({ stage: "2" })).length, 1);
  assert.equal(filterReport(rows, filters({ from: "2027-01-01", to: "2026-01-01" })).length, 0);
});
test("the mock matches the dashboard", () => {
  assert.equal(reportTrainees.length, 48);
  assert.equal(reportTrainees.filter((r) => r.stage === null).length, 6);
  assert.equal(reportTrainees.reduce((n, r) => n + r.pendingReviews, 0), 14);
});
```

- [ ] **Step 2:** fail → implement. The mock builds 48 rows deterministically from the index (no `Math.random`), starting with the five people in `mocks/trainee.mock.ts`; it uses only `import type`. → pass.
- [ ] **Step 3:** Page: filters; six sections, each CSS bars with numeric labels and a `VSegmented` chart/table switch; skill filter narrows the gaps section and the CSV skill columns; "Data as of" today; empty state when no rows; Download CSV (one row per filtered trainee, translated headers, `Blob` + temporary link, file `skillmetry-report-<date>.csv`, disabled when empty). A note says reports describe progress and do not predict performance. Sidebar `reports` → `/staff/reports`.
- [ ] **Step 4:** test, typecheck, screen check; open the CSV and confirm Arabic reads correctly.
- [ ] **Step 5:** Click every sidebar item: none shows "This screen is not built yet." **Commit** `feat(admin): add reports`
