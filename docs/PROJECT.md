# PROJECT

## Summary
A large, production-grade clothing e-commerce frontend: men, women, kids, accessories, footwear, seasonal drops, sale.
Built with Next.js (App Router only) on mock data, fully "backend-ready": switching to the real backend means only
filling `.env` and setting `MOCK_BACKEND=false` — zero refactoring of components, hooks, or services.

- Reference for structure and behaviour only: https://outfitters.com.pk/ (layout, navigation, mega-menu, listing,
  filters, product detail, cart drawer, checkout flow, account area). No logo, brand name, product photos, copy text,
  or proprietary assets are copied (D-004).
- Market: Bangladesh-style e-commerce expectations — mobile-first traffic, fast on slow networks.
- Currency, country, payment provider: not confirmed (see `PROGRESS.md` → Open questions).
- Rulebook: `CLAUDE.md` (project root).

## Scope (Batch 3, D-026–D-041)
- Market: Bangladesh, BDT only, money in poisha (D-029). Host: Vercel (D-028).
- Brand: name pending; logo/tokens placeholders in `src/config/site/` (D-030).
- Language: English only (D-238; supersedes D-031). URLs have no language prefix; old `/en/*` and `/bn/*` URLs answer 308 to the same page. Text lives in `src/messages/en/` dictionaries, not in components.
- Auth: email+password, phone+OTP, Google, Facebook, guest checkout; account linking planned (D-032).
- Products: size × colour variants, stock per SKU, size guide per category, OOS shown disabled (D-033).
- Promotions: coupons, flash sales (server-time countdowns), free-shipping threshold, gift cards; server-calculated (D-034).
- Checkout: address → delivery → payment → review in URL; zones inside/outside Dhaka, fees from server (D-035).
- Payments: SSLCommerz, bKash, Nagad, COD; one-time; refunds incl. partial; stock reservation; fake provider in mock (D-036).
- Account: orders + tracking, returns/exchanges, address book, wishlist, loyalty points (D-037).
- Analytics: pending (D-038). Performance/SEO targets (D-039). SEO + GEO (D-040). Tooling proposals (D-041).

## Business rules (D-048–D-054, approved defaults; source of truth `src/config/business/`)
Amounts shown in ৳; stored as integers in poisha (D-029).
- Delivery: inside Dhaka ৳80 (1–2 days); outside Dhaka ৳150 (3–5 days); free at ৳3,000+ after discounts.
- COD: no fee; max ৳20,000; OTP-verified phone.
- Stock reservation: 15 minutes.
- Stacking: item price (incl. flash sale) → one coupon (unless "excludes sale items") → loyalty points → delivery fee → gift card as payment.
- Loyalty: 1 pt / ৳100 on products; 1 pt = ৳1; min 100 pts; max 20% of order; 12-month expiry; usable after return window.
- Returns: 7 days; sale items exchange only; customer pays return shipping unless wrong/faulty; refund to original method or store credit; COD → bKash/Nagad or store credit.
- Loyalty detail: earn on product amount actually paid (after flash sale, coupon, points used); gift-card-paid part earns; delivery never earns (D-057). Max 20% of product subtotal after coupon (D-058).
- Free-shipping threshold checked after coupon only (D-059).
- Store credit = account-bound gift-card balance, same rules; one balance system (D-060).
- Rate limiter chosen by Upstash env presence; Vercel production deployment fails without it (D-056, D-062). Previews may run on mocks with the mock store in Upstash (D-226).
- Returns paid with points/balance: points back with original expiry (min 30 days), earned points removed (D-063); gift-card/store-credit part back to balance, same 30-day minimum; partial refunds: points → balance → original method (D-064).
- Brand placeholder "Brand", only in `src/config/site/` (D-030).
- Gift cards: digital; ৳500 / 1,000 / 2,000 / 5,000; 12 months; multi-order balance; not bought with gift card; non-refundable.
- SEO: SEO 100 on indexable pages, noindex exempt list (D-042); filter URLs canonical to category (D-043); AI crawlers allowed (D-044); `llms.txt` generated (D-045).
- Analytics: GA4 + Meta Pixel via `src/services/analytics/` (D-046). Rate limiting: Upstash (D-047).

## Confirmed answers
- Mock env flag name: `MOCK_BACKEND` (server-only) — D-001.
- One-level props from the super-hook leaf is allowed — D-002.
- Hooks location `src/hooks/`, types location `src/types/` — D-003, D-007.
- App Router only — D-005. Latest stable version of every package — D-006.
- Versions approved (TS 6.0.3, ESLint 9.39.5, rest as table) — D-009. Turbopack — D-010. Cache Components — D-011.
- Client state: Zustand 5.1.0 — D-016, D-017. Store providers/hooks — D-018, D-019. Session-failure flow — D-020.
- Node 26 LTS — D-012. npm — D-061 (replaces D-024). TS flags — D-023. Mock mode local/persistent-disk only — D-025.
- Hooks in `src/hooks/`, types in `src/types/` (API contracts in `src/types/api/`); `src/app/` holds routes only — D-178 (supersedes D-003, D-007, D-013, D-014, D-019, D-022 paths). CLAUDE.md wins over the brief — D-014. Mock session store — D-015.

## Approved versions (D-009)
Redux Toolkit and react-redux removed (D-016). Zustand approved (D-017).
Approved 2026-12-03 (D-009). Verified with `npm view <pkg> version` / `peerDependencies` against the npm registry. Nothing installed.
Node target: 26 (Active LTS since 2026-10-28, D-012). Local machine: v26.12.1 (latest 26.x is 26.14.0). Next 16.5.0 requires Node >= 20.9.0.

| Package | Latest stable | Verified via | Compatibility notes |
|---|---|---|---|
| next | 16.5.0 | npm `dist-tags.latest` | peer react/react-dom `^18.2.0 \|\| ^19.0.0` → OK |
| react / react-dom | 19.3.1 | npm view | OK with next, Zustand, RHF |
| typescript | 6.0.3 (approved; latest 7.0.2) | npm `dist-tags.latest` | **CONFLICT**: `eslint-config-next` → `typescript-eslint@8.74.0` peer `typescript >=4.8.4 <6.1.0`. Latest 6.0.x is 6.0.3. Next 16 docs state min TS 5.1, no stated max for TS 7 (unverified) |
| tailwindcss | 4.3.5 | npm view | v4, CSS-first (`@import 'tailwindcss'`) |
| @tailwindcss/turbopack | 4.3.5 | npm view | Next 16.5 docs: used with Turbopack (default bundler) via `turbopack.rules` |
| @tailwindcss/postcss | 4.3.5 | npm view | Next 16.5 docs: only if building with webpack/Rspack |
| zustand | 5.1.0 (approved, D-017) | npm `dist-tags.latest` (published 2026-11-06) | peer `react >=18.0.0` (optional) → OK with 19.3.1; no Next.js peer; `immer`, `use-sync-external-store` optional peers |
| npm | 12.2.3 (approved, D-061; replaces pnpm D-024) | npm `version` | engines `^22.22.2 \|\| ^24.15.0 \|\| >=26.0.0` → OK with Node 26.14.0 (which bundles npm 11.21.3). Lockfile `package-lock.json` |
| axios | 1.22.0 | npm view | no React peer |
| react-hook-form | 7.92.0 | npm view | peer react `^19` → OK |
| zod | 4.6.7 | npm view | — |
| @hookform/resolvers | 7.0.10 | npm view | peer zod `^3.25 \|\| ^4`, react-hook-form `^7.55` → OK |
| eslint | 9.39.5 (approved; latest 10.16.0) | npm view | **CONFLICT**: Next docs say `eslint-config-next@16.4+` supports ESLint 10, but its deps `eslint-plugin-react`, `-import`, `-jsx-a11y` declare peer eslint max `^9`. Latest 9.x is 9.39.5 |
| eslint-config-next | 16.5.0 | npm view | matches next 16.5.0 |
| prettier | 3.10.1 | npm view | — |

## Breaking changes / new conventions that affect our code
Source: Next.js 16.5.0 bundled docs (`next/dist/docs`, read from the npm tarball), `guides/upgrading/version-16.md`
unless noted.

1. `middleware` file renamed to `proxy` (`src/proxy.ts`); proxy runtime is `nodejs` only, edge not supported.
2. Async Request APIs only: `cookies()`, `headers()`, `draftMode()`, `params`, `searchParams` must be awaited
   (sync access removed).
3. Turbopack is the default bundler for dev and build.
4. Caching: Cache Components via `cacheComponents: true` (`'use cache'`, `cacheLife`, `cacheTag` now stable, no
   `unstable_`); `updateTag`, `refresh`, changed `revalidateTag`. A "previous model" guide exists if not enabled.
   PPR flag removed (opt in via `cacheComponents`). Choice affects axios + SSG/ISR plan (CLAUDE.md §11.6).
5. `next lint` removed; `next build` no longer lints. ESLint CLI + flat config.
6. Parallel route slots require explicit `default.js` or build fails (affects modal routes, §13.5).
7. `next/image`: changed defaults (`minimumCacheTTL`, `imageSizes`, `qualities`), local images with query strings
   need config, local-IP restriction; `images.domains` deprecated → `remotePatterns`.
8. `typedRoutes: true` is a top-level config option (`docs/.../next-config-js/typedRoutes.md`).
9. Tailwind v4: CSS-first config (`@import 'tailwindcss'`, theme via CSS); plugin depends on bundler (see table).
10. React 19.2 features bundled with Next 16 (per upgrade guide). React 19.3 specifics: unverified.
11. Zod 4, Zustand 5.1, TS 7 API-level changes: unverified (not yet read from official release notes).

## Demo accounts (mock only)
Only with `MOCK_BACKEND=true`: locally and on the Vercel preview (`main` deploys as Preview, D-254). Never in production (the build refuses mocks there).

**Admin** (etaan-admin-demo.vercel.app; locally admin.localhost:3000): email + password + 2FA code (D-250). The demo panel on /login lists every account: "Use {role}" fills in the email and password, and the panel shows the code.

| Role | Email |
|---|---|
| Owner | owner@staff.test |
| Admin | admin@staff.test |
| Catalog manager | catalog@staff.test |
| Order manager | orders@staff.test |
| Support | support@staff.test |
| Content editor | content@staff.test |
| Viewer | viewer@staff.test |

- Password (every account): `Staff-demo-2026` (`src/mocks/admin/staff/data.ts`).
- 2FA code: the value of `MOCK_TOTP_CODE`; when it is empty, `246810` (`DEFAULT_MOCK_TOTP`).

**Shop customer** (etaan-shop-demo.vercel.app; locally localhost:3000): phone + sign-in code, no password (D-240).
- Phone `01700000000`, code `123456` (`MOCK_OTP_CODE=123456`). The first sign-in creates the account (D-091). Without `MOCK_OTP_CODE` the code is random and shown in /demo/mailbox.
- Seeded accounts too: `demo@example.com` (email code) and `01711000001`.

### Vercel Preview env (admin + shop on mocks, D-254)
| Variable | Example |
|---|---|
| MOCK_BACKEND | `true` |
| SHOP_HOST | `etaan-shop-demo.vercel.app` |
| ADMIN_HOST | `etaan-admin-demo.vercel.app` (exact host, no port, no https://) |
| NEXT_PUBLIC_SITE_URL | `https://etaan-shop-demo.vercel.app` |
| UPSTASH_REDIS_REST_URL | `https://<your-db>.upstash.io` (required: the mock store, staff included) |
| UPSTASH_REDIS_REST_TOKEN | `<token from Upstash>` |
| MOCK_TOTP_CODE | `246810` (optional) |
| MOCK_OTP_CODE | `123456` (optional) |
| ADMIN_IP_ALLOWLIST | empty (= off), or your IPs comma-separated |
| REVALIDATE_SECRET | 32+ random characters (optional) |

Do NOT set on Preview: `ADMIN_DEV_COOKIES` (the build refuses it on Vercel; previews use `__Host-` cookies over HTTPS), `BACKEND_API_URL` (not needed on mocks). Optional mock tuning: `MOCK_LATENCY_MIN_MS`, `MOCK_LATENCY_MAX_MS`, `MOCK_FAULT_RATE`, `MOCK_NOW`, `MOCK_ACCESS_TTL_S`. `NEXT_PUBLIC_*` values are fixed at build time: redeploy after changing them.
