# 04 — Frontend Project Structure

The frontend is a standalone Nuxt 4 project (npm). It talks to the backend only through the HTTP API (`/api/v1`). See the backend project for API, database and scoring logic.

## 1. Layout

```text
frontend/
├── app/
│   ├── assets/
│   │   ├── brand/
│   │   └── css/
│   │       ├── tailwind.css          # @import "tailwindcss"; @plugin "tailwindcss-rtl"
│   │       ├── design-tokens.css     # Theme variables (dark/light)
│   │       └── motion.css            # Motion utilities
│   ├── components/
│   │   ├── ui/                       # Buttons, inputs, dialogs, badges
│   │   ├── layout/                   # Sidebar, topbar, breadcrumbs
│   │   └── feedback/                 # Empty states, errors, skeletons
│   ├── composables/
│   ├── layouts/                      # auth.vue, staff.vue, trainee.vue
│   ├── middleware/
│   ├── pages/
│   │   ├── auth/
│   │   ├── staff/
│   │   └── trainee/
│   ├── plugins/
│   └── stores/                       # Pinia: UI/session state only
├── features/                         # Feature-owned UI, types, composables
│   ├── dashboard/  trainees/  assessments/  question-bank/  evaluations/
│   └── tracks/  roadmaps/  assignments/  reports/
│   ├── i18n/locales/                   # en.json, ar.json
├── public/                           # favicon, robots.txt, svg logos
├── docs/
├── nuxt.config.ts
└── package.json
```

`features/` sits outside Nuxt's `app/` folder; add an alias/`components` dir entry in `nuxt.config.ts` when the first feature lands.

## 2. Feature folder conventions

Example `features/trainees/`:

```text
trainees/
├── api/          trainees.api.ts        # typed calls to /api/v1/trainees
├── components/   TraineeCard.vue, TraineeFilters.vue, TraineeForm.vue, TraineeStatusBadge.vue
├── composables/  useTrainees.ts, useTraineeFilters.ts
├── schemas/      trainee.schema.ts      # VeeValidate/Zod form schemas
├── types/        trainee.types.ts       # API DTO types used by this feature
└── utils/        trainee-labels.ts
```

Keep page files thin: route metadata, layout selection, and feature composition. Business logic belongs in composables and API modules, not in page templates. The API is the security boundary; route middleware is navigation UX only.

## 3. Naming rules

- Vue components: PascalCase (`SkillScoreCard.vue`).
- Composables: `useX` (`useAssessmentAttempt.ts`).
- API files: `<feature>.api.ts`.
- Types/interfaces: descriptive nouns; no `I` prefix.
- Use logical CSS utilities (`ms-*`, `ps-*`, `text-start`) so EN/AR RTL needs no duplicated styles.
- Use explicit domain terms: `assessment_attempt`, `skill_evaluation`, `roadmap_item`.

## 4. Environment variables

```dotenv
NUXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
```

Never put secrets or answer keys in the frontend. Do not commit real `.env` files.

## 5. Shared contracts

Request/response types are not shared through a package any more. Mirror the backend DTOs in each feature's `types/` folder, or generate them from the backend contracts later.
