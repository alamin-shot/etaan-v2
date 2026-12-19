# PLAN — PART 5: SEO · ANALYTICS · QUALITY · BUILD ORDER

Status: **APPROVED (D-114)** with answers D-106–D-113 (override text above where they differ). No code and no installs. Builds on D-001–D-105, especially D-039–D-047 and D-066.
Package versions were checked with `npm view` on 2026-12-03. Anything not checked is marked **(unverified)**.

## 1. SEO (D-040, D-042–D-045)

**Metadata**
- Every indexable route has `generateMetadata` returning:
  - `title` from a template ("%s | Brand", D-030);
  - `description`;
  - `alternates.canonical`, the clean URL without query params (D-043);
  - `openGraph` and `twitter`.
- Built by one helper: `src/lib/seo/build-metadata.ts`.

**noindex**
- These routes get `robots: { index: false, follow: true }`:
  - cart, checkout and account;
  - login, register, OTP and reset;
  - order tracking, order success and failed;
  - search, the 401/403 pages, and `/api/*`.
- This list matches D-042.

**Facets.** Filter, sort and page URLs keep the clean category canonical. Pagination pages also point to page 1 (D-043, as already decided).

**Files under `src/app/`**
- `robots.ts`:
  - allows public pages for every crawler, AI crawlers included (D-044);
  - disallows `/*/cart`, `/*/checkout`, `/*/account` and `/api/`;
  - includes a sitemap link.
- `sitemap.ts`:
  - uses `generateSitemaps()` to split by type (categories, products in chunks of 5,000, content);
  - `lastModified` comes from data.
- `llms.txt/route.ts` (D-045): built from site config plus the policy and content pages, and cached.
- `opengraph-image.tsx` for the home and category pages, using the built-in `next/og` `ImageResponse`. Product pages use the product image.

**JSON-LD**
- `shared/json-ld/JsonLd` takes typed data and renders `<script type="application/ld+json">`.
- **This needs `dangerouslySetInnerHTML`, so per §14.4 I'm asking (Q1).**
  - Next's docs pattern is `JSON.stringify(data).replace(/</g, '\\u003c')`, so content cannot break out of the script tag.
  - The data comes only from our own typed server data, never raw user HTML.
- Schemas:
  - `Organization` and `WebSite` + `SearchAction` on home;
  - `BreadcrumbList` on category and product pages;
  - `Product` with `Offer` / `AggregateOffer` in BDT, availability and variants;
  - `FAQPage` only where real FAQ content exists;
  - no `Review` or `AggregateRating` until real reviews exist (D-040).
- Types come from `schema-dts` (D-040, Part 1), which is type-only with 0 runtime cost.

**Content rules**
- One `h1` per page and a logical heading order.
- Breadcrumbs on every page.
- Internal links in the footer, the mega menu and related products.
- Product and category text is server-rendered (RSC).

## 2. Analytics and consent (D-046)

- **Loader.** `features/analytics/AnalyticsLoader` is a client leaf in the root layout.
  - **Option A (recommended):** `@next/third-parties` 16.5.0 (`GoogleAnalytics`), plus Meta Pixel through `next/script` with `strategy="lazyOnload"`. Its peer dependencies allow next ^16 and react ^19 (verified).
  - **Option B:** `next/script` for both. No extra package.
- **Consent.**
  - `shared/consent-banner/ConsentBanner` with Accept, Reject and Settings.
  - The choice is stored in a first-party cookie `consent` (not httpOnly, non-personal, 12 months).
  - Nothing loads before the user chooses, except the GA4 *Consent Mode* default-denied ping, if you want it (Q2).
  - The banner is small and fixed at the bottom, so it causes no CLS. Its text is server-rendered, so it is never the LCP element.
- **Events.** All events go through `src/services/analytics/track-event.ts`; no `gtag`/`fbq` anywhere else.
  - GA4 recommended events: `view_item_list`, `view_item`, `add_to_cart`, `remove_from_cart`, `view_cart`, `begin_checkout`, `add_shipping_info`, `add_payment_info`, `purchase`.
  - Pixel events: `ViewContent`, `AddToCart`, `InitiateCheckout`, `Purchase`.
  - `purchase`/`Purchase` fire **only** on the success page, once per order id (deduped with a `sessionStorage` flag holding only the order id), and only when the server says the status is `paid` or `cod_pending`.
- **Cost check (D-046).** Measure one product page with and without analytics, three Lighthouse runs each, median, mobile. Results go in `docs/AUDITS.md`.

## 3. Real-user monitoring (D-039)

- `features/analytics/WebVitalsReporter` is a client leaf using `useReportWebVitals` from `next/web-vitals`.
- It sends LCP, INP, CLS, FCP and TTFB with the route pattern and device type to GA4 as `web_vitals` events, through the analytics service and only with consent.
- Field data from the CrUX report after launch.
- **Vercel Speed Insights** is another option (paid on Pro, consent-free, aggregated) (Q3; pricing **unverified**).

## 4. Quality tooling (§15.5, §16, D-041) — proposals; nothing installed

| Package | Version | What / why | Bundle impact | Server/Client |
|---|---|---|---|---|
| `vitest` | 5.1.2 | unit tests (pricing engine, params parsers, transitions, refresh bucket); fast and TS-native; engines `node >=26` OK | dev only | n/a |
| `@vitejs/plugin-react` | 6.3.1 | JSX in Vitest | dev | n/a |
| `jsdom` | 31.0.1 | DOM environment for hook and component tests | dev | n/a |
| `@testing-library/react` | 16.3.3 | test hooks and components the way users use them; peer react ^19 OK | dev | n/a |
| `@testing-library/jest-dom` | 8.0.0 | readable DOM assertions | dev | n/a |
| `@playwright/test` | 1.65.2 | end-to-end: checkout, refresh bucket across tabs, back/forward restore | dev | n/a |
| `@axe-core/playwright` | 4.14.1 | automatic accessibility checks inside E2E | dev | n/a |
| `@lhci/cli` | 0.16.1 | Lighthouse CI with budgets per route (SEO 100 / ≥ 90, D-039); node >=22.19 OK | dev | n/a |
| `eslint-plugin-jsx-a11y` | 6.10.2 | accessibility lint; peer eslint ^9 OK (D-009) | dev | n/a |
| `knip` | 6.50.0 | finds unused files, exports and deps (§15.5 "no unused code") | dev | n/a |
| `husky` + `lint-staged` | 9.1.7 / 17.6.3 | run lint, format and type-check on commit | dev | n/a |

**Bundle analysis**
- `@next/bundle-analyzer` 16.5.0 works with **webpack** builds.
- With Turbopack (our default), the support for this is **unverified**. I'll check the Next 16.5 docs for a built-in Turbopack analyzer before proposing either.

**Lint rules with no new packages (ESLint core)**
- `max-lines: [error, { max: 100 }]` enforces §2.1 automatically. `.txt` data lists aren't linted.
- `no-restricted-imports` covers `@/mocks` outside the resolver, and stores outside `src/hooks` (§10.3).
- `no-console`.
- `no-restricted-syntax` covers inline `type`/`interface` outside `src/types` (§8.2).

**Structured data and sitemap checks.** Done in Playwright tests that parse the JSON-LD and validate the required fields, plus a manual Google Rich Results Test at milestones. No extra package.

**MCP servers (developer aids, not runtime)**
- `next-devtools` MCP: route, error and docs lookup in dev. It is already available in this environment.
- Playwright MCP: browser checks during audits.
- Both are proposals and add nothing to the app.

## 5. `docs/AUDITS.md` (created at milestone 1)

After every page or milestone, one row with:
- date and route;
- mobile and desktop scores for Performance, Accessibility, Best Practices and SEO;
- LCP, INP (TBT in lab) and CLS;
- client JS in KB;
- issues found and fixed.

Lab runs use LHCI. Field data comes later.

## 6a. Launch order (D-263) — replaces the order below until launch
DONE: milestones 0–5, admin A1, A2 batches 1–4. Then plan 18 batches: **L1** product photos → **L2** stock per SKU → **L3** categories (minimum) → **L4** page SEO → **L5–L6** cart → **L7–L8** checkout + payments (COD on, online off) → **L9** order pages → **L10–L11** admin orders → **L12** launch hardening (includes the useful parts of milestone 11) → **L13** go-live.
POSTPONED (after launch): milestone 6 wishlist + coupons; the rest of milestone 7 (A2 inventory, A3 returns/customers/promotions, A4 reports/newsletter/settings/security screens); milestone 8 gift-card purchase; milestone 9 returns, addresses book, loyalty, balance, sign-in linking; milestone 10 analytics + RUM (GA4 only if chosen, plan 18 Q5).

## 6. Build order (milestones; each = small batches, approve → code → checklist → docs) — original order, after launch

0. **Scaffold.** Hand-written scaffold (no `create-next-app`, D-127) with next 16.4.6 (D-133) and the approved versions, strict TS, Tailwind 4, ESLint and Prettier rules, `src/config/env.ts`, `.env.example`, folders and barrels (storefront `app/(shop)` root layout, D-238 + admin `app/admin` root layout, D-147), `engines`/`.nvmrc`, and `docs/FILE-MAP.md` sync.
1. **Design tokens and `ui/` primitives.** Includes the Loader, skeletons, the components README, and `docs/AUDITS.md` (empty).
2. **Layout shell.** Header, footer, mega menu, dictionaries (English only since D-238), fonts, metadata helper, robots, sitemap and `llms.txt` stubs.
   - **M2 checklist (D-181):** `proxy.ts` returns a true 404 status for storefront URLs matching no known route (no soft 404s); verify `/nope` → 404 with our page.
3. **Data layer.** Resolver, mock router and store, catalog mocks and images, HTTP layer, services with `'use cache'` (D-011 approval of the wrapping pattern first, D-069 Vercel check).
4. **Catalog pages.** Home, category (with filters in a Suspense hole), product detail, search, size guide, content pages, plus JSON-LD. **Audit each page.**
5. **Auth and session.** Cookies, the proxy, the DAL, the refresh bucket and cross-tab sync, the SessionWatcher, every sign-in form, the OTP flow, rate limits, CSP and headers, and the 401/403 pages.
6. **Cart and wishlist.** Drawer, cart page, merge on login, coupons.
7. **Admin dashboard (D-161, Part 7 §15).** A1 host routing + shell + staff auth/2FA/RBAC/audit + overview; A2 catalog, content, media, inventory + cache tags; A3 orders, returns, customers, promotions, COD (against seeded mock orders); A4 reports, newsletter, settings, security.
8. **Checkout and payments.** Get sandbox accounts first (D-098). Steps, reservation, pricing engine, fake provider, order pages, gift-card purchase, test checklist (§18.16).
9. **Account.** Orders, tracking, returns, addresses, loyalty, balance, and linking sign-in methods.
10. **Analytics, consent and RUM.** Includes the with/without cost check.
11. **Hardening.** Full E2E, LHCI budgets in CI, knip, accessibility pass, security review, and the human pre-launch review (§18.17).

Tests are written alongside each milestone, not at the end. Pure logic is test-first: pricing, transitions, params and the bucket.

## Approved answers

D-106 JSON-LD `dangerouslySetInnerHTML` (own typed data, `<` escaped) · D-107 GA4 cookieless denied pings OK, Pixel nothing before consent · D-108 RUM → GA4 only · D-109 Option B `next/script` for both (no `@next/third-parties`) · D-110 tooling approved; bundle analyzer: see Part 6 §0 · D-111 GitHub Actions gate (lint, types, tests, Playwright+axe, LHCI) before merge · D-112 COD ৳20,000 on amount due · D-113 milestones approved; tokens + all `ui/` before any page milestone.

## Open questions (Part 5) — ANSWERED (kept for history)

1. **JSON-LD:** may `JsonLd` use `dangerouslySetInnerHTML` with the `<` escaping on our own typed data only (§14.4)?
2. **Consent before choice:** load nothing at all (strictest), or let the GA4 Consent Mode "denied" cookieless pings fire before the user chooses?
3. **RUM destination:** GA4 `web_vitals` events only, or also Vercel Speed Insights (extra cost)?
4. **Analytics loader:** Option A (`@next/third-parties` + `next/script` for Pixel) or Option B (`next/script` for both)?
5. **Testing packages:** approve the §4 table as a whole, or remove any?
6. **CI:** where should lint, tests and LHCI run: GitHub Actions (is the repo on GitHub?), or only on Vercel builds?
7. **COD limit with balance (from D-102):** does the ৳20,000 COD maximum apply to the **amount due on delivery** or to the **order total**?
8. **Build order:** is the §6 milestone order OK, or should anything move earlier (e.g. auth before catalog)?

## Audit changes (D-140, D-142–D-144)

- **`robots.ts`:**
  - `Disallow` for filter and sort params: `/*?*sort=*`, `/*?*size=*`, `/*?*colour=*`, `/*?*price=*`, `/*?*inStock=*`, `/*?*fit=*`, `/*?*productType=*`, `/*?*season=*`;
  - **never** `page`;
  - canonical rules (D-043) unchanged.
  - Wildcard support differs by crawler, so it is verified with Google's robots tester at M4 (**unverified**).
- **`/size-guide`:** indexable, in the sitemap, with `FAQPage` JSON-LD only if real FAQ content exists.
- **PSI:** `PAGESPEED_API_KEY` (server-only, in `.env.example`) is used by an audit script (`scripts/psi.ts`, dev only). The 6 reference runs are re-done when the key is set (D-143). Results go in `docs/reference/performance.md` and `docs/AUDITS.md`.
- **CLS gate (D-144):** LHCI asserts CLS ≤ 0.1 on every audited route. Playwright adds a layout-shift check on home, listing (after Load more), PDP (after quick add), and cart drawer open.
