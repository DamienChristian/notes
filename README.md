# Notes

An end-to-end encrypted knowledge workspace built with Next.js 16, React 19, and MongoDB. The platform will progress from an online-only experience to a full offline-capable PWA, keeping every note tied to an authenticated profile.

## Stack & Tooling Highlights

- **Framework**: Next.js App Router with React Server Components and Tailwind CSS v4.
- **Database**: MongoDB (drivers + Zod validation scaffolding to follow in later phases).
- **Quality Gates**: ESLint (flat config), Prettier, TypeScript strict mode, Vitest + Testing Library, Playwright e2e, Husky + lint-staged, and GitHub Actions CI.
- **Security Posture**: Client-side encryption helpers, IndexedDB cache, and Dexie-based sync will land in subsequent phases.

## Scripts

| Command                                   | Description                                                   |
| ----------------------------------------- | ------------------------------------------------------------- |
| `npm run dev`                             | Start local Next.js dev server.                               |
| `npm run build` / `npm start`             | Create and serve a production build.                          |
| `npm run lint` / `npm run lint:fix`       | ESLint with zero-warning budget.                              |
| `npm run format` / `npm run format:check` | Prettier write/check.                                         |
| `npm run typecheck`                       | TypeScript no-emit validation.                                |
| `npm run test` / `npm run test:watch`     | Vitest unit/integration suite (with coverage).                |
| `npm run bench`                           | Run Vitest benchmark suites.                                  |
| `npm run e2e` / `npm run e2e:ui`          | Playwright smoke tests (starts the dev server automatically). |
| `npm run check`                           | Aggregates lint → format check → typecheck → tests.           |
| `npm run ci`                              | Lint → typecheck → tests → build (mirrors CI job).            |

## Local Setup

```bash
npm install
npm run dev
```

Husky installs automatically via the `prepare` script. Pre-commit hooks run `lint-staged`, which in turn executes ESLint + Prettier on staged files.

## Continuous Integration

`.github/workflows/ci.yml` defines two jobs:

1. **Quality Gates** – runs lint, format check, typecheck, unit tests, and build on Ubuntu.
2. **E2E Smoke** – installs Playwright browsers and runs the smoke suite after quality gates succeed.

CI is required for every PR against `main` or `develop`.

## Testing Overview

- **Unit/Integration**: Vitest + Testing Library via `tests/unit/*`. See `tests/unit/home.test.tsx` for a starter example.
- **E2E**: Playwright specs live in `tests/e2e/*`. `playwright.config.ts` spins up the dev server automatically.
- **Benchmarks**: use `npm run bench` to exercise any `*.bench.ts` suites you add during performance work.
