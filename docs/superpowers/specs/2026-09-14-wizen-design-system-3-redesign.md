# WIZEN Design System 3.0 — Implementation Design

**Status:** approved by the user through `WIZEN_Design_System_3_Redesign_Integral_20260914(1).pdf` and the implementation request in this conversation.

## Goal

Migrate the current WIZEN frontend to one coherent, accessible and maintainable visual architecture while preserving the existing business contracts. The backend remains the authority for permissions, ownership, state transitions, payment/warranty rules and persisted data.

## Reproducible baseline

The working baseline is the current `WIZEN_FRONTEND_PERMISSION_PROVIDER_RUNTIME_FIX_20260914(1).zip` with `WIZEN_HEADER_AUTH_FIX_20260914.zip` overlaid, exactly as the Design System 3.0 specification describes. The backend contract reference is `WIZEN_BACKEND_PROPRIETARIO_ADMIN_COMPLETO_20260914.zip`. The original archives are not modified.

Baseline verification in the isolated worktree:

- `npm ci --offline --cache /mnt/data/wizen_work/npm_cache`: succeeds.
- `npm test`: 97 tests, 97 passing.
- `npm run lint`: exit 0.
- `npx tsc -b`: exit 0.
- `npm run audit:css`: exit 0, 29 CSS files, 0 `!important`, 0 missing CSS Module refs.
- `npm run build`: TypeScript completes, Vite fails before bundling because the offline Linux environment lacks Rolldown's optional native binding. This is an environmental baseline limitation, not treated as a passing build.

## Architecture

The migration adds a stable public API under `src/design-system/` and application bootstrap under `src/app/`, while preserving domain modules that already have meaningful ownership. Existing `src/ui` imports are migrated to the Design System public barrel and then retired or reduced to compatibility re-exports only when that avoids a risky big-bang rewrite.

The target dependency direction is:

`app -> features/pages -> design-system + domain services -> shared/api`

The Design System never imports domain endpoints, roles or ticket states. Domain code can map its own statuses to Design System primitives, but cannot redefine global colors, focus, spacing, severity or control behavior.

## Visual foundation

Global values are split into token files for foundation, semantic themes, severity and invariant brand surfaces. Light/Dark/System affect operational UI. Public hero/about/solutions/footer use invariant WIZEN brand surfaces. Action foreground colors use `on-*` tokens rather than assuming white.

Severity 1–5 exposes `accent`, `fg`, `bg` and `border` tokens. All current panel severity renderers must consume those tokens rather than local color literals.

## Public site

The landing page follows the supplied reference image as the primary public identity:

- full-bleed `solar-panels-bg.jpg` hero;
- transparent `Header variant="hero"` over the photograph;
- white left/lower copy and electric-blue CTA;
- `fundo.jpg` as one continuous brand environment for About, Solutions and Footer;
- solution cards use real WIZEN capabilities, never fabricated retail prices/ratings;
- mobile preserves all core actions and uses an accessible menu.

`Quero ser atendido` routes authenticated users to `/painel?secao=novo-atendimento`; unauthenticated users go to auth with a validated `returnTo` that returns to that panel section.

## Operational UI

The panel keeps an invariant navy sidebar and theme-aware topbar/content surfaces. `homePanel.module.css` owns only shell concerns. Feature CSS uses semantic tokens. Shared cross-domain UI includes `OwnerIdentity`, but authorization remains backend-driven through the permission provider.

## Forms and overlays

Fields keep the existing value-domain API (`onValueChange`, `onCheckedChange`, `onFilesChange`) so DOM events stop at the field boundary. Password visibility remains inside the field. Dialog/drawer behavior stays behind WIZEN APIs and preserves focus trapping, Escape handling, return focus and mobile full-screen behavior.

## Permissions and contracts

`PAY_OWN_WARRANTY` is removed from the frontend catalog because the backend `Permissao` enum does not declare it. `OrigemGarantia` becomes exactly `"PAGA" | "CORTESIA"`, matching backend `WarrantyGrantType`. Cargo may control contextual copy such as showing owner information to an administrator, but never grants actions.

The contract audit compares frontend actions/enums/endpoints to Java controllers/DTOs and records every observed mismatch as OK, FRONTEND DIVERGENTE, BACKEND DIVERGENTE, LEGADO, TIPAGEM FRACA or SEM EVIDENCIA.

## Routing and HTTP

The mutable singleton router and diagnostic `console.log` are replaced by declarative React Router configuration under `src/app`. `Route.ts` is retired.

The existing HTTP behavior is preserved. Legacy `src/res/ts/Request.ts`/Axios is removed only if a repository-wide consumer audit proves no live imports. `apiClient` may be split by responsibility only when tests can pin CSRF bootstrap/retry, envelope parsing and error classification; otherwise behavior takes priority over cosmetic decomposition.

## Quality gates

Behavioral changes follow red-green-refactor. Structural migrations use contract tests that fail before the new boundary exists. Final verification runs tests, lint, TypeScript, CSS audit, architecture audit and build. Build status is reported exactly as observed. A final patch archive is generated from Git diff against the frozen baseline, with a removed-files manifest.


## Implementation note — HTTP split (2026-09-24)

The conditional split described in the original specification was later implemented. `src/services/Requesitor.ts` owns raw `fetch` transport and does not implement implicit timeout, abort or retry. `src/services/apiClient.ts` owns WIZEN-specific CSRF bootstrap/retry, envelopes and HTTP error classification. Feature services continue to consume `apiClient`, so the original behavioral boundary is preserved while transport responsibility is explicit.
