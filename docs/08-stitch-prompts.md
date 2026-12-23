# 08 — Stitch Prompts

Use the **Master Design Prompt** first to establish one visual system. Then use each screen prompt as a separate generation task, referencing the same design system. Do not ask Stitch to invent a new palette or navigation pattern for each screen.

## Master Design Prompt — Skillmetry

Design a premium internal web application named **Skillmetry** with the tagline **Measure. Map. Grow.** It is used by a company to assess new frontend trainees through theoretical tests and practical coding assignments, evaluate their skills, recommend a Vue.js/Nuxt.js learning stage, and track their roadmap progress.

Create a coherent high-fidelity responsive SaaS interface for desktop first (1440 px), then tablet and mobile. The UI must support dark and light themes, English-first content with Arabic/RTL-ready layout, accessible keyboard states, and reduced-motion preferences.

Visual direction: modern engineering workspace, calm and data-rich, refined typography, crisp spacing, subtle depth, rounded 14–18 px cards, thin borders, strong hierarchy, compact but breathable tables. Use Montserrat typography. Brand palette: electric indigo `#7667F7`, cyan `#42D6E8`, violet `#A78BFA`, amber `#F5BE55`; dark canvas `#0A0D18`, dark surface `#121A2B`, light canvas `#F5F7FC`, light surface `#FFFFFF`. Use the design tokens from the Skillmetry design system; do not introduce unrelated colors.

Use gradients sparingly: brand indigo-to-cyan only for primary brand moments and progress highlights. Success, warning, danger, and info colors must be semantic and readable. Avoid neon overload, glassmorphism everywhere, oversized gradients, and generic purple AI-dashboard styling.

Motion: subtle 140–320 ms transitions, small page fade/translate, card lift 2–3 px, button press scale 0.98, drawer/modal fade and translate, progress fill animation once. No perpetual motion on data cards. Honor reduced-motion settings.

Global staff shell: collapsible left sidebar, top bar with page title/breadcrumbs, global search, notifications, theme switch, user menu; main content with responsive max width. Navigation groups: Overview; Trainees; Assessments (Question Bank, Assessment Builder, Review Queue); Skills & Tracks; Roadmaps; Reports; Administration (Users, Audit Log, Settings). Use clear selected state and icon + label.

Create reusable components and states: buttons, search/filter fields, tabs, segmented controls, status badges, tables, pagination, score cards, skill progress bars, empty states, skeleton loaders, confirmation dialogs, drawers, toast notifications, form validation, and loading/disabled states. All data must look realistic but fictional. Avoid using real people's personal data.

Keep the UI focused on evidence-based trainee evaluation. Skill scores must show score, proficiency label, evidence coverage, and a link to evidence. Distinguish “not assessed” from zero. Recommendations must show why the system suggested a stage and require evaluator approval.

## Individual screen prompts

### 01 — Staff Dashboard

Create the Skillmetry staff dashboard using the shared shell and design system. Show four summary metrics: Active Trainees, Assessments In Progress, Reviews Waiting, and Roadmaps On Track. Below, create a two-column layout: a trainee progress overview with a small accessible chart and a pending-review queue with priority/status; then recent activity and a skill-gap distribution section. Add date range and cohort filters. Keep numbers fictional. Make the visual hierarchy clear and avoid oversized KPI cards. Include loading skeleton, no-data, and populated states. Desktop 1440 px, plus responsive tablet/mobile.

### 02 — Trainees List

Design a Trainees directory page. Include title, short description, primary “Add trainee” action, search, filters for status, evaluator, stage, and cohort, and a dense but readable table. Columns: trainee, current stage, latest assessment, overall signal, roadmap progress, assigned evaluator, status, last activity, actions. Show avatar initials rather than stock portraits. Include pagination, bulk selection only for safe actions, empty state, loading skeleton, and mobile stacked rows. Use semantic status badges.

### 03 — Create / Edit Trainee

Create a focused form page or right-side drawer for adding/editing a trainee. Sections: identity (full name, work email), onboarding (start date, experience range, prior technologies), assignment (evaluator, optional cohort), and private evaluator note with clear visibility warning. Show required-field indicators, inline validation, save/cancel actions, invitation status, and a success confirmation. Do not include unnecessary personal fields.

### 04 — Trainee Profile & Timeline

Design a trainee detail page with profile header, active status, evaluator, start date, and quick actions. Tabs: Overview, Assessments, Skills, Roadmap, Activity. Overview contains current recommendation card with approval status, skill snapshot, roadmap progress, recent submission, and a chronological timeline. Distinguish trainee-visible feedback from private evaluator notes. Show evidence coverage next to every skill score.

### 05 — Skill Taxonomy Manager

Design an admin skill catalog page with category sidebar or filter tabs and a searchable table/tree. Categories include Web Foundations, CSS, JavaScript, TypeScript, Git, Vue 3, Vue Ecosystem, Nuxt, Engineering Practice. Each skill row shows name, required/optional, mapped evidence types, prerequisite count, and active status. Include add/edit skill drawer with description, prerequisite selector, recommended theory/practical weights, minimum evidence coverage, and proficiency policy. Make hierarchy easy to scan.

### 06 — Question Bank

Create a question bank management screen with search, category/skill filters, difficulty, type, status, and “Create question” CTA. Table rows show question title/short prompt, type, skill tags, difficulty, points, estimated time, status, last updated, and actions. Provide a preview drawer that shows the trainee-facing prompt without exposing the answer key in general list context. Support draft, in review, published, archived states. Show question usage count and version history in the detail panel.

### 07 — Question Editor

Design a question authoring experience. Fields: title/internal label, prompt rich text, question type (single choice, multi-select, true/false, code output, short response, debugging), skill mapping with weights, difficulty, points, estimated time, tags, explanation, answer key (evaluator-only panel), and review status. For code prompts, use a readable code block editor with language selector and no execute/run action. Include trainee preview and save draft / submit for review / publish actions. Clearly label private answer-key content.

### 08 — Assessment Builder

Design an assessment builder with a left outline of sections and a main editing area. Header shows assessment name, draft/version badge, estimated duration, total points, and publish action. Allow adding question-bank items into ordered sections, setting section instructions, required skills, timing, and randomization. Show coverage of skills on a compact distribution panel. Include version history and a preview mode. Publishing requires validation and creates an immutable version.

### 09 — Assessment Assignment

Design an assignment flow for selecting trainee(s), an exact published assessment version, availability window, due date, time limit, attempt count, and instructions. Show validation warnings for missing prerequisites and duplicate active assignments. Include confirmation summary before assigning. Make it clear that assignment targets a version snapshot.

### 10 — Trainee Assessment Runner

Create a distraction-free trainee assessment interface. Header: assessment name, section progress, timer, and quiet autosave indicator. Main area shows one question at a time with question number, points, skill label, prompt, and correct input control. Add previous/next, question navigator, flag for review, and submit confirmation. Do not show answer keys or correctness feedback during an active attempt. For code examples, syntax-highlight read-only snippets; for text answers, provide clear character guidance. Ensure keyboard access and responsive mobile layout.

### 11 — Practical Task Submission

Design a trainee practical task detail and submission page. Show task objective, requirements, acceptance criteria, expected effort, allowed resources, and submission deadline. Submission fields: repository URL, deployed preview URL, short implementation notes, and optional approved attachments. Show upload constraints, privacy guidance, autosave, and final submission confirmation. Include a clear state: not started, in progress, submitted, under review, reviewed, needs changes.

### 12 — Evaluator Review Queue

Create a review queue screen with tabs for Needs Review, In Progress, Completed, and Reopened. Filters: due date, trainee, assessment, evaluator, and skill. Table columns: trainee, practical task, submitted date, days waiting, assigned reviewer, priority, status. Provide a side panel for quick context and an accessible empty state. Make overdue status obvious without using alarming decoration everywhere.

### 13 — Practical Evaluation Workspace

Design an evaluator workspace with a split layout. Left: trainee/task context, repository/deployment links, submitted notes, task requirements, and rubric. Right: anchored 0–4 score controls for each weighted criterion, per-criterion comment field, strengths, improvements, and overall summary. Show calculated normalized score live with breakdown. Prevent submission if required comments are missing for low criterion scores. Include save draft, request changes, and submit review actions. Keep evaluator-only controls clearly distinct from trainee-facing feedback.

### 14 — Skill Evaluation Report

Create a detailed evaluation report page. Header includes trainee, assessment version, evaluated date, evaluator, and recommendation status. Show a large overall signal but emphasize the skill-by-skill matrix. Each skill row/card includes score, level, coverage, theory/practical split, last evidence date, and evidence links. Highlight missing evidence separately from low scores. Include a recommendation panel with passed/failed gates and human-readable rationale, plus approve / override controls and reason field. Include print/export layout.

### 15 — Tracks & Recommendation Rules

Design an admin configuration page for the Vue/Nuxt learning track. Show stages in an ordered vertical path: Foundations, JavaScript Core, TypeScript, Vue Foundations, Vue Application Development, Nuxt, Advanced Frontend. Each stage contains required skills, threshold, minimum coverage, prerequisites, and next-stage rule. Provide a rule editor with test-sample preview showing pass/fail explanations. Clearly mark rules as draft or published version. Avoid presenting recommendation as an opaque AI score.

### 16 — Roadmap Builder

Create a roadmap editor for a versioned Vue/Nuxt learning roadmap. Left panel: ordered modules and drag handles. Main panel: selected module with objectives, prerequisites, estimated effort, lessons, resources, practical tasks, checkpoint, and completion criteria. Right panel: validation checklist and version metadata. Add preview as trainee and publish new version. Show warning that published versions cannot be edited in place.

### 17 — Trainee Roadmap Portal

Design the trainee's “My Roadmap” page with a clear next step. Header: assigned stage, completion progress, target checkpoint, and evaluator contact. Show a vertical learning path with modules, prerequisites, status, estimated effort, and completion. Completed items should feel rewarding but calm. Locked modules should explain the prerequisite. Add “Continue learning” action, resource links, and upcoming practical task. Include mobile-friendly timeline/cards.

### 18 — Roadmap Module Detail

Create a focused learning module page. Show objective, why it matters, prerequisite skills, topic checklist, curated resources, practical exercise, acceptance criteria, estimated effort, and a “Mark learning complete” or “Submit task” action. Include notes and evaluator feedback. Use clear distinction between self-reported learning completion and evaluator-approved task completion.

### 19 — Progress & Reassessment

Design a progress page that compares initial assessment and latest assessment by skill. Show score movement only when comparable assessment versions/policies exist; otherwise label comparison as non-comparable. Include roadmap completion, overdue tasks, upcoming checkpoint, feedback history, and reassessment action for staff. Avoid a misleading single progress percentage without explaining its calculation.

### 20 — Reports & Analytics

Create an internal reporting workspace with filters for date range, cohort, evaluator, skill, and stage. Sections: trainee pipeline, pending reviews, skill gaps, stage distribution, roadmap completion, and assessment completion. Provide data table alternatives for charts, CSV export action, and clear data freshness. Do not imply predictive hiring capability. Include an empty state when filters yield no records.

### 21 — Users, Roles & Audit Log

Design an administration area with tabs Users & Roles and Audit Log. Users table: name, email, role, status, last login, invite state, actions. Role editor shows explicit permissions. Audit log table: timestamp, actor, action, entity, target, request ID; detail drawer shows before/after diff for score or recommendation changes while redacting secrets. Include filters and pagination.

### 22 — Settings

Create a settings page with sections: Organization, Appearance (dark/light/system), Language (English/Arabic), Notification Preferences, Security, and Data Retention information. Include theme preview cards using the approved palette. Arabic option must preview RTL navigation and forms. Settings should be simple and safe; destructive actions require confirmation and admin permission.

### 23 — Authentication & Invitation

Design a branded sign-in and invitation acceptance flow. Keep the screen minimal, secure, and professional. Use Skillmetry logo and tagline. Sign-in: work email, password, show/hide password, forgot password, loading/error state. Invitation: set password, confirm password, clear invitation expiry message. No public sign-up link. Include secure account-help guidance and accessible labels.

## Stitch consistency checklist

- Reuse the same shell, typography, spacing, colors, button scale, and table styles across all screens.
- Always create loading, empty, error, success, disabled, and permission-denied states where applicable.
- Use realistic fictional data consistently for one sample trainee across profile, assessment, report, and roadmap screens.
- Use status text with color; never rely on color alone.
- Keep assessment-taking UI separate from admin authoring and evaluator review.
- Keep the answer key and evaluator-only notes private in all trainee screens.
- Respect reduced motion and mobile layout.
