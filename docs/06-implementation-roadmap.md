# 06 — Implementation Roadmap

The plan is organized into deliverable phases rather than calendar promises. Estimate each phase after the team's capacity, existing infrastructure, and review process are known.

## Phase 0 — Product and assessment calibration

**Deliverables**
- Confirm initial Vue/Nuxt skills and proficiency definitions.
- Choose first assessment blueprint and difficulty distribution.
- Define practical task brief and evaluator rubric anchors.
- Agree recommendation gates and minimum evidence coverage.
- Confirm privacy, trainee data, retention, hosting, and backup requirements.

**Exit criteria**
- Training owner signs off the assessment blueprint and recommendation rules.
- At least one evaluator can score the same sample submission and discuss scoring differences.

## Phase 1 — Foundation and access

**Deliverables**
- Two npm projects (frontend/backend), linting, formatting, strict TypeScript, CI checks.
- Nuxt shell, staff/trainee layouts, theme and localization foundations.
- Express app, centralized errors/logging, health endpoint.
- PostgreSQL migrations, seed framework, repository pattern.
- Authentication, invitation flow, roles, route policies, audit events.

**Exit criteria**
- Admin can invite an evaluator and trainee.
- Users can sign in/out and disabled users are rejected.
- API authorization tests cover admin/evaluator/trainee/self-only access.

## Phase 2 — Trainees and skill taxonomy

**Deliverables**
- Trainee directory, create/edit form, profile/timeline shell.
- Skill categories, skill editor, prerequisites, active status.
- Seed Vue/Nuxt foundational taxonomy.

**Exit criteria**
- Staff can create and search trainees.
- Skill taxonomy is data-driven and version-safe where policy requires it.

## Phase 3 — Question bank and assessment authoring

**Deliverables**
- Question CRUD and review workflow.
- Question types and skill mapping.
- Assessment template and immutable version publishing.
- Assessment preview and assignment creation.

**Exit criteria**
- Admin can author a versioned assessment and assign a specific version.
- Trainee DTOs do not contain answer keys or evaluator-only fields.

## Phase 4 — Assessment runner and objective grading

**Deliverables**
- Trainee assessment introduction and runner.
- Timers, autosave, resume policy, submission idempotency.
- Server-side objective grading.
- Attempt state transitions and submission receipt.

**Exit criteria**
- Trainee can complete a test and see a submission confirmation.
- Reload/network retry does not duplicate submissions or corrupt answers.
- Expired/late/duplicate submission policies are covered by tests.

## Phase 5 — Practical submissions and review

**Deliverables**
- Practical task brief and submission UI.
- URL/file metadata validation and private storage integration.
- Rubric templates and evaluator review queue.
- Review scores, criterion feedback, and final review submission.

**Exit criteria**
- Evaluator can review a trainee's repository/deployed link using a rubric.
- A published review is immutable; correction produces a traceable new record.

## Phase 6 — Skill evaluation and recommendation

**Deliverables**
- Pure scoring-engine package and unit tests.
- Evidence aggregation and skill profile.
- Evidence coverage and provisional state.
- Versioned track rules and recommendation explanation.
- Approve/override workflow with reason and audit entry.

**Exit criteria**
- Each skill score can be traced to question/review evidence.
- Missing evidence is not shown as zero.
- A recommendation cannot be finalized without an authorized evaluator decision.

## Phase 7 — Roadmap builder and trainee learning portal

**Deliverables**
- Roadmap template editor and immutable published versions.
- Module/lesson/resource editor.
- Assign roadmap to trainee as a snapshot.
- Trainee roadmap, task updates, completion, feedback.

**Exit criteria**
- Evaluator can assign a roadmap version.
- Trainee can navigate modules and update permitted progress states.
- Staff can inspect roadmap progress and evidence.

## Phase 8 — Reports, hardening, and pilot

**Deliverables**
- Operational dashboard, filters, review backlog, trainee progress report.
- CSV export with permission checks and audit log.
- Responsive/accessibility pass and EN/AR RTL QA.
- Security review, dependency scan, backup/restore drill, monitoring.
- Pilot feedback loop and fixes.

**Exit criteria**
- End-to-end pilot workflow passes with sample trainees.
- Backup restore is demonstrated.
- Critical authorization, data leakage, and scoring defects are resolved.

## Test strategy

| Layer | What to test |
|---|---|
| Unit | Scoring formulas, proficiency bands, recommendation gates, validation schemas, state machines |
| API integration | Auth, authorization, version publication, attempt submission, objective grading, practical review, audit logging |
| Database | Migrations, FK/check constraints, unique constraints, transactions |
| E2E | Invite → sign in → assessment → submit → review → result → recommendation → roadmap |
| Security | IDOR, answer-key leakage, CSRF/session handling, upload validation, role escalation, rate limits |
| Accessibility | Keyboard flows, contrast, focus order, reduced motion, screen-reader labels |

## Definition of done for every feature

- User story and acceptance criteria met.
- Server-side authorization is covered by tests.
- Input validated at boundary; output DTO allow-listed.
- Loading, empty, error, and success states designed.
- Responsive behavior checked.
- Audit event added for sensitive state changes.
- Documentation/API contract updated.
- No unresolved critical/high security issue.

## Suggested first pilot content

- 1 onboarding assessment with 35–50 questions/items across foundations, JavaScript, Git, TypeScript, Vue, and Nuxt.
- 1 practical task: build a small responsive product listing/detail flow with API-state handling and basic validation.
- 1 rubric with 5–6 weighted criteria.
- 1 Vue/Nuxt roadmap with 6–8 modules, each containing objectives, references, tasks, and a checkpoint.

The number of questions and task complexity should be calibrated using actual completion time and evaluator agreement during the pilot.
