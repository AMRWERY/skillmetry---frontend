# 01 — Product Requirements Document (PRD)

## 1. Product summary

**Product:** Skillmetry  
**Tagline:** Measure. Map. Grow.  
**Type:** Internal Frontend Assessment & Learning Platform  
**Primary outcome:** Give evaluators a repeatable, evidence-based way to understand a new trainee's current frontend ability and assign a realistic Vue/Nuxt learning plan.

Skillmetry is not a public course marketplace and not simply a static roadmap. It is an internal workflow system connecting assessment, review, skill evaluation, recommendation, learning tasks, and reassessment.

## 2. Problem statement

New trainees often arrive with different backgrounds and uneven skills. A CV or informal interview does not reliably reveal what they can do. Assigning every trainee the same roadmap wastes time, while relying on a single quiz score hides gaps in practical problem-solving.

Skillmetry addresses this by:

1. Using a consistent, versioned assessment process.
2. Measuring skills separately, using theoretical and practical evidence.
3. Showing strengths, gaps, confidence, and missing evidence.
4. Giving evaluators a draft track/stage recommendation they can approve or override.
5. Generating a track-based roadmap and recording progress against it.

## 3. Goals and non-goals

### Goals

- Standardize technical onboarding for frontend trainees.
- Assess fundamentals and Vue/Nuxt-specific skills.
- Mix objective theory questions with practical work.
- Make the assessment repeatable and auditable.
- Recommend the right starting stage without hiding individual skill gaps.
- Let evaluators create/update question banks, rubrics, tracks, and roadmaps without code changes.
- Track assigned learning, submissions, evaluator feedback, and reassessment history.

### Non-goals for MVP

- Public learner registration or paid subscriptions.
- React, Angular, backend, mobile, or other non-Vue tracks.
- Live collaborative coding editor.
- Automatic execution of arbitrary trainee code.
- AI-only scoring or AI-based hiring decisions.
- Full LMS features such as video hosting, certificates, forums, or payments.
- Automated plagiarism verdicts. Similarity checks may be explored later with clear human review.

## 4. Users and permissions

### Admin

Owns platform setup and access. Can invite/deactivate users, manage roles, cohorts, skills, question bank, assessment templates, tracks, roadmap content, and global reports. Can view audit history.

### Evaluator

Creates/assigns assessments if granted permission, reviews practical submissions, scores rubric criteria, writes feedback, approves/overrides recommendations, assigns or adjusts roadmaps, and tracks assigned trainees. Evaluators should only see trainees assigned to them or their cohort unless explicitly granted broader access.

### Trainee

Can view their profile, assigned assessment, assessment instructions, own answers before submission where allowed, published results, personal skill profile, assigned roadmap, resources, tasks, due dates, and feedback. Cannot edit scores or view other trainees' records.

### Permission principles

- Deny by default; enforce authorization in the API, not only in the UI.
- Admin permissions are explicit and auditable.
- Evaluator access is cohort/assignment scoped.
- Trainee access is self-only.
- Internal user creation is invitation/provisioning only; no public sign-up endpoint.

## 5. Core user journeys

### Journey A — New trainee assessment

1. Admin/evaluator creates a trainee profile and sends an invitation.
2. Evaluator assigns an assessment version and due date.
3. Trainee opens the introduction, reads rules, and starts an attempt.
4. The system records answers and autosaves where applicable.
5. Objective items are graded automatically on submission.
6. Practical tasks are submitted as repository/deployment links and optional files.
7. Evaluator reviews practical work using a rubric and adds evidence-based feedback.
8. The evaluation engine calculates skill-level scores and evidence coverage.
9. A rules-based recommendation is generated as a draft.
10. Evaluator reviews/approves or changes the recommendation.
11. A roadmap version is assigned to the trainee.

### Journey B — Learning and progress

1. Trainee opens their roadmap.
2. Each module shows objectives, prerequisites, resources, tasks, and acceptance criteria.
3. Trainee marks learning items complete and submits required work.
4. Evaluator reviews submissions and records feedback.
5. Progress is calculated from approved roadmap-item states, not just page views.
6. A checkpoint or reassessment is assigned when a stage is complete.

### Journey C — Assessment maintenance

1. Admin edits a draft assessment template.
2. Admin creates a new version when publishing changes.
3. Existing assignments and attempts retain their original version.
4. Reports distinguish results by assessment version.

## 6. Functional requirements

Priority: **P0** = MVP blocker, **P1** = important next, **P2** = later.

| ID | Requirement | Priority | Acceptance criteria |
|---|---|---:|---|
| FR-001 | Internal authentication | P0 | Invited users can sign in; disabled users cannot; no public registration exists. |
| FR-002 | Role-based access control | P0 | Admin, evaluator, and trainee permissions are enforced server-side. |
| FR-003 | Trainee directory | P0 | Authorized staff can create, search, filter, view, edit, and deactivate trainee profiles. |
| FR-004 | Cohort management | P1 | Admin can create cohorts and assign evaluators/trainees. |
| FR-005 | Skill taxonomy | P0 | Admin can manage categories, skills, descriptions, and required/optional status. |
| FR-006 | Question bank | P0 | Questions support type, skill mapping, difficulty, points, time estimate, tags, explanation, and draft/published status. |
| FR-007 | Versioned assessments | P0 | Published versions are immutable; edits create a new version. |
| FR-008 | Assessment assignment | P0 | Staff can assign a specific version, due date, time limit, and attempt limit to a trainee. |
| FR-009 | Assessment delivery | P0 | Trainee sees only assigned assessment content and can save permitted responses. |
| FR-010 | Autosave and submission | P0 | Answers are saved safely; submission is idempotent; attempt state transitions are validated. |
| FR-011 | Automatic grading | P0 | Supported objective questions are graded using server-held answer keys. |
| FR-012 | Practical submission | P0 | Trainee can submit repository URL, deployed URL, notes, and permitted attachments. |
| FR-013 | Practical review | P0 | Evaluator scores rubric criteria, adds comments, and submits review. |
| FR-014 | Skill evidence aggregation | P0 | Every displayed score links to its contributing evidence and coverage. |
| FR-015 | Track recommendation | P0 | Rules recommend a starting stage; evaluator can approve or override with reason. |
| FR-016 | Roadmap builder | P0 | Admin can build a versioned roadmap with modules, lessons, resources, prerequisites, tasks, and checkpoints. |
| FR-017 | Roadmap assignment | P0 | Evaluator can assign a roadmap version and optional trainee-specific adjustments. |
| FR-018 | Trainee roadmap view | P0 | Trainee sees ordered items, status, objectives, resources, due dates, and feedback. |
| FR-019 | Progress tracking | P1 | Completion is based on explicit completion/review states and is visible to staff and trainee. |
| FR-020 | Reassessment | P1 | Staff can assign another assessment; previous results remain unchanged. |
| FR-021 | Dashboard and reports | P1 | Staff can see counts, pending reviews, skill gaps, cohort progress, and export filtered reports. |
| FR-022 | Audit log | P0 | Sensitive actions and score/recommendation changes record actor, action, target, and timestamp. |
| FR-023 | Notifications | P1 | In-app notification for new assignment, review, feedback, and due date. |
| FR-024 | Theme and localization | P1 | Dark/light theme and English/Arabic-ready layout work; Arabic uses RTL direction. |

## 7. Assessment design

### 7.1 Assessment sections

A default assessment should be modular and configurable. Example blueprint:

| Section | Example content | Evidence type |
|---|---|---|
| Web foundations | HTML semantics, forms, accessibility basics | MCQ, scenario |
| CSS | box model, Flexbox, Grid, responsive layout | MCQ, code output, small implementation |
| JavaScript | scope, closures, arrays, objects, async, DOM, modules | MCQ, output prediction, debugging |
| TypeScript | types, unions, interfaces, generics, narrowing | MCQ, code reading, short code task |
| Git | branching, commits, merge conflicts, pull requests | scenario, practical explanation |
| Vue 3 | Composition API, reactivity, props/emits, lifecycle, composables | MCQ, code reading, practical task |
| Vue ecosystem | Vue Router, Pinia, API integration, forms | scenario, practical task |
| Nuxt | routing, layouts, data fetching, SSR/client boundaries | MCQ, code review, practical task |
| Engineering habits | debugging, naming, decomposition, accessibility, maintainability | practical rubric |

Use this as an initial bank map, not a requirement that every trainee answer every section. The selected assessment version should adapt to entry-level expectations and declared experience.

### 7.2 Supported question types in MVP

- Single-choice.
- Multiple-select.
- True/false.
- Code-output prediction.
- Short written response.
- Debugging / explain-the-fix.
- Practical submission task (repository/deployment URL, notes, optional attachments).

Do not expose `is_correct`, expected answer, evaluator notes, hidden rationale, or full answer keys in trainee-facing APIs.

### 7.3 Practical review rubric

Default criteria (editable per task):

- Functional correctness — 30%.
- Code structure and component boundaries — 20%.
- Reactivity/state and data flow — 15%.
- Readability and maintainability — 15%.
- Responsive behavior and accessibility — 10%.
- Error handling and edge cases — 10%.

Each criterion is scored 0–4 with anchored descriptions. Weighted total is normalized to 0–100. A reviewer must leave at least one actionable comment for any criterion below 3. Use a second reviewer for borderline/high-impact assessments if company policy requires it.

### 7.4 Skill score and evidence coverage

Each question/rubric criterion is linked to one or more skills with an explicit weight. The scoring engine stores raw evidence and the calculation version.

Recommended default balance for a skill measured by both types:

- Theory evidence: 40%.
- Practical evidence: 60%.

These are starting defaults and can be configured per skill. If a skill has no practical evidence, do not pretend that the theoretical result proves practical proficiency. Show the available score with a **low evidence coverage** label, or keep the skill as **provisional** until practical evidence exists.

**Skill score formula:**

`skill_score = sum(normalized_evidence_score * evidence_weight) / sum(available_evidence_weights)`

**Evidence coverage:**

`coverage = sum(available_evidence_weights) / sum(expected_evidence_weights)`

The UI must show score, level, evidence coverage, last assessed date, and evidence links. Keep missing evidence distinct from a score of zero.

### 7.5 Proficiency bands

Use configurable bands; initial proposal:

| Score | Label | Meaning |
|---:|---|---|
| 0–39 | Beginner | Needs guided instruction and foundational practice. |
| 40–59 | Basic | Understands some concepts but needs repeated practice. |
| 60–74 | Junior-ready | Can complete scoped work with review and support. |
| 75–89 | Intermediate | Can deliver common features with limited support. |
| 90–100 | Advanced | Strong evidence of depth, quality, and independent problem-solving. |

A band is descriptive, not a hiring verdict. Evaluators may override with a reason, and the audit log must capture both the generated and final decision.

### 7.6 Recommendation rules

The recommendation engine should be deterministic and explainable in MVP.

Example gates for entering the Vue application stage:

- JavaScript score at least 60 with coverage at least 70%.
- HTML score at least 55.
- CSS score at least 55.
- Git score at least 40.

If one or more gates fail, recommend the relevant foundations modules before Vue, rather than assigning a generic low overall level. If a skill is not assessed or coverage is low, request evidence instead of assuming failure or success.

Rules are configuration data with a version. The evaluator sees:

- Recommended start stage.
- Rules passed/failed.
- Missing evidence.
- Skill strengths and gaps.
- Why the recommendation was generated.

## 8. Information architecture / pages

### Staff workspace

1. Login / invitation acceptance.
2. Dashboard.
3. Trainees list.
4. Create/edit trainee.
5. Trainee profile and timeline.
6. Cohorts list/detail (P1).
7. Skill categories and skills.
8. Question bank list/detail/editor.
9. Assessment templates list/editor/version preview.
10. Assessment assignments.
11. Review queue.
12. Practical submission review.
13. Evaluation report and skill profile.
14. Track and recommendation rules.
15. Roadmap list/editor/version preview.
16. Roadmap assignment and progress.
17. Reports and exports (P1).
18. Users, roles, audit log, and settings.

### Trainee portal

1. Welcome / assessment instructions.
2. Assessment runner.
3. Submission confirmation.
4. My results (published only).
5. My skills.
6. My roadmap.
7. Module/lesson detail.
8. Assignment submission.
9. Feedback and progress.
10. Profile and account settings.

## 9. Non-functional requirements

- **Security:** server-side RBAC, secure session handling, rate limits, input validation, CSRF strategy, XSS-safe rendering, parameterized SQL, strict upload policy.
- **Privacy:** collect only required trainee data; restrict access; define retention/deletion process with company owner.
- **Reliability:** database transactions for submission/grading and status changes; idempotency for final submission.
- **Performance:** paginated lists, indexed search filters, server-side aggregation where appropriate; target p95 API response under 500 ms for ordinary reads under expected internal load (validate with real usage).
- **Accessibility:** keyboard navigation, visible focus, semantic forms, sufficient contrast, reduced-motion preference.
- **Auditability:** record versions and who changed sensitive evaluations.
- **Maintainability:** strict TypeScript, lint/type checks, unit/integration tests, migration discipline.
- **Localization:** avoid hardcoded UI strings; support EN and AR/RTL without duplicating business logic.

## 10. MVP release criteria

The MVP is ready for an internal pilot when:

1. Admin can invite users and maintain trainees, skills, question bank, assessment, rubric, track rules, and roadmap.
2. Evaluator can assign the published assessment version and review practical submissions.
3. Trainee can complete an assigned theory test and submit practical evidence.
4. The system produces skill-level scores with score breakdown, coverage, and evidence traceability.
5. A recommendation is explainable and requires evaluator approval before roadmap activation.
6. The trainee can view the approved roadmap and staff can monitor progress.
7. Authorization tests prove that trainees cannot access other users' data or hidden answers.
8. Audit entries exist for evaluation edits, recommendation overrides, and roadmap changes.
9. Backup and restore are tested in the chosen hosting environment.

## 11. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Quiz scores overstate ability | Combine theory with practical evidence and show coverage. |
| Inconsistent evaluator scoring | Anchored rubrics, examples, reviewer calibration, audit history. |
| Assessment leakage | Versioned question pools, limited exposure, answer-key isolation, item rotation. |
| Scope growth into a full LMS | Keep MVP focused on assessment → recommendation → roadmap. |
| Unsafe code execution | No code execution in MVP; isolate any future runner. |
| Stale results after content edits | Immutable published versions and explicit reassessment. |
| Biased or opaque recommendations | Explainable rules, evidence, human approval, override reason. |
