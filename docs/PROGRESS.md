# PROGRESS

## Status
M5 (auth) approved (D-227). Batch 1 + Prompt 12 committed. Prompt 12 answers logged (D-232). Batches 1–3 committed; D-233–D-235 logged. Batch 4 committed; D-236 changes done (expiry without wait, BroadcastChannel jitter, 10 s refresh grace); D-237 logged. Batch 5 English copy approved (bn dropped). English-only refactor approved (D-238). Passwordless rework committed. Batch 7 committed; Google/Facebook postponed (D-245). Batch 8 committed (D-248). Batch 8 fixes + CSP committed. A1 + preview demo committed. D-255 (empty env) and D-256 (admin e2e) done. A2 plan approved (D-257). A2 batch 1 committed. A2 batch 2 committed; its text approved. A2 batch 3 + D-261 committed; Appendix B approved. **A2 batch 4 (product editor, D-262): waiting for review + approval of the new text (plan 17 Appendix C).** A2 batch 4 committed. Launch plan approved (D-263, D-264); backend checklist sent. L1 + D-265 committed; Appendix A approved. L2 committed; Appendix B approved. **L3 (categories minimum, D-268): waiting for review + approval of the new text (plan 18 Appendix C).** Batch 9 and M6 skipped for now.

## Done
- **Plan 24 batch A + the call list (D)** (2026-12-24, D-309, D-310), waiting for review: product SEO removed; SEO list with categories, search and filters; grouped menu; save bar only when something changed, with Discard; "Needs attention" and clickable rows on the overview; short dates; ৳ at digit height; category tabs with folding groups; `docs/BACKEND-ADMIN.md` for the backend. tsc 0, lint clean, unit 794/794, e2e 272 passed + 3 skipped (newsletter off), build OK. Not done: Lighthouse, the real backend. The SEO list can't show or filter a category's search title until the backend sends it.
- **Staff sign-in without the code** (2026-12-22, D-308): built and tested on our side. Works as soon as the test server runs the backend's new version with `STAFF_TWO_STEP=false` (on 2026-12-22 its answer had no `codeRequired` yet). **Before real orders: back on.**
- **Clean-up** (2026-12-22, D-307): one-off image script, three unused packages and old test output removed. `src/mocks/` still there: tests depend on it.
- **Guest order without SMS, and the backend's list** (2026-12-22, D-300 to D-303): a guest orders without a code. On the real test backend 5 orders were placed in Chrome and Safari and 4 of them tracked. Bulk message stays visible; staff stay signed in after 15 minutes (tested); `APP_ENV=production`; "Add to bag" no longer loses a quick press; 404 pages work behind nginx. Not done: admin on the real backend (needs the staff code), Lighthouse, a real nginx.
- **No `/api` any more** (2026-12-22, D-297): both API folders deleted; the browser's calls go through Server Functions, our server calls the backend directly. Then every other `route.ts` left `src/app` too (D-298, D-299), robots and sitemaps included. tsc 0, lint clean, unit 762/762, e2e 267 passed + 3 skipped (newsletter off), build OK. Real backend on port 3000: 120 products, 37 categories and all other pages load; ordering works since the backend's fix (D-300). Not done: Lighthouse, BotID on a Vercel preview, admin tests on the real backend.
- **First connection to the real backend** (2026-12-22): the test key works; `.env.local` runs on it (`MOCK_BACKEND=false`). Read-only check on port 3000: 120 products, 37 categories, content pages, search and price/stock load with no contract mismatch. Their data is a copy of our samples (`/mock/...` pictures). Not tested: bag, checkout, orders, admin (they change data or need a staff account). The `/api` question is closed by D-297.
- **Backend test server** (2026-12-22): `https://etaan.206.162.244.25.nip.io`, API description at `/docs-json`; for us `BACKEND_API_URL=https://etaan.206.162.244.25.nip.io/api` (moved from `/api/store` on 2026-12-22). All handoff paths exist there. It answers 403 "Unknown caller" to every call without `x-storefront-key` and has no CORS, so it is built for calls from our server , not from the browser. The test key arrived the same day.
- **Backend's second list** (2026-12-22, D-289): going back from the code screen no longer asks for a second code. Their other points were already done in D-288 but not pushed yet, so they couldn't see them.
- **Backend reply** (2026-12-22, D-288): size filter with capitals, bulk categories, shared key, visitor IP, staff user agent, bigger list-action body; the mock follows the backend on notes and shared devices; `BACKEND-HANDOFF.md` updated (its section 20 has the open questions). No visual change.
- **L12 hardening** (2026-12-22, D-287): switches, analytics + consent, security, Firefox/Safari/phones, CI. Approved at checkpoint 3 (texts: plan 22 Appendix C). Last fix: the bag page no longer jumps. Unit 727/727, full e2e 262 passed + 3 skipped (newsletter off); after the bag fix the 25 bag and layout-shift tests; Lighthouse: every page ≥ 90, two of them after a second measurement (AUDITS.md).
- **Backend handoff** (2026-12-22): `docs/BACKEND-HANDOFF.md`, one self-contained file for the backend developer. Open: their answers to its section 20 (among them a shared key and the customer's IP on our calls: we send neither today), and who fills the data without an admin screen (section 17).
- **Plan 20 batch D** (2026-12-21, D-277): Edit button and ⋯ menu on product rows, low-stock rule like the overview, categories list and editor in the new design, menu and dialog sweep (both themes, desktop and phone), old/new image set in `.reference-shots/plan20-d/side-by-side/`. Fixed: the table rebuilt every cell on every render (focus lost, menu opened in the corner). tsc 0, lint clean, unit 633/633, e2e 222/222, build OK; Lighthouse admin mobile 91–97 in two runs, desktop 100, a11y 100; shop pages unchanged.
- **Plan 20 batch C** (2026-12-21, D-275): products list (four count cards that open their list, filters, table, bulk bar, empty state), editor cards, photo drop zone, stock grid in the new design; return-rate colour; faster first paint; phone Variants tab no longer scrolls sideways. tsc 0, lint clean, unit 628/628, e2e 221/221, build OK; Lighthouse admin mobile borderline (two full runs: list 89 and 91, editor 88 and 92), desktop 100, a11y 100; shop gates pass. All runs now have time limits (D-276); shop pages unchanged (home differs only in the countdown).
- **Plan 20 batch B** (2026-12-21, D-274): overview in the old dashboard's design: PageHeader, segmented date range, five glowing KPI cards, area chart with axes + hover/keyboard read-out, ranked top products and low stock with bars, activity with avatars and "2 hr. ago", skeleton in the final shape. Also: isolated e2e stores, toast + login prompt background. tsc 0, lint clean, unit 617/617, e2e 217/217, build OK; Lighthouse `/admin` mobile 92, desktop 100, a11y 100; shop pages unchanged.
- **Plan 20 batch A** (2026-12-21, D-273): role tokens + admin light/dark tokens, new shell (sidebar, breadcrumb, search, theme switch, account menu, phone menu), sign-in/2FA/403/404 look, admin theme with its own key + System. Fixed: 403/404 "Go to the overview" led to the shop; dialogs opened in the top-left corner; shop and admin shared one theme. tsc 0, lint clean, unit 604/604, e2e 213/213 (clean mock store), build OK, shop screenshots 69/73 identical (home differs only in the countdown).
- **Plan 19** (2026-12-19, D-269–D-271; approved, committed, Vercel cleanup done): admin moved from `admin.<domain>` to `<domain>/admin`, staff API `/admin/api/*`, `__Secure-` Path=/admin Strict cookies, path-based admin CSP/noindex/no-store, robots `Disallow: /admin`, one same-site reload for links from other sites, admin-only returnTo; `ADMIN_HOST` + `ADMIN_DEV_COOKIES` removed. Fix A: new products/categories get a cached page with no prerender bailout (params inside Suspense). Fix B: no 60 s "exists" memory, old addresses 308 at once. Tests: admin-isolation + admin-cookies e2e, server-log check, unit. tsc 0, lint clean, unit 527/527, e2e 207/207, build OK, Lighthouse mobile + desktop all assertions passed (18 pages × 3 runs each).
- **A2 batch 3** (2026-12-18, D-260): products list at `/products` (filters, sort, page in URL), bulk publish/archive/change category, CSV export, density toggle; mock + BFF endpoints; `papaparse` 5.7.1. tsc 0, lint clean, unit 494/494, e2e 193/193, build OK.
- **A2 batch 2** (2026-12-18, D-259): DataTable, FilterBar, BulkActionBar, ListSummary, StatusBadge, ConfirmDialog, MoneyInput/MoneyField + hooks; `@tanstack/react-table` 9.3.1. tsc 0, lint clean, unit 485/485, e2e 190/190, build OK.
- **A2 batch 1** (2026-12-18, D-258): seed + overlay mock catalogue, product status/version, cache-tag helpers; tests. tsc 0, lint clean, unit 471/471, e2e 190/190 ×3, build OK.
- **Empty env + admin e2e** (2026-12-17, D-255, D-256): tests `tests/unit/config/env-empty.test.ts`; admin Playwright project; 3 full runs 190/190; unit 460/460.
- **Preview demo** (2026-12-17, D-254): demo accounts + Preview env in PROJECT.md; tests for preview + mocks + admin host, production refusals, demo panel fill; `.env.example` notes; `.env.local`.
- **Admin A1** (2026-12-17, D-250–D-253): admin host (admin.localhost; moved to /admin by D-269) with IP allowlist, own CSP, noindex; staff sign-in (email + password + 2FA code), rate limits, D-121 delay; 7 roles + permission matrix; staff session (8 h cap, 30 min idle with warning, refresh with Web Lock, sign-out in every tab); LEDGER shell (sidebar, mobile nav, ⌘K, theme, user menu); overview (5 KPIs, ranges, revenue chart, lists, recent activity); audit log base; 403/404. tsc 0, lint clean, unit 450/450, e2e 189/189, build OK.
- **Batch 8 fixes + CSP** (2026-12-17, D-248, D-249): /login with a live session moves on (no form flash); other-tab logout clears private pages → login; one BroadcastChannel per tab; storefront CSP (option A) with Zod jitless; tests. tsc 0, lint clean, unit 400/400, e2e 177/177, build OK.
- **M5 batch 8** (2026-12-17, D-245–D-247): OAuth switches off by default (mocks too) + host allowlist for the redirect address; proxy route protection + `GET /api/auth/refresh` before render; `requireUser`; minimal `/account` (name edit, add phone/email with a code, log out); `/forbidden` with status 403; BFF rate-limit table. tsc 0, lint clean, unit 396/396, e2e 171/171, build OK.
- **M5 batch 7** (2026-12-17, D-243): Google / Facebook sign-in through the BFF (state + PKCE S256, `oauth_tx` cookie), backend builds the provider URL, on/off switch per provider, linking rule, refusal notices, demo provider page, "Other ways to sign in" on `/login`. tsc 0, lint clean, unit 378/378, e2e 166/166, build OK, Lighthouse mobile + desktop gates pass (/login mobile Perf 97–99, desktop 100; A11y/BP 100; SEO 66 = noindex on purpose).
- **Passwordless rework** (2026-12-17, D-240, D-241): customers sign in with a 6-digit code by SMS (default) or email; unknown phone/email → new account; `/register` → 308 `/login`; password login, register, forgot/reset, email-confirm pages and endpoints removed; email caps `OTP_EMAIL_DAILY_BUDGET` + `OTP_EMAIL_GLOBAL_PER_HOUR`; `/dev/ui` `new Date()` warning fixed. tsc 0, lint clean, unit 363/363, e2e 162/162 (prod + dev), build OK, Lighthouse mobile + desktop gates pass incl. `/login`.
- **M5 batch 5** (2026-12-17, D-239): header account link (returnTo / `/account`), phone-first `/login` with notices, email login under "Other ways", `/register` (email or phone + SMS code), `/forgot-password`, `/reset-password`, `/verify-email` + resend `{ email }`, `/demo/mailbox`; OTP/register/password/email BFF handlers + mocks; common-password list; OTP SMS caps env. Unit 372/372, e2e 170/170 (prod + dev), build OK.
- **English-only refactor** (2026-12-15, D-238): `(shop)` route group, no locale prefix, `/en|bn/*` → 308 `/*`, Bangla removed, 3 language packages uninstalled. tsc 0, lint clean, unit 326/326, e2e 153/153 (prod + dev), build OK, Lighthouse mobile + desktop all gates met (AUDITS.md).
- **M5 batch 4** (2026-12-16): replay safety + BroadcastChannel lock fallback (D-235); `auth` store + AuthSync (Q1 B), SessionWatcher + expiry toast + Toaster, RefreshOverlay (400 ms), cross-tab logout/login, LoginPrompt + useLoginPrompt. Unit 308/308; e2e prod 111/111 (dev projects not run: your dev server was on 3000).
- **M5 batch 3** (2026-12-16): client refresh bucket + single flight + Web Lock + BroadcastChannel "refreshed", `session` store, `useSessionWatcher` logic (toast/overlay UI in batch 4, user choice). Unit 291/291, e2e 190/190.
- **M5 batch 2** (2026-12-15): `/api/auth/{login,logout,refresh,me}` + cookies + CSRF + login rate limit + BotID Deep + mock handlers. Unit 279/279, e2e 190/190.
- **M4 review 2 + batches 9–10** (2026-12-08, D-221): size guide like the reference + page, photo lightbox, `/c/sale`, search + suggestions, content pages, split sitemap, robots `view`, llms.txt, Lighthouse. Unit 3× 231/231, e2e 3× 188/188.
- **M4 review items + batches 7–8** (2026-12-07, D-219, D-220): real 404 for unknown categories/products; NOT_FOUND caching + creation tags + real-cache test; flash-sale strip; flaky e2e fixed; product page; footer jump fixed. Unit 217/217, e2e 3× 143/143. **Waiting for user review before batch 9.**
- **M4 batches 1–6** (2026-12-06, D-217, D-218): listing params + JSON-LD + Breadcrumbs; ProductCard, ProductRail, menu collection tiles; home (content sections, hero, rails); category page (landing, header, sub-category tabs, `generateStaticParams`); listing hole (grid from `searchParams`, filter drawer with sort, price slider, in-stock switch, density toggle, empty state); Load more (`listing` store, restore of `?page` up to 5, crawlable page links). E2E: `catalog-listing.spec.ts`, `catalog-a11y.spec.ts`.
- **M4 batch 0** (2026-12-06, D-216): flaky tests fixed; unit 3× 195/195, e2e 3× 107/107. Plus D-215: newsletter BotID Basic + 500/day cap, §14.6 amended, `sharp` pinned.
- **M3** (2026-12-06): batches 1–10 per `docs/plan/12-m3-data-layer.md`; D-213, D-214.
- **M2** (2026-12-05): D-208–D-211; batches 1–8 per `docs/plan/11-m2-layout-shell.md`; first Lighthouse rows.
- M1 review fixes (D-205, D-206, 2026-12-05): accordion animation; tab row scrollbars; tab slide; popover/tooltip open+close motion; drawer `auto` (sheet on mobile, right on desktop); scroll lock without gutter. Approved by the user. D-207: swipe-to-close; compact mobile pagination; preview grid fix. 107 unit + 77 e2e tests pass.
- **M1** (2026-12-05): D-181–D-204; icons calendar C / eye C (D-203); rounding always down incl. refunds, `round-down-to-taka` + tests (D-204); batches 5–6 (Tabs/TabLinks, Accordion, Pagination, Rating, Slider/RangeSlider, Carousel, Calendar, DatePicker); ThemeToggle + `ui` store + `useTheme`; skeletons; ErrorView; preview + tests.
- Pre-M1 fixes (D-177–D-180): no-git rule in CLAUDE.md §0.10; hooks/types moved to `src/hooks/` and `src/types/`; `.gitkeep` removed; partialPrefetching on; catch-all 404s; AGENTS.md ignored; `.gitattributes` (2026-12-03).
- **M0 scaffold** (D-175, D-176): packages installed after a 7-day re-check; npm ci, typecheck, lint, build and dev on both hosts pass (2026-12-03).
- Q-1 answered (D-138 amended); uncaptured items designed (teach-back §18.6).
- Walkthrough (19 shots) described in teach-back §18; §16 answered; new scores (all reachable ≥ 90%); D-172–D-174; M0 file list `docs/plan/08-m0-file-list.md` (2026-12-03).
- Prompt 12: D-170 back-in-stock alerts (storefront + admin Inventory view, contracts), D-171 IP allowlist env-only (2026-12-03).
- Prompt 11: Part 7 answers logged (D-147, D-152, D-153 rewritten; D-155–D-169; D-066 and D-140 amended); plan 07 §16; plan 05 milestones (admin = M7). Not committed (user: no add/commit/push) (2026-12-03).
- Prompt 10 Task C: Part 7 admin plan written (`docs/plan/07-admin-dashboard.md`); D-148–D-151, D-154 logged; D-147, D-152, D-153 HELD (conflicts) (2026-12-03).
- Prompt 10 Task A: reference round 2 (76 shots in `.reference-shots/round-2/`); teach-back §17; all non-blocked pages ≥90% (2026-12-03).
- Prompt 10 Task B: `docs/reference/user-walkthrough-checklist.md` written (2026-12-03).
- Teach-back `docs/reference/teach-back.md` with 18 internal screenshots in gitignored `.reference-shots/` (2026-12-03).
- Newsletter limits approved (D-145).
- Reference audit (D-132) done; gaps resolved D-135–D-144; 7-day fallbacks D-133; 16.4.6 feature check D-134 (2026-12-03).
- Plan Part 6 approved (D-115, 2026-12-03); D-116–D-124 logged.
- Plan Part 5 approved (D-114, 2026-12-03); D-106–D-113 logged. CLAUDE.md §14.6–14.7 + §20 bot/supply-chain rules added (confirmed D-115).
- Plan Part 4 approved (D-105, 2026-12-03); D-097–D-104 logged (backend owns payments).
- Plan Part 3 approved (D-096, 2026-12-03); D-086–D-095 logged; CLAUDE.md §2.1 data-list exemption (D-094).
- Plan Part 2 approved (D-085, 2026-12-03); D-082–D-084 logged; `API-CONTRACTS.md`, `HOOKS.md`, `STATE.md` written.
- Plan Part 1 approved (2026-12-03): `docs/plan/01-foundation.md`.
- `docs/` memory files created (2026-12-03).
- Package versions approved (D-009); tooling, structure, mock-store decisions logged D-009–D-015.
- CLAUDE.md replaced with Zustand version; D-016 logged (2026-12-03).
- Batch 6 answers logged D-030 (update), D-061–D-064; D-024 superseded; CLAUDE.md §11.7 edited (2026-12-03).
- Batch 5 answers logged D-056–D-060 (2026-12-03).
- Batch 4 answers logged D-042–D-055; CLAUDE.md §3.7 and §20 edited (2026-12-03).
- Batch 3 answers logged D-026–D-041 (2026-12-03); CLAUDE.md §3/§20 edit (D-039) on hold.
- Batch 2 answers logged D-012 (Node), D-017–D-025; CLAUDE.md §1, §10.2, §10.7, §12.8, §13.6, §16.1 edited.

## In progress
- **Plan 24 (complete admin, D-310):** next is batch B (orders and products polish, phone layouts, search, printing), after the review of A.
- **Plan 20 (admin port, D-272, D-273)**: batches A–D approved and committed; **plan 20 done** (D-278).

## Next

- **Hosting decided: own VPS (D-304), rate limits in memory (D-305).** User to decide: Turnstile on "Place order" at launch, or launch without bot protection (D-306).
- **Admin on the real test backend: waits for `STAFF_TEST_2FA_CODE` in `.env.local`.**
- No SMS and no customer sign-in at launch: `/login` says "Coming soon" (D-292, D-293).
- **Plan 22 (D-282): L4–L11 approved (D-286). L12 approved (D-287, D-288): checkpoint 3 passed.** Next: L12B (connect the real backend, needs P1) and L13 (go live). Inputs P1–P13 are still open.

## Open questions
- ~~L5 vs D-227 Q4: who creates `cart_sid`~~ settled (D-282 Q1: our server); the quick-add toast shows the photo now (L6).
- ~~`/account` reads during a prefetch~~ fixed in L9 (`requireUser` waits for the request). The demo Google/Facebook page is still to check in L12.
- Backend developer to confirm the bag, checkout, order and admin order contract (L6–L11, API-CONTRACTS).
- ~~CI: lint, type and test gate and Dependabot~~ built in L12; the first run on GitHub is still to check.
- Backend developer to add `summary` and `items[].deletable` to `GET /admin/products` (D-275, D-277).
- OTP budget alerts (SMS and email, D-115, D-241) wait for the alert email transport.
- Backend developer to confirm the passwordless contract (D-240) and `/account/contact/*` (batch 8).
- English-only refactor plan: questions Q1–Q6 in `docs/plan/15-english-only.md` §11.
- Backend developer to confirm the Backend ↔ BFF auth contract (D-233).
- ~~M2-Q3: deploy check of the 404 proxy self-fetch on Vercel~~ closed: own VPS (D-304), fixed for nginx in D-303.
- Checked at plan 19: `__Secure-` staff cookies with Path=/admin are accepted by Chrome on http://localhost (e2e). Firefox and Safari: checked in L12 (e2e on Firefox + WebKit, plan 18).
- User to update local Node to ≥ 26.14.0 (D-180).
Teach-back §16 questions (cart drawer, quick add, ATC without size, login, checkout, order/tracking, account, search, mobile filters, header scroll). Later: alert email transport (M5); PSI re-run when `PAGESPEED_API_KEY` set (D-143).

## Deferred to the full plan (§0.3)
- ~~i18n proposal (D-031)~~ (proposed in Part 1), account linking + risks (D-032), §17.2 PAYMENT PLAN with cited provider docs (D-036), RUM / `useReportWebVitals` proposal (D-039), tooling + MCP proposals (D-041; `docs/AUDITS.md` created in M1), ~~`.nvmrc`/`engines` (D-027)~~ (Part 1), cookie consent + Lighthouse cost (D-046), analytics with/without audit (D-046).

## Watch list
- Next.js 16.4.6: immediate expiry of layout-wide tags breaks rendering (500). Re-test on every Next.js upgrade (D-265).
- Open Graph images for home and category pages (M4-Q10): need the brand (D-030).
- After the first deploy: PageSpeed Insights on the mobile pages to re-check the 90 gate (D-223, D-238).
- First Lighthouse CI run on GitHub (user pushing): check the runners are not too noisy for the 90 gate.
- After launch: real-user INP ≤ 200 ms p75 from RUM (D-224, D-108).
- `@lhci/cli` → `glob` moderate advisory (GHSA-c6wh-w8c3-cv3g), dev-only, accepted (D-200): re-check `npm audit` at every milestone.
- `overrides` playwright-core 1.65.1 (D-195): remove once @axe-core/playwright and @playwright/test align on a version ≥ 7 days old.
- ESLint 10 (D-129): at every milestone check eslint-config-next + eslint-plugin-react/-import/-jsx-a11y peer ranges; tell user when all allow ESLint 10.
- 7-day rule (D-131): re-check every pinned version before install.
- Notify when `typescript-eslint` supports TypeScript 7 and ESLint plugins (react, import, jsx-a11y) support ESLint 10 (D-009).
- ~~Zustand `persist` hydration check~~ done in Part 2c (skipHydration + rehydrate after mount).
- The VPS needs Node 26.14.0 or newer (`engines`, D-027, D-304).
