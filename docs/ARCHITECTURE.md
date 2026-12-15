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
- `/[locale]` home: fully static (cached content sections; first section's image is the LCP, eager + high priority).
- `/[locale]/c/[...slug]`: `generateStaticParams` for every category × 2 locales (75 paths). Audience = static landing. Group/leaf = static header + toolbar shell; the grid is a `<Suspense>` dynamic hole reading `searchParams` (partial prerender, D-067). Unknown slug → real 404 from the proxy (D-219).

- `/[locale]/p/[slug]`: static for every product × 2 locales (240); price + stock cached ~1 min; colour/size read in the browser (D-220).
- `/[locale]/search`: static shell with the field; results are a `<Suspense>` hole, uncached, `noindex` (D-221).
- `/[locale]/[page]` (about, contact, faq, shipping, returns-policy, privacy, terms) and `/[locale]/size-guide`: static, cached content (D-221).
- `/sitemap.xml`, `/sitemaps/sitemap/<id>.xml`, `/llms.txt`: built from the cached reads, so their tags (`product-index`, `category-index`, `page:<slug>`) refresh them; no separate `sitemap`/`llms` tag is used.
- Unknown `/c/*` and `/p/*`: the proxy answers with a real 404 before rendering (D-219), replacing the soft 404 above.

## Two root layouts (M0)
`src/app/[locale]/layout.tsx` (storefront) and `src/app/admin/layout.tsx` (admin). No top-level `app/layout.tsx`. `proxy.ts` sends the admin host to `/admin/*`. Unknown URLs hit `[locale]/[...rest]` or `admin/[...rest]`, which call `notFound()` and render our own not-found pages (no experimental flag). Hooks live in `src/hooks/`, types in `src/types/` (D-178).

## Admin (Part 7)
Planned only; see `docs/plan/07-admin-dashboard.md` §13–§16 (D-147–D-169). Written in detail at milestone 7.

## Data flow as built (M3)
Server: Server Component → `services/*/…-cached` (`'use cache'` + `cacheTag` + `cacheLife`) → `callDataSource(request, schema)` → `fetchEnvelope` → `resolveDataSource` → mock router | real axios client.
Browser: client leaf → super hook → service → `clientRequest` (retry idempotent only, AbortController, Zod) → `/api` route handler → same server path.
Invalidation: backend → signed `POST /api/revalidate` → `revalidateTag`.

## First-load performance (D-222, D-223)
- Server HTML carries all content; no route-level `loading.tsx` under `[locale]`.
- Client JS on first load = framework (react-dom + Next router, ~120 KB gz) + small leaves. Heavy client parts load later:
  newsletter RHF form when near the screen (`whenNear`), search dialog on first open, flash-sale clock after page load in
  separate tasks, Zod/axios on first use.
- Fonts: Inter only (basic-Latin cut preloaded); Bangla uses system fonts (Noto Sans Bengali, Nirmala UI, Kohinoor Bangla).
- Measured and gated over HTTP/2 like production: `scripts/lighthouse/serve-h2.mjs` + `lighthouse/*.cjs` + GitHub workflow.
