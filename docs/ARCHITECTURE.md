# ARCHITECTURE

## Folder tree
Not started (comes with the approved plan).

## Data flow

```
Stateless UI component (props only)
   ↑ props (one level)
Client leaf → Super hook              src/hooks/<domain>/
   ↓ calls
Service (one per domain)              src/services/<domain>/
   ↓ axios
Browser: client instance → same-origin /api/...
Server Components: server-side axios instance ─────────┐
   ↓                                                   │
Route Handler (BFF)  src/app/api/...                   │
   ↓                                                   ↓
Data Source Resolver (server-only, the ONLY mock/real decision)
   ├─ MOCK_BACKEND=true  → src/mocks/<domain>/ (data, handlers, helpers)
   └─ MOCK_BACKEND=false → real backend via BACKEND_API_URL
```

- Contracts (shapes, status codes, errors, pagination) defined once in `src/types/api/`; mock and real obey them.
- Build fails if `MOCK_BACKEND=true` in production.

## Session total-failure flow (D-020)

```
axios response interceptor (client)
   ↓ 401 expired token
Refresh bucket (single-flight + queue)
   ├─ refresh OK   → replay queued requests (session = active)
   └─ refresh FAIL → reject queue; session store (module-level) .setState → status = "expired"
                         ↓  (bucket never touches auth store)
Auth provider (per-request, src/store/provider/)
   └─ SessionWatcher (client leaf, uses a super hook) sees status = "expired"
         1. show ONE friendly toast (deduped)
         2. call logout route → clears httpOnly cookies
         3. full page navigation → /login?returnTo=<full path + params>
              → wipes ALL in-memory stores (module-level + per-request)
              → persisted drafts are KEPT (forced expiry)
User-initiated logout → same route, but persisted drafts are CLEARED.
```

## Rendering strategy per route
Not started.

### As built in M4 (D-218)
- `/` home: fully static (cached content sections; first section's image is the LCP, eager + high priority).
- `/c/[...slug]`: `generateStaticParams` for every category. Audience = static landing. Group/leaf = static header + toolbar shell; the grid is a `<Suspense>` dynamic hole reading `searchParams` (partial prerender, D-067). Unknown slug → real 404 from the proxy (D-219).

- `/p/[slug]`: static for every product (120); price + stock cached ~1 min; colour/size read in the browser (D-220).
- `/search`: static shell with the field; results are a `<Suspense>` hole, uncached, `noindex` (D-221).
- `/[page]` (about, contact, faq, shipping, returns-policy, privacy, terms) and `/size-guide`: static, cached content (D-221).
- `/sitemap.xml`, `/sitemaps/sitemap/<id>.xml`, `/llms.txt`: built from the cached reads, so their tags (`product-index`, `category-index`, `page:<slug>`) refresh them; no separate `sitemap`/`llms` tag is used.
- Unknown `/c/*` and `/p/*`: the proxy answers with a real 404 before rendering (D-219), replacing the soft 404 above.

## Two root layouts (M0)
`src/app/(shop)/layout.tsx` (storefront, route group, `lang="en"`, D-238) and `src/app/admin/layout.tsx` (admin). No top-level `app/layout.tsx`. `proxy.ts` sends `/admin` and `/admin/*` to `adminProxy` (D-269), answers old `/en/*` and `/bn/*` URLs with 308 to the same page without the prefix (D-238), then the 404 logic. Unknown URLs hit `(shop)/[...rest]` or `admin/[...rest]`, which call `notFound()` and render our own not-found pages (no experimental flag). Hooks live in `src/hooks/`, types in `src/types/` (D-178).

## Admin (Part 7)
Plan: `docs/plan/07-admin-dashboard.md`. A1 built (plan 16, D-250–D-253); moved to `<domain>/admin` (plan 19, D-269): `/admin` and `/admin/*` → `src/proxy.ts` → `adminProxy` (IP allowlist → staff API `/admin/api/*` straight through → status pages → gate, with one same-site reload for links from other sites → header `x-admin-path`). Headers by path in `next.config.ts`: admin CSP, noindex, no-store on /admin and /admin/*; no third-party scripts in the admin layout. Routes: `src/app/admin/(auth)` (login, 2fa; dynamic, noindex) and `(console)` (overview, 403, products; dynamic, per staff). Products list (D-260): rows and pages rendered on the server; one client leaf (`ProductsTable`: sort, ticks, bulk dialogs) plus `FilterBar` and `DensityToggle`; CSV export is a BFF route that returns a file. Product editor (D-262): `/admin/products/new` and `/admin/products/<id>` (proxy pattern `ADMIN_PAGE_PATTERNS`), server-loaded options + product + history, one client leaf (`ProductEditor`, super hook `useProductEditor`). Data: admin services → `/admin/api/*` (staff cookies `__Secure-adm_*`, Path=/admin, SameSite=Strict) → resolver → `src/mocks/admin/` or backend. The revenue chart is server SVG (d3), no client JS. Status pages are fetched by the proxy with `x-internal-status-page: admin`.

## Data flow as built (M3)
Server: Server Component → `services/*/…-cached` (`'use cache'` + `cacheTag` + `cacheLife`) → `callDataSource(request, schema)` → `fetchEnvelope` → `resolveDataSource` → mock router | real axios client.
Browser: client leaf → super hook → service → `clientRequest` (retry idempotent only, AbortController, Zod) → `/api` route handler → same server path.
Invalidation: backend → signed `POST /api/revalidate` → `revalidateTag`.

## First-load performance (D-222, D-223)
- Server HTML carries all content; no route-level `loading.tsx` under `(shop)`.
- Client JS on first load = framework (react-dom + Next router, ~120 KB gz) + small leaves. Heavy client parts load later:
  newsletter RHF form when near the screen (`whenNear`), search dialog on first open, flash-sale clock after page load in
  separate tasks, Zod/axios on first use.
- Fonts: Inter only (basic-Latin cut preloaded); English only (D-238).
- Measured and gated over HTTP/2 like production: `scripts/lighthouse/serve-h2.mjs` + `lighthouse/*.cjs` + GitHub workflow.
## Auth pages (M5 batch 5 + passwordless rework, D-239, D-240) — all noindex, under `src/app/(shop)/`
| Route | Rendering | Client JS |
|---|---|---|
| `/login` | static shell + small server hole for the `?reason=expired` notice (D-067 pattern) | the sign-in leaf: SMS/email tabs → code step (Zod + services load on first use) |
| `/register` | 308 → `/login` (`next.config.ts` redirect, query kept) | — |
| `/account` | static frame (h1) + per-request hole: `requireUser()` inside `<Suspense>` (proxy checks first) | NameRow, ContactRow ×2, LogoutButton |
| `/forbidden` | SSG; proxy.ts serves it with status 403 | none |
| `/demo/oauth/[provider]` | SSG (google, facebook) + per-request hole; 404 unless mocks outside production | none |
| `/demo/mailbox` | static frame + per-request hole (cookie); 404 unless mocks outside production | none |
Header account icon: server HTML links to `/login`; a client leaf under `<Suspense>` adds `returnTo` or switches to `/account` (D-236).
Flow: form → `useOtpLogin` → `services/auth/otp` → `/api/auth/otp/*` (origin, BotID Deep on send, Zod, per-address limits, SMS/email caps) → resolver → mock/real.

CSP (D-086 option A): static header from `src/config/next/csp.ts` on every storefront response; `'unsafe-inline'` scripts/styles, no eval in production (dev adds `'unsafe-eval'` + `ws:`), GA4/Meta domains, `form-action` self + SSLCommerz; BotID same-origin. Zod runs jitless in the browser.

## Mock catalogue (A2, D-258)
Catalogue mock handlers (shop and admin) call `loadCatalog(store)`: the seed in `src/mocks/data/catalog/` merged with the admin overlay in the mock store (file store locally, Upstash on a preview). Only `active` products reach the shop. Admin writes go through `save-catalog.ts`, then refresh shop caches with `refreshTags(catalog-tags…)`.

## Two looks, one set of components (D-272, D-273)
The shop and the admin share every `ui/` and `shared/` piece. The look comes from tokens: `tokens-roles.css` gives role names (primary, accent, canvas, radius…) their shop values; `<html data-app="admin">` plus `admin.css`, loaded only by the admin root layout, overrides them. Never style the admin with extra classes on a shared piece when a role token can do it, and never put admin values in `globals.css`.
