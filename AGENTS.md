# Mosali — Angular 21 app (standalone, lazy routes)

## Quick start

```bash
npm install
ng serve        # dev server at http://localhost:4200
ng build        # production build → dist/
ng test         # unit tests via Vitest (no spec files exist yet)
```

## Project facts

- **Standalone components only** — no `NgModule` anywhere.
- **Lazy-loaded routes** in `src/app/app.routes.ts` — every route uses `loadComponent()`.
- **SCSS** for all styles (`inlineStyleLanguage: "scss"`).
- **Prettier** only formatter: `printWidth: 100`, `singleQuote: true`, HTML parser `"angular"`.
- **No linter** (no ESLint, no Angular lint schematic).
- **packageManager pinned**: `npm@11.14.1` — use `npm` not `pnpm`/`yarn`.
- **Auth**: localStorage-based `AuthService` (hardcoded credentials `admin`/`admin@gmail.com`/`123456`).

## Key quirks

- **`skipTests: true` is the default** for `ng generate` (component, service, etc.). Generate with `--skip-tests=false` if you want spec files.
- **No `lint` or `typecheck` npm scripts.** Type errors surface via `ng serve`/`ng build`; there's no standalone `ng serve --no-live-reload` check. Run `ng build --configuration development` as a type-check pass.
- **`ng test` delegates to Vitest** (packaged inside `@angular/build`). No standalone vitest config; Vitest types come from `tsconfig.spec.json` via `vitest/globals`.
- **French UI** — all titles and labels in French.
- **Router has `withViewTransitions()`** enabled globally.

## Route structure (`src/app/app.routes.ts`)

| Path | Component | Guard |
|---|---|---|
| `/login` | `ui/login/login` | none |
| `/employees` | `ui/home/home` | `AuthService.isLoggin` |
| `/add-employee` | `ui/add-employee/add-employee` | `AuthService.isLoggin` |
| `/employee/:id` | `ui/detail-employee/detail-employee` | `AuthService.isLoggin` |
| `/404` | `ui/page-not-found/page-not-found` | none |
| `/**` | redirect → `/404` | — |

## Build budgets (production)

- Initial: 500 kB warning / 1 MB error
- Any component style: 4 kB warning / 8 kB error

## Entrypoint

`src/main.ts` bootstraps standalone `App` with `provideRouter` and `provideBrowserGlobalErrorListeners`.
