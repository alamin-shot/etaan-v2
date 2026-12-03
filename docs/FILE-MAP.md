# FILE-MAP

Milestone 0 (2026-12-03). Empty folders hold a `.gitkeep` until their milestone.

## Root
- `package.json` — exact pinned versions (D-133), scripts (dev, build, start, lint, typecheck, format), `engines` (D-065).
- `package-lock.json` — committed lockfile (§14.7).
- `.nvmrc` — `26`.
- `.gitignore` — build output, env files (except `.env.example`), `.mock-store/`, test output, reference shots.
- `.env.example` — every variable, empty, one comment each.
- `tsconfig.json` — strict, `noUncheckedIndexedAccess`, `verbatimModuleSyntax`, `@/*` alias.
- `next.config.ts` — validates env, Cache Components, typedRoutes, Tailwind Turbopack loader, headers (storefront + admin host).
- `eslint.config.mjs` — next core-web-vitals + TS + full jsx-a11y recommended; no-console, consistent type imports, import order.
- `prettier.config.mjs`, `.prettierignore` — Prettier defaults + Tailwind class sorting; docs excluded.

## src/
- `proxy.ts` — M0: host split (admin host → `/admin/*`; `/admin` on shop host → 404); `/` → `/en`.

## src/config/
- `env-schema.ts` — Zod schema for server env + production rules; no `server-only` so `next.config.ts` can use it.
- `env.ts` — `server-only` parsed server env for app code.
- `env-public.ts` — validated `NEXT_PUBLIC_` values.
- `hosts.ts` — `hostnameOf`, `adminHostname`, `isAdminHost`.
- `next/security-headers.ts` — storefront headers (CSP in M5).
- `next/admin-headers.ts` — admin-only headers: noindex, frame-ancestors none, no-store.
- `next/images.ts` — AVIF/WebP, empty `remotePatterns`.
- `site/site.ts` — placeholder brand name (D-030).

## src/constants/
- `locales.ts` — `LOCALES`, `DEFAULT_LOCALE`.

## src/lib/
- `i18n/is-locale.ts` — locale type guard.

## src/app/
- `global-error.tsx` — client error boundary with its own html/body.
- `[locale]/layout.tsx` — storefront root layout (lang, metadata, globals.css, static params en/bn).
- `[locale]/page.tsx` — placeholder home (replaced in M4).
- `[locale]/loading.tsx`, `[locale]/not-found.tsx`, `[locale]/error.tsx` — minimal versions (shared Loader/error view in M1).
- `admin/layout.tsx` — admin root layout (English, noindex).
- `admin/page.tsx`, `admin/not-found.tsx` — placeholders (replaced in A1).
- `_types/components/error-boundary.ts` — `ErrorBoundaryProps`.
- `_types/i18n/locale.ts` — `Locale`.

## src/styles/
- `globals.css` — Tailwind import + partials.
- `tokens.css` — empty `@theme` (M1).
