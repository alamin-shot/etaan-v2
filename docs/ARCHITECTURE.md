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
Browser: client instance → Server Function             src/lib/server-functions/
Server Components: server-side axios instance ─────────┐
   ↓ callShop / callStaff → route table                │
Handler              src/lib/api-handlers/...          │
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
Plan: `docs/plan/07-admin-dashboard.md`. A1 built (plan 16, D-250–D-253); moved to `<domain>/admin` (plan 19, D-269): `/admin` and `/admin/*` → `src/proxy.ts` → `adminProxy` (IP allowlist → staff calls straight to their handlers → status pages → gate, with one same-site reload for links from other sites → header `x-admin-path`). Headers by path in `next.config.ts`: admin CSP, noindex, no-store on /admin and /admin/*; no third-party scripts in the admin layout. Routes: `src/app/admin/(auth)` (login, 2fa; dynamic, noindex) and `(console)` (overview, 403, products, categories, SEO; dynamic, per staff). Page SEO (L4, D-278): `/admin/seo` (status card + pages) and `/admin/seo/pages/<page>`; the shop's home, content pages and size guide read their search text through `lib/seo/page-seo/page-seo.ts` (cached `GET /content/page-seo` + the page's own text). Products list (D-260): rows and pages rendered on the server; one client leaf (`ProductsTable`: sort, ticks, bulk dialogs) plus `FilterBar` and `DensityToggle`; CSV export is an address that returns a file (`/admin/products/export`, answered by `proxy.ts`). Product editor (D-262): `/admin/products/new` and `/admin/products/<id>` (proxy pattern `ADMIN_PAGE_PATTERNS`), server-loaded options + product + history, one client leaf (`ProductEditor`, super hook `useProductEditor`). Data: admin services → `/admin/api/*` (staff cookies `__Secure-adm_*`, Path=/admin, SameSite=Strict) → resolver → `src/mocks/admin/` or backend. The revenue chart is server SVG (d3), no client JS. Status pages are fetched by the proxy with `x-internal-status-page: admin`.

## Data flow as built (M3)
Server: Server Component → `services/*/…-cached` (`'use cache'` + `cacheTag` + `cacheLife`) → `callDataSource(request, schema)` → `fetchEnvelope` → `resolveDataSource` → mock router | real axios client.
Browser: client leaf → super hook → service → `clientRequest` (retry idempotent only, AbortController, Zod) → `clientHttp` (axios with `serverFunctionAdapter`) → `callShop` (staff: `callStaff`) → `runServerCall` (shape check, route table, real headers and cookies) → handler → same server path.
No `/api` folder (D-297) and no `route.ts` at all in `src/app` (D-299). Addresses that are not pages (session renewal, Google/Facebook, CSV download, `/media/<id>`) and the SEO files (`/robots.txt`, `/sitemap.xml` with `/sitemaps/sitemap/<id>.xml`, `/llms.txt`) are answered by `proxy.ts` from `lib/proxy/answer-address.ts` and `seo-addresses.ts`, which loads a handler only when it is asked for.
Does a product or category exist? `proxy.ts` → `check-catalog-item` → `services/catalog/catalog-memory` (`lib/cache/remember.ts`): the two lists in this server's memory, up to 10 s old as they are, up to 60 s while a new one loads, then the visitor waits (3 s at most). An unknown address waits for a newer list first (loaded once a second at most), so something created a moment ago is always found. Backend down: the last list stays. Right after an address change the page itself forwards (`lib/catalog/leave-missing-item.ts`).
BotID protects addresses and calls are posted to the current page, so it protects pages: Deep on `/login`, `/checkout/payment`, `/checkout/review`, `/admin/login`; Basic on the current page only while a checkout is being started or the newsletter form is sent (`lib/security/with-bot-check.ts`).
Server Functions run one at a time per tab. When a handler sets a cookie, Next.js sends the current page again with the answer; the bag cookies are therefore renewed once a day, not on every change.
Fresh data: staff changes → `refreshTags` in the handler, at once. Changes on the backend's side: `cacheLife` "minutes" for price, stock and lists (about 1 minute), `CONTENT_LIFE` for the rest (5 minutes), in the background. The backend never calls us (D-299).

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
Flow: form → `useOtpLogin` → `services/auth/otp` → `callShop` `/auth/otp/send` and `/auth/otp/verify` (origin, BotID Deep on send, Zod, per-address limits, SMS/email caps) → resolver → mock/real.

CSP (D-086 option A): static header from `src/config/next/csp.ts` on every storefront response; `'unsafe-inline'` scripts/styles, no eval in production (dev adds `'unsafe-eval'` + `ws:`), GA4/Meta domains, `form-action` self + SSLCommerz; BotID same-origin. Zod runs jitless in the browser.

## Mock catalogue (A2, D-258)
Catalogue mock handlers (shop and admin) call `loadCatalog(store)`: the seed in `src/mocks/data/catalog/` merged with the admin overlay in the mock store (file store locally, Upstash on a preview). Only `active` products reach the shop. Admin writes go through `save-catalog.ts`, then refresh shop caches with `refreshTags(catalog-tags…)`.

## Two looks, one set of components (D-272, D-273)
The shop and the admin share every `ui/` and `shared/` piece. The look comes from tokens: `tokens-roles.css` gives role names (primary, accent, canvas, radius…) their shop values; `<html data-app="admin">` plus `admin.css`, loaded only by the admin root layout, overrides them. Never style the admin with extra classes on a shared piece when a role token can do it, and never put admin values in `globals.css`.

## Bag, checkout and order pages (L6–L8, D-283) — all noindex, under `src/app/(shop)/`
| Route | Rendering | `"use client"` leaves (reason) |
|---|---|---|
| `/cart` | static frame; the bag loads in the browser | `BagContent` (reads the cart store) |
| `/checkout/[step]` (3 static params) | static frame (h1, steps); the checkout is read per request inside `<Suspense>` | `CheckoutStoreProvider` (creates the store), `HoldTimer` (clock), `AddressForm`, `PaymentForm` (forms), `ReviewActions` ("Place order") |
| `/order/[orderId]/success` | static frame; the order is read per request inside `<Suspense>`, safe to reload | none |

- **Ownership:** `src/services/checkout/get-own.ts` reads a checkout or order with the device's httpOnly bag cookie and the customer's token; it starts with `connection()`, so a prefetch never reads personal data.
- **Placing an order:** button → `beginPlacing` (one key) → `POST place-order` → order page. Answer lost → `GET /checkout/{id}` (`callShop`): order exists → order page; none → message, same key again; unreachable → "Check again".
- **Google/Facebook sign-in (off, D-245)** does not join the bags yet: add the merge when it is switched on.

## Order pages (L9–L11, D-284, D-285) — all noindex
| Route | Rendering | `"use client"` leaves (reason) |
|---|---|---|
| `/track` | static frame | `TrackForm` (form) |
| `/order/[orderId]/success` | as in L8 | `OrderSignIn` (code sign-in) |
| `/account/orders`, `/account/orders/[orderId]` | per request inside `<Suspense>` | none |
| `/admin/orders` | per request; heading paints first | `OrdersTable` (ticks), `FilterBar` |
| `/admin/orders/[id]` | per request | `OrderActions`, `OrderContact`, `NoteForm` (forms); dialogs load on first use |
| `/admin/orders/[id]/{invoice,packing-slip}` | per request, route group `(print)` without the console's menu; A4 print CSS `admin-print.css` | `PrintButton` (print dialog) |

- **One rule file per question:** allowed steps `src/lib/orders/order-transitions.ts`; who may take a step `src/lib/orders/move-permission.ts`. Buttons, mock and (later) the backend follow the same rules; the server decides.
- **Print sheets** are dark text on white in every theme: `.print-sheet` sets the colour tokens itself.
- **The same mock orders everywhere:** list, sidebar count and overview read one order store (`src/mocks/handlers/orders/order-store.ts`): 60 days of made-up orders plus the orders placed in the demo shop.

## Statistics (L12, D-287)
- Server parts render `TrackEvent` (features/analytics) → `use-track-once` → `services/analytics/track-event` → `start-analytics` (reads the consent cookie, consent defaults) → `gtag` queue. Client hooks call `trackEvent` directly. No `gtag` anywhere else.
- `AnalyticsLayer` in the shop layout: page views, web vitals, banner, settings, Google's script with `lazyOnload`. Never in the admin. Nothing is rendered without `NEXT_PUBLIC_GA_ID`.
