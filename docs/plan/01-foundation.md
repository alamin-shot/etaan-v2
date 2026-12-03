# PLAN — PART 1: FOUNDATION

Status: **all open questions answered (D-066–D-073); awaiting final approval of Part 1.** No code, no scaffold, no installs.
Everything below is a proposal built on `docs/DECISIONS.md`. Items marked **(choose)** need your decision; they are
repeated in "Open questions" at the end.

Sources used for Next.js facts: the docs bundled inside `next@16.5.0` (`node_modules/next/dist/docs/`, read from the
npm tarball). Online mirrors use the same paths under `https://nextjs.org/docs/app/...`.

---

## 0. Quick answer — D-065 lockfile

- `engines`: `{ "node": ">=26.14.0 <27", "npm": ">=11.21.3" }` (D-027, D-065). `.nvmrc`: `26`.
- Verified 2026-12-03 in a scratch folder (not the project):
  - npm 12.2.2 (local) writes `"lockfileVersion": 3`.
  - npm 11.21.3 (bundled with Node 26.14.0, per `https://nodejs.org/dist/index.json`) also writes `"lockfileVersion": 3`.
  - `npm@11.21.3 ci --dry-run` succeeds on a lockfile written by npm 12 → **one lockfile works with both.**
- Vercel installs with the npm of its Node 26 runtime (exact minor unverified; Vercel docs: "the exact minor version can
  differ between the build and the function runtime" — https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).

---

## 1. Folder tree

Conventions: §1, §1A, D-003, D-007, D-013, D-019, D-055, D-056. `[locale]` depends on the i18n choice (section 2);
it is shown with the recommended option. Folders marked `…` repeat the same pattern for other domains.

```
.
├── .nvmrc                         # 26
├── .env.example                   # every variable, empty, one comment each (§11.8)
├── package.json                   # engines (D-065)
├── next.config.ts                 # imports split pieces from src/config/next/
├── docs/                          # memory files (§22) + docs/plan/
└── src/
    ├── proxy.ts                   # locale redirect, auth gate, SSR token refresh (§12.9)
    ├── app/
    │   ├── _hooks/                # ALL hooks (D-003, D-013)
    │   │   ├── common/            # use-debounced-value.ts, use-focus-trap.ts, use-media-query.ts, use-server-time.ts …
    │   │   ├── store/             # context store hooks (D-019): use-auth-store.ts, use-cart-store.ts …
    │   │   ├── auth/              # use-auth.ts (super) + sub-hooks
    │   │   ├── session/           # use-session-watcher.ts …
    │   │   ├── product-listing/   # use-product-listing.ts (super), use-listing-params.ts, use-filters.ts, use-sort.ts, use-paginated-products.ts
    │   │   ├── product-detail/    # use-product-detail.ts (super), use-variant-selection.ts, use-add-to-cart.ts
    │   │   ├── cart/  wishlist/  checkout/  search/  account/  analytics/  consent/  locale/
    │   ├── _types/                # ALL types (D-007, D-013)
    │   │   ├── api/               # contracts per domain: catalog.ts, cart.ts, auth.ts, orders.ts, payments.ts, errors.ts, pagination.ts
    │   │   ├── store/             # <domain>.ts (state, actions, selectors) (§8.4)
    │   │   ├── hooks/             # super-hook return types
    │   │   ├── components/        # prop types per component group
    │   │   ├── http/  i18n/  forms/  money/  seo/  config/
    │   ├── api/                   # route handlers (BFF, §11.2) — outside [locale]
    │   │   ├── [...path]/route.ts # generic catch-all proxy
    │   │   ├── auth/{login,logout,refresh,register,otp,oauth}/…/route.ts
    │   │   ├── webhooks/{sslcommerz,bkash,nagad}/route.ts   # Part 4
    │   │   └── revalidate/route.ts                          # tag invalidation (section 4)
    │   ├── robots.ts  sitemap.ts  llms.txt/route.ts          # Part 5 (D-044, D-045)
    │   └── [locale]/
    │       ├── layout.tsx         # ROOT layout (html lang, fonts, providers) — composes only
    │       ├── loading.tsx  error.tsx  not-found.tsx
    │       ├── (shop)/
    │       │   ├── page.tsx                       # home
    │       │   ├── c/[...slug]/page.tsx           # category + sub-category listing (D-070)
    │       │   ├── p/[slug]/page.tsx              # product detail (D-070)
    │       │   ├── search/page.tsx
│       │   ├── gift-cards/page.tsx            # purchase (D-080)
    │       │   ├── cart/page.tsx
    │       │   └── @modal/(.)cart/page.tsx + default.tsx   # cart drawer as intercepting route (§13.5) — optional
    │       ├── (checkout)/checkout/{address,delivery,payment,review}/page.tsx
    │       ├── (checkout)/order/[orderId]/{success,track}/page.tsx
    │       ├── (account)/account/{page.tsx,orders,orders/[orderId],returns,addresses,wishlist,loyalty,profile}/…
    │       ├── (auth)/{login,register,otp,forgot-password,reset-password,verify-email}/page.tsx
    │       └── (content)/{faq,size-guide,shipping,returns-policy,privacy,terms,about,contact}/page.tsx
    ├── components/
    │   ├── README.md              # created at milestone 1 (§1A.7)
    │   ├── ui/                    # Button/ Input/ Select/ Checkbox/ Radio/ Switch/ Modal/ Drawer/ Tabs/ Accordion/
    │   │                          # Tooltip/ Dropdown/ Calendar/ DatePicker/ Slider/ Carousel/ Pagination/ Rating/
    │   │                          # QuantityStepper/ Badge/ Card/ PriceTag/ Icon/ … (one folder each + index.ts)
    │   ├── layout/                # Header/ (MegaMenu/, SearchBar/, HeaderActions/), Footer/, MobileNav/, PageShell/
    │   ├── shared/                # loader/, skeleton/, toast/, form/, empty-state/, section-header/, error-view/,
    │   │                          # breadcrumbs/, product-card/, countdown/, locale-switcher/, consent-banner/, json-ld/
    │   ├── features/              # auth/, cart/ (CartDrawer/), wishlist/, session/ (SessionWatcher/), analytics/
    │   └── pages/                 # one folder per route (§1A.1) — see depth examples below
    ├── store/
    │   ├── auth/  cart/  wishlist/  checkout/   # per-request (factory) — Part 2 decides each
    │   ├── session/  ui/                        # module-level (D-020)
    │   └── provider/                            # thin providers (D-019)
    ├── services/                  # one folder per domain: catalog/, cart/, auth/, orders/, payments/, account/, analytics/ (D-046)
    ├── lib/
    │   ├── http/                  # §11.4 files (Part 2)
    │   ├── data-source/           # the ONE mock/real resolver (D-001) — server-only
    │   ├── rate-limit/            # upstash + no-op behind one interface (D-056)
    │   ├── money/  i18n/  seo/  params/  cache/   # one function per file
    ├── config/
    │   ├── env.ts                 # validation + VERCEL_ENV rules (D-062)
    │   ├── site/                  # brand "Brand", logo, contact (D-030)
    │   ├── business/              # delivery.ts, cod.ts, reservation.ts, stacking.ts, loyalty.ts, returns.ts, gift-cards.ts (D-055)
    │   ├── i18n/  routes/  cache/  next/ (security-headers.ts, images.ts)
    ├── constants/                 # as const objects
    ├── validations/               # one Zod schema per form
    ├── messages/                  # en/*.json, bn/*.json (i18n, section 2)
    ├── mocks/                     # <domain>/{data,handlers,helpers}/ (D-001, D-015) — deletable
    └── styles/                    # globals.css + partials (tokens.css, animations.css)
```

### Depth example — product listing page

```
src/components/pages/product-listing/
├── index.ts
├── sections/
│   ├── ListingHeader/            ListingHeader.tsx, ListingTitle.tsx, ListingBreadcrumbs.tsx, index.ts
│   ├── ListingToolbar/           ListingToolbar.tsx (client leaf → useProductListing), ResultCount.tsx, SortControl.tsx, index.ts
│   ├── FilterPanel/              FilterPanel.tsx (client leaf → useFilters), FilterGroup.tsx, PriceRangeFilter.tsx,
│   │                             SizeFilter.tsx, ColourFilter.tsx, ActiveFilterChips.tsx, index.ts
│   ├── ProductGrid/              ProductGrid.tsx (server), ProductGridSkeleton.tsx, index.ts
│   └── ListingPagination/        ListingPagination.tsx (client leaf), index.ts
└── modals/
    └── MobileFilterSheet/        MobileFilterSheet.tsx (uses ui/Drawer), index.ts
```
`ProductCard` is used by listing, search, home, wishlist → `shared/product-card/` (§1A.4).

### Depth example — product detail page

```
src/components/pages/product-detail/
├── index.ts
├── sections/
│   ├── ProductHero/
│   │   ├── ProductHero.tsx           # server: layout of gallery + info
│   │   ├── Gallery/                  Gallery.tsx (client leaf, ui/Carousel), GalleryThumbs.tsx, index.ts
│   │   ├── ProductInfo/              ProductTitle.tsx, ProductPrice.tsx (shared PriceTag), FlashSaleBadge.tsx, index.ts
│   │   ├── VariantPicker/            VariantPicker.tsx (client leaf → useProductDetail), SizeOptions.tsx,
│   │   │                             ColourOptions.tsx, StockNote.tsx, index.ts
│   │   ├── PurchaseActions/          PurchaseActions.tsx (client leaf), AddToCartButton.tsx, WishlistToggle.tsx, index.ts
│   │   └── index.ts
│   ├── ProductDetails/               ProductDetails.tsx, DescriptionPanel.tsx, CareInfo.tsx, ShippingReturnsPanel.tsx, index.ts
│   ├── SizeGuide/                    SizeGuideTrigger.tsx (client), SizeGuideTable.tsx, index.ts
│   └── RelatedProducts/              RelatedProducts.tsx (server, below fold, Suspense), index.ts
└── modals/
    └── SizeGuideModal/               SizeGuideModal.tsx (ui/Modal), index.ts
```

---

## 2. i18n proposal (D-031) — you decide

Facts (verified, Next 16.5 bundled docs):
- Sub-path routing with `app/[lang]/…` is the documented pattern; locale detection/redirect happens in `proxy`
  using `@formatjs/intl-localematcher` + `negotiator` (`guides/internationalization.md`).
- `next/root-params` lets any Server Component read the locale without prop drilling. Under Cache Components,
  `generateStaticParams` is **required** for root params, or the build fails (`api-reference/functions/next-root-params.md`).
- `next/root-params` cannot be used in Client Components, Server Actions, or Route Handlers (same page).
- Reading root params *inside* a `'use cache'` scope was reported unsupported in 2025
  (https://github.com/vercel/next.js/discussions/84991); **unverified for 16.5** → design passes `locale` as a
  cache-function argument anyway, which is always safe (`use-cache.md`: "pass values as arguments").
- `next-intl` 4.16.2 peers: `next ^16`, `react ^19` (npm). Cache Components support is tracked in
  https://github.com/amannn/next-intl/issues/1493 (update mentions Next 16.3 root params). **Full support in 4.16.2: unverified.**

### Routing options

| Option | URLs | Pros | Cons |
|---|---|---|---|
| **A. Both prefixed** (recommended) | `/en/…`, `/bn/…`; `/` redirects by `Accept-Language` | One `[locale]` root; every page static per locale; clean `hreflang`; matches Next docs | Every URL has a prefix |
| B. Default unprefixed | `/…` (default), `/bn/…` | Shorter URLs for default language | Needs rewrite in `proxy`; two URL shapes; more edge cases with caching and canonicals |
| C. Domains | `brand.com.bd`, `bn.brand.com.bd` | Strong separation | Extra domains/DNS; overkill |

### Library options

| Option | What it is | Pros | Cons |
|---|---|---|---|
| **1. Native** (recommended) | Next's documented dictionary pattern + `next/root-params`; messages as JSON; formatting with built-in `Intl` | Zero runtime dependency; fully server-side; works with Cache Components today (documented) | We write a small `t()` + plural helper ourselves; client leaves get strings as props from the server or a tiny client dictionary |
| 2. `next-intl` 4.16.2 | Full i18n library (ICU messages, hooks, routing helpers) | Mature, ICU plurals, typed messages | Cache Components support unverified; adds client JS if hooks used in leaves |

Shared parts for either option:
- **Messages**: `src/messages/{en,bn}/<namespace>.json` (common, header, product, cart, checkout, account, auth, errors, seo), split per namespace so each page loads only what it needs.
- **Static per locale**: `generateStaticParams` in `[locale]/layout.tsx` returns `en` and `bn`; every cached function takes `locale` as an argument, so cache entries are per locale.
- **Locale switch**: `shared/locale-switcher/` builds the same path in the other locale (keeps params).
- **hreflang/canonical**: every page's `generateMetadata` sets `alternates.languages` = `{ en, bn, x-default }` and a canonical per locale (detail in Part 5).
- **Formatting** (`Intl`, built into Node/browsers): `Intl.NumberFormat('bn-BD')` gives Bangla digits; `en-BD` gives Latin digits. Money always from poisha integers (D-029) via one `lib/money/format-money.ts`. Dates via `Intl.DateTimeFormat`. Exact output strings to be checked at milestone 1 (**unverified** until run on Node 26).
- **Fonts** (`next/font/google`, data from `next@16.5.0` font-data.json): Bengali-subset families available include
  **Noto Sans Bengali (variable)**, **Hind Siliguri (static)**, **Anek Bangla (variable)**, Baloo Da 2, Tiro Bangla.
  Proposal: one Latin font + one Bengali variable font, each `subsets` limited (`latin` / `bengali`), `display: 'swap'`,
  loaded in `[locale]/layout.tsx`; the Bengali font is preloaded only on `/bn` — chosen: Inter + Noto Sans Bengali (D-073).

---

## 3. Route map

Legend — Render: **S** = static shell, fully prerendered; **C(x)** = cached with `'use cache'` + `cacheLife('x')`
(profiles from `cacheLife.md`: `minutes` stale 5m / revalidate 1m / expire 1h; `hours` 5m/1h/1d; `days` 5m/1d/1w;
`max` 5m/30d/1y); **D** = dynamic hole streamed in `<Suspense>`; **Dyn** = whole page request-time.
All routes live under `/[locale]` (Option A). Budgets are **proposed** first targets; measured and tuned at each milestone (§3.7).

| Route | Render | Index (D-042) | URL params, read where (§13.3) | Budget: client JS (gz, route-specific) · LCP · images · fonts |
|---|---|---|---|---|
| `/` home | S + C(hours) sections; flash-sale countdown D (server time, D-034) | index | none | ≤ 40 KB · hero image · `priority` hero only, rest lazy · Latin+Bengali subset, swap |
| `/c/[...slug]` category / sub-category | S shell + C(hours) category data; product grid D reading `searchParams` in `<Suspense>` (D-067), price/stock ~60 s (D-068) | index (canonical = clean URL, D-043) | `sort, page, size, colour, price, …` → server, inside the grid hole (D-067) | ≤ 60 KB · first product image · first row `priority` (≤ 4), rest lazy, `sizes` per breakpoint · same |
| `/p/[slug]` product | S + C(hours) content; price/stock cached ~60 s (D-068) | index | `colour, size` (selected variant, §13.1) → client leaf | ≤ 70 KB · main gallery image · first image `priority`, gallery lazy · same |
| `/search` | Dyn | noindex | `q, sort, page, filters` → server (D-067) | ≤ 60 KB · first result image · lazy · same |
| `/cart` | S shell + D cart | noindex | none | ≤ 50 KB · heading text · thumbnails lazy · same |
| `/checkout/{address,delivery,payment,review}` | Dyn | noindex | step in path; `orderId`/draft id param (D-035) | ≤ 80 KB · heading text · none · same |
| `/order/[orderId]/success` | Dyn | noindex | `orderId` (path) | ≤ 30 KB · heading · none · same |
| `/order/[orderId]/track` | Dyn | noindex | `orderId` (path); guest: phone/email check (D-032) | ≤ 30 KB · status block · none · same |
| `/account/*` (orders, order detail, returns, addresses, wishlist, loyalty, profile) | Dyn | noindex | `tab, page` → server | ≤ 60 KB · heading · thumbnails lazy · same |
| `/login`, `/register`, `/otp`, `/forgot-password`, `/reset-password`, `/verify-email` | S shell + D form state | noindex | `returnTo` (§12.7), reset token → server | ≤ 40 KB · heading · none · same |
| `/gift-cards` (D-080) | S + C(days) denominations; purchase form client leaf | index | none | ≤ 50 KB · heading/hero card · `priority` hero only · same |
| `/faq`, `/size-guide`, `/shipping`, `/returns-policy`, `/privacy`, `/terms`, `/about`, `/contact` | S, C(max) | index | none | ≤ 15 KB · heading text · none/lazy · same |
| `not-found` (per locale) | S | noindex | — | ≤ 15 KB · heading · none · same |
| `error.tsx` / `global-error.tsx` | client (required, §4.6) | — | — | thin wrapper |

Notes:
- "Client JS" excludes the shared framework baseline, which is measured at milestone 1 (unknown until built — **unverified**).
- Every listing/product image is optimized by Vercel (D-028); Hobby includes 5K transformations/month, then new images fail
  with 402 (https://vercel.com/docs/image-optimization/limits-and-pricing) → Vercel Pro chosen (D-072).

---

## 4. Caching with axios (§11.6, D-011)

Verified rules (`api-reference/directives/use-cache.md`):
- `'use cache'` works on **any async function** (not only `fetch`); arguments and return values must be serializable.
- Cached scopes **cannot** read `cookies()`, `headers()`, or `searchParams` (error `next-request-in-use-cache`); pass values as arguments.
- Errors thrown inside a cached function lose custom classes/properties → return `{ ok: false, code }` instead.
- On serverless, the default in-memory runtime cache may not persist between requests; build-time results are reused.
  Hosting providers may replace the handler. **Vercel runtime behaviour for `'use cache'`: unverified** (Vercel docs
  confirm Cache Components/PPR support: https://vercel.com/docs/frameworks/full-stack/nextjs) → **Q4**.
- `revalidateTag(tag, profile)` now **requires** a profile argument (`guides/upgrading/version-16.md`); `updateTag` is
  for read-your-own-writes inside Server Actions (`cacheTag.md`).

Design:
1. **Two server HTTP instances** in `src/lib/http/`: `server-public-http.ts` (no cookie interceptor, used ONLY by public,
   cacheable reads — §11.10) and `server-private-http.ts` (attaches tokens from cookies; never called inside a cached scope —
   Next itself throws if it is).
2. **Cached service function** pattern (one function per file, `src/services/catalog/get-product.ts`):
   - first line `'use cache'`; then `cacheLife('hours')` and `cacheTag('product:<slug>', 'catalog')`;
   - arguments: `locale`, `slug` (serializable);
   - calls `dataSource` (the resolver, D-001) with the **public** instance → real backend or mock handler;
   - returns a plain serializable result `{ ok: true, data } | { ok: false, error }` (error shape from the normalizer).
3. **Tags** (proposed): `catalog`, `category:<slug>`, `product:<slug>`, `home`, `content:<page>`, `promo` (flash sales).
4. **Invalidation when the backend exists**: backend calls `POST /api/revalidate` with a shared secret (server-only env var)
   and a list of tags → handler calls `revalidateTag(tag, 'max')`. Behind the mock it is a no-op route that still
   validates the secret. Admin-style immediate updates are not in scope (no admin UI).
5. **Mock data and cache**: mock catalog reads are deterministic, so caching them is safe; per-session mock data
   (cart, wishlist, user, orders) is only reached through private, uncached paths.

---

## 5. `"use client"` list (§4.5)

Providers and global leaves:
- `store/provider/AuthStoreProvider.tsx` — creates per-request auth store (D-019).
- `store/provider/CartStoreProvider.tsx`, `WishlistStoreProvider.tsx`, `CheckoutStoreProvider.tsx` — only if Part 2 makes them per-request.
- `features/session/SessionWatcher/SessionWatcher.tsx` — reacts to `session = expired` (D-020, D-026).
- `features/session/RefreshOverlay/RefreshOverlay.tsx` — shows Loader after ~400 ms of refreshing (§12.5).
- `shared/toast/ToastRegion.tsx` — renders toasts from `ui` store.
- `shared/consent-banner/ConsentBanner.tsx` — cookie consent (D-046, Part 5).
- `features/analytics/AnalyticsLoader.tsx` — loads GA4/Pixel after consent + interactive (D-046, Part 5).
- `[locale]/error.tsx`, `global-error.tsx` — required by Next (§4.6).

Layout leaves:
- `layout/Header/MegaMenu/MegaMenuTrigger.tsx` — open/close, keyboard nav.
- `layout/Header/SearchBar/SearchBar.tsx` — debounced input, router push.
- `layout/Header/HeaderActions/CartButton.tsx`, `WishlistButton.tsx`, `AccountButton.tsx` — read stores (counts, auth status).
- `layout/MobileNav/MobileNavToggle.tsx` — drawer toggle.
- `shared/locale-switcher/LocaleSwitcher.tsx` — reads current path.
- `shared/countdown/Countdown.tsx` — ticks from server time (D-034).

Page leaves:
- Listing: `ListingToolbar.tsx`, `FilterPanel.tsx`, `ListingPagination.tsx`, `MobileFilterSheet.tsx` — URL params (§13.4).
- Product: `Gallery.tsx`, `VariantPicker.tsx`, `PurchaseActions.tsx`, `SizeGuideTrigger.tsx`.
- Cart: `features/cart/CartDrawer/CartDrawer.tsx`, `CartLineActions.tsx` (quantity, remove).
- Checkout: each step's form component (react-hook-form, §7).
- Account: each form (address, profile, return request), `WishlistGrid` actions.
- Auth: login/register/OTP/forgot/reset forms.
- `shared/product-card/ProductCardActions.tsx` — wishlist toggle on cards (card itself stays server).

Interactive `ui/` primitives (client because they handle focus/keyboard; still stateless — state via props and `_hooks/common`):
`Modal`, `Drawer`, `Dropdown`, `Select`, `Tabs`, `Accordion`, `Tooltip`, `Calendar`, `DatePicker`, `Slider`, `Carousel`,
`QuantityStepper`, `Rating` (input mode). Static primitives (`Button` as link/submit, `Badge`, `Card`, `PriceTag`, `Icon`,
`Loader`, `Skeleton`) stay server-compatible.

---

## 6. Package list (§16.4)

All versions verified on the npm registry 2026-12-03 (`npm view <pkg> version`). Approved = already in `DECISIONS.md`.
"Server/Client" = where it runs. Bundle impact is qualitative until measured at milestone 1 (**exact KB unverified**).

### Approved core
| Package | Version | Purpose | Bundle impact | Runs |
|---|---|---|---|---|
| next | 16.5.0 | framework (D-005) | baseline | both |
| react, react-dom | 19.3.1 | UI | baseline | both |
| typescript | 6.0.3 (D-009) | types | dev only | — |
| tailwindcss, @tailwindcss/turbopack | 4.3.5 (D-010) | styling | CSS only | build |
| zustand | 5.1.0 (D-017) | client state | small | client |
| axios | 1.22.0 | HTTP (§11.1) | moderate | both |
| react-hook-form | 7.92.0 | forms (§7) | small–moderate | client |
| zod | 4.6.7 | validation (§7.4) | moderate | both |
| @hookform/resolvers | 7.0.10 | RHF ↔ Zod | small | client |
| @upstash/ratelimit, @upstash/redis | 2.2.4, 1.41.1 (D-047; re-verify before install) | rate limiting | none (server) | server |
| eslint, eslint-config-next | 9.39.5 (D-009), 16.5.0 | lint | dev only | — |
| prettier | 3.10.1 | format | dev only | — |

### Proposed — need approval
| Package | Version | What / why vs hand-written | Bundle impact | Runs |
|---|---|---|---|---|
| server-only | 0.0.1 | marks server-only modules (§14.2); one import fails the build if used on the client | none | build guard |
| @types/react, @types/react-dom | 19.3.3, 19.3.0 | React types for TS | dev only | — |
| @types/node | 26.6.11 | Node 26 types | dev only | — |
| clsx + tailwind-merge | 2.1.1 + 3.7.3 | merge conditional Tailwind classes for variants without conflicts; replaces fragile string joins | small | both |
| prettier-plugin-tailwindcss | 0.8.1 (peer prettier ^3.0) | sorts Tailwind classes; avoids review noise | dev only | — |
| @formatjs/intl-localematcher + negotiator | 0.10.3 + 1.1.0 | `Accept-Language` → locale in `proxy` (Next docs pattern); only with i18n Option A/B | none (proxy) | server |
| next-intl | 4.16.2 | **only if** i18n Library option 2 is chosen | moderate if used in client | both |

Deferred to later parts (versions verified now, proposals written there): `@next/third-parties` 16.5.0 (Part 5, analytics),
`schema-dts` 2.1.0 (Part 5, JSON-LD types), testing and Lighthouse CI tools (Part 5).

Not proposed: any UI kit (D-008), any URL-state library (§13.7), any date library (only `Intl` needed so far; DatePicker
date math may need one later → propose then).

### Engine files (not created yet)
- `.nvmrc`: `26`
- `package.json` → `"engines": { "node": ">=26.14.0 <27", "npm": ">=11.21.3" }` (D-027, D-065)

---

## Risks (plain language)

1. **Cache Components is a new model.** Some libraries (e.g. next-intl) may not fully support it yet → recommendation keeps i18n native.
2. **Runtime caching on Vercel** may not keep cached data between requests; pages built at build time stay fast, but
   on-demand cached data may re-fetch more often than expected → verify at the mock-layer milestone (Q4).
3. **Image optimization limits** on Vercel Hobby can break new images on a large catalogue (Q7).
4. **Two locales double the pages** to prerender; build time grows with catalogue size → `generateStaticParams` for
   products can prerender only top products and generate the rest on first visit (Part 2 detail).

## Open questions (Part 1) — ANSWERED
Resolved by D-066 (i18n A + native), D-067 (server-read filters in Suspense hole; §13.3 updated), D-068 (price/stock ~60 s cache), D-069 (verify Vercel cache at mock milestone), D-070 (`/c/…`, `/p/…`), D-071 (default `en`), D-072 (Vercel Pro), D-073 (Inter + Noto Sans Bengali). Original questions kept below for history.


1. **i18n**: routing Option A / B / C, and library option 1 (native) / 2 (`next-intl`)? Recommendation: A + 1.
2. **Listing filters vs §13.3**: under Cache Components the listing can be a static shell with the **product grid as a
   dynamic hole that reads `searchParams` on the server** (fast first paint, correct first render). §13.3 currently says
   SSG/ISR routes must read params only in a client leaf. Allow the server-hole pattern for listing/search (and update §13.3),
   or keep client-leaf reading (grid fetched from the client after load, slower LCP)?
3. **Product price/stock freshness**: price and stock change with flash sales and orders. Show them as a dynamic hole
   (always fresh, small server cost per view) or cached with `cacheLife('minutes')` (up to ~1 min stale on the page; the
   server re-checks at add-to-cart and checkout anyway)?
4. **Vercel runtime cache**: accept "verify at mock-layer milestone", or should we plan `'use cache: remote'` (needs a
   cache handler; cost) now?
5. **URL scheme**: `/en/c/men/shirts` + `/en/p/<product-slug>` (short, unambiguous), or `/en/men/shirts` +
   `/en/men/shirts/<product-slug>` (category path in product URL; longer, product URL changes if it moves category)?
6. **Default language** when `/` is visited without a matching `Accept-Language`: `en` or `bn`?
7. **Vercel plan tier** (Hobby vs Pro) — affects image optimization limits (5K/month on Hobby).
8. **Fonts**: which Latin family, and which Bengali family (Noto Sans Bengali / Hind Siliguri / Anek Bangla / other)?

## Changes after approval (D-133–D-144)

- **Versions (D-133, 7-day rule D-131):**
  - `next` and `eslint-config-next` **16.4.6**. Every feature planned here exists in 16.4.6 (D-134).
  - other fallbacks are listed in D-133;
  - `prettier` 3.10.1 (D-130);
  - ESLint 9.39.5 is an exception (D-129).
- **Routes:**
  - audience landing pages are the existing `/[locale]/c/<men|women|juniors>` (D-135);
  - **new** `/[locale]/size-guide`: SSG, indexable, JSON-LD. Budget: LCP is the first table, no images, client JS ≈ 0 (D-140).
- **"use client" additions:**
  - `QuickAddTrigger`: button that sets `ui.quickAdd`;
  - `QuickAddSizePicker`: ONE instance, loaded with `next/dynamic` on first open;
  - `ListingLoadMore`;
  - `CartDrawerRecommendations`;
  - `SearchModal` (mobile);
  - `NewsletterForm`;
  - the announcement bar stays a server component (CSS marquee).
- **CLS (D-144):** every lazy element reserves its space:
  - fixed aspect ratios;
  - fixed-height announcement bar and header;
  - skeletons the same size as the content;
  - drawer and modal content are portals, so they don't shift the page.

> **Prompt 11 (D-147):** a second root layout `src/app/admin/` (admin host only, via `proxy.ts` rewrite). See Part 7 §16.1.
