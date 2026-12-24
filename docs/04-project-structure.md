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
│   │   ├── shared/                   # VButton, VBadge: reusable inputs, dialogs, badges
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
│   ├── i18n/locales/             # en.json, ar.json
│   ├── types/                    # App-wide interfaces and types
│   └── stores/                       # Pinia: UI/session state only
├── public/                           # favicon, robots.txt, svg logos
├── docs/
├── nuxt.config.ts
└── package.json
```

## 2. Where feature code goes

There is no separate `features/` folder. Group by feature inside the Nuxt folders:

```text
app/
├── components/<feature>/   # trainee-card.vue, trainee-filters.vue
├── composables/            # useTrainees.ts
├── mocks/                  # <feature>.mock.ts, until the API exists
├── plugins/                # app start-up hooks
├── stores/                 # Pinia: shared UI state
├── types/                  # <feature>.ts
└── utils/                  # pure helpers
```

Keep page files thin: route metadata, layout selection, and feature composition. Business logic belongs in composables and stores, not in page templates. The API is the security boundary; route middleware is navigation UX only.

## 3. Naming rules

- Shared components live in `app/components/shared/`, PascalCase with a `V` prefix (`VButton.vue`).
- Every other component uses a kebab-case file name (`test-component.vue`).
- Composables: `useX` (`useAssessmentAttempt.ts`).
- Pinia store files end in `Store` (`testStore.ts`, exporting `useTestStore`).
- API files: `<feature>.api.ts`.
- Types/interfaces: descriptive nouns; no `I` prefix. Never declare them inside components, composables or utils: put them in `app/types/`.
- Use logical CSS utilities (`ms-*`, `ps-*`, `text-start`) so EN/AR RTL needs no duplicated styles.
- Use explicit domain terms: `assessment_attempt`, `skill_evaluation`, `roadmap_item`.

## 4. Environment variables

```dotenv
NUXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
```

Never put secrets or answer keys in the frontend. Do not commit real `.env` files.

## 5. Shared contracts

Request/response types are not shared through a package any more. Mirror the backend DTOs in `app/types/`, or generate them from the backend contracts later.
