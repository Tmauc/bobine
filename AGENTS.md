# Raccord

Every contributor and coding agent working in this repository MUST follow these non-negotiable standards. Most of them are enforced statically by ESLint, TypeScript, Knip, Vitest, and Playwright.

## Contenu et publication

- Lis `docs/content-model.md`. Les fichiers de `src/content` font foi. Ne remplace jamais une fiche existante pendant un import.
- Pré-rends les pages publiques avec `export const prerender = true`. Inscris les rubriques dans `src/config/navigation.ts` et les routes dans `src/lib/content/paths.ts`. Garde la mesure d’audience limitée à ces chemins.
- Les citations renvoient à une source enregistrée, avec auteur et repère temporel lorsqu’il existe. N’invente aucun repère. Distingue les recettes reconstituées des tutoriels.
- Aucun extrait, transcription, visuel ou son repris des plateformes. Charge les lecteurs officiels uniquement après activation explicite. Pour chaque média sous licence libre, vérifie les droits et complète `src/data/asset-credits.json`. Les licences des polices locales sont dans `public/licenses`.
- N’ajoute aucune donnée personnelle. Pas de publication, de déploiement ou de push sans autorisation explicite.
- Respecte les budgets de 150 Mo pour le dépôt et 200 Mo pour la sortie, avec moins de 20 000 fichiers et 25 Mo par fichier au maximum.

## 1. Architecture & Code Discipline

- **English only in code**: all identifiers, comments, commit messages, and code must be in English. Documentation and public copy are in French. Public pages use French without a language prefix.
- **Functional, small, modular files**: keep files <= 140 non-blank/non-comment lines in `src/**` and cyclomatic complexity <= 14. Extract helpers early instead of growing monolithic components.
- **Zero React effect hooks in `src/**`**: `useEffect`, `useLayoutEffect`, and `useInsertionEffect` are banned by ESLint. Use React 19 ref cleanup callbacks, `useSyncExternalStore`, event handlers, or pure DOM controllers.
- **Strict TypeScript**: zero `any`, zero double type assertions (`as unknown as`). Validate untrusted inputs at boundaries with Effect `Schema` (`{ onExcessProperty: "error" }`).
- **Zero dead code**: `pnpm run deadcode` (Knip) must report 0 unused files, exports, or dependencies.
- **Single source of site identity**: keep branding and defaults in `src/config/site.ts`. Never add gridded or lined page backgrounds.

## 2. Testing Policy (Zero-Mock)

- **Zero mocks**: importing `vi` from Vitest is banned by ESLint.
- Use real `:memory:` SQLite (`createNodeSqliteDriver(":memory:")`), real Effect `Layer`s, real loopback `node:http` servers, Testing Library (`happy-dom`), and real Playwright browsers.
- Every public route and the `/admin` workbench must pass `@axe-core/playwright` WCAG 2.2 AA audits with **0 violations** across desktop (`1440x900`), mobile (`390x844`), and ultrawide (`2560x1440`).

## 3. Security, Privacy & Supply-Chain

- **Secrets**: never commit `.env` or `.dev.vars`. Use `.dev.vars` locally (the Cloudflare Vite plugin parses `.dev.vars` without `$` variable expansion, keeping PBKDF2 hashes intact) and Worker secrets (`cf workers secrets update`) in production (`ADMIN_PASSWORD_HASH`, `ADMIN_SESSION_SECRET`, `RATE_LIMIT_SECRET`).
- **Headers & CSRF**: dynamic SSR routes pass through `src/middleware.ts` (`CSP`, `HSTS`, `X-Frame-Options`, same-origin CSRF on mutating `/api/*`); static asset headers live in `public/_headers` and must stay aligned with `src/lib/security/headers.ts`.
- **No PII storage**: analytics accept only known public routes and use a daily rotating HMAC identifier (`RATE_LIMIT_SECRET`), retained at most 90 days.
- **Supply-chain (Niwa K001–K004)**: keep `.nvmrc` pinned, GitHub Actions pinned to full SHA-40 commits, and `pnpm-workspace.yaml` install scripts restricted.

## 4. Copywriting & Delivery Workflow

- **Human copy**: never use em-dashes, en-dashes, or semicolons in user-facing copy.
- **Local first**: always run `pnpm run check:ci`, `pnpm run build`, and `pnpm run test:e2e` locally before pushing or deploying. Never deploy to production without explicit confirmation.

## 5. TanStack Source (CI & Vault)

- **TypeScript CI**: workflows live in `.source/workflows/*.ts` with `ci/gate` required on `main`. Validate changes with `src ci plan` and reproduce failed jobs locally with `src ci run --repro <run>/<job> --docker`.
- **Encrypted Vault**: pull local env files with `src vault pull` and update them with `src vault put` (never commit `.env*` or `.dev.vars`).
- **Scope**: keep `src` usage scoped to this repository without modifying global agent configs.
