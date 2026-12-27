# 04 — Frontend Project Structure

A pnpm + Turborepo monorepo with two Nuxt 4 apps and two shared Nuxt layers. It talks to the backend only through the HTTP API (`/api/v1`); the backend lives outside this repository.

## 1. Layout

```text
frontend/
├── apps/
│   ├── web/        # @skillmetry/web   — trainee website (port 3002)
│   └── admin/      # @skillmetry/admin — staff dashboard (port 3001)
├── layers/
│   ├── core/       # @skillmetry/core  — modules, i18n, theme store, page transitions, utils, public files
│   └── ui/         # @skillmetry/ui    — Tailwind, design tokens, motion, V* components, toast
├── docs/
├── pnpm-workspace.yaml
├── turbo.json
└── tsconfig.base.json
```

Each app does `extends: ["@skillmetry/ui", "@skillmetry/core"]` and depends on both with `workspace:*`.

## 2. Commands (from the root)

| Command | What it does |
|---|---|
| `pnpm install` | Installs every workspace |
| `pnpm dev:web` / `pnpm dev:admin` | Runs one app |
| `pnpm build` / `build:web` / `build:admin` | Production build |
| `pnpm typecheck` | Type checks both apps |

## 3. Where code goes

- Shared by both apps: a layer. Used by one app: that app.
- **Never use `~` inside `layers/`**: it resolves to the consuming app. Use relative imports.
- Apps import shared types as `@skillmetry/ui/types/<name>` or `@skillmetry/core/types/<name>`.
- A package used by layer code must be listed in that layer's `package.json` (`shamefully-hoist=false`).
- Inside an app there is no `features/` folder. Group by feature inside `app/components`, `mocks`, `stores`, `types`, `utils`.
- Each app keeps its own messages in `app/i18n/locales`; strings both apps use are in `layers/core/i18n/locales`.

Route middleware is navigation UX only. The API is the security boundary.

## 4. Naming rules

- Shared components live in `layers/ui/components`, PascalCase with a `V` prefix (`VButton.vue`).
- Every other component uses a kebab-case file name (`test-component.vue`).
- Composables: `useX`. Pinia store files end in `Store` (`testStore.ts`, exporting `useTestStore`).
- Types and interfaces go in a `types/` folder, never inside components, composables or utils.
- Translations: `const { t } = useI18n()`, never `$t`. Links: `NuxtLinkLocale`.
- Every page sets a translated title and description with `useSeoMeta`.
- Use logical CSS utilities (`ms-*`, `ps-*`, `text-start`) so RTL needs no duplicated styles.

## 5. Environment variables

One `.env` per app, in the app folder (see its `.env.example`):

```dotenv
NUXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
```

Never put secrets, answer keys or evaluator notes in a frontend. Do not commit real `.env` files.

## 6. Current limits

Both apps run on mock data. The trainee sign-in is a demo session, not authentication, and `/staff` has no sign-in at all. Do not deploy either app with real records before the backend enforces access.
