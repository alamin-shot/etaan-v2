# Milestone 2: layout shell — APPROVED (D-208), BUILT 2026-12-05
> **D-238 (2026-12-16): English-only store.** Routes live in `src/app/(shop)/` with no language prefix; Bangla is removed. This plan is updated to match; the original bilingual reasoning is kept in DECISIONS (D-031, D-066, D-071, marked superseded).

Scope (plan 05 §6.2, approved D-113): header, footer, menu, dictionaries (English only since D-238), fonts, metadata helper,
robots, sitemap and `llms.txt` stubs, plus the real 404 (D-181). Uses the M1 kit (D-194–D-207). Nothing is installed:
every package needed is already approved and in `package.json` (the language-detection packages of D-125 were removed by D-238).

## 1. Batches (each: code → tests → checklist → docs; I stop only where marked)

| # | Batch | What |
|---|---|---|
| 1 | Dictionaries | `src/messages/en/{common,header,footer,errors,seo}.json`; server `getDictionary(namespace)` (`server-only`) + `t()` with `{n}`. English only, no language routing (D-238). |
| 2 | Real 404 (D-181) | `src/config/routes/route-patterns.ts` lists every storefront route pattern (`/c/...`, `/p/[slug]`, `/search`, content pages, …). `proxy.ts` answers unknown patterns with a real 404 **and our page in the HTML** (today the HTML is the Loader shell). Approach to verify first (see §4). |
| 3 | Fonts + metadata | Inter via `next/font` (D-073, D-222), `--font-latin`. `src/lib/seo/build-metadata.ts`: title template "%s \| Brand" (D-030), description, canonical (clean URL, D-043), Open Graph, Twitter; no hreflang (English only, D-238). |
| 4 | robots, sitemap, llms.txt | `app/robots.ts` (D-044, D-142: AI crawlers allowed; cart/checkout/account/api and filter/sort params disallowed, never `page`); `app/sitemap.ts` (one URL per page, D-238) — **stub**: home + content pages until catalog data (M3/M4); `app/llms.txt/route.ts` from site config (D-045). Dev preview stays out of all three. |
| 5 | Header | Announcement bar (G-05: CSS marquee, fixed height, stops with reduced motion, not sticky). Sticky header, fixed heights (≈50 px mobile / ≈80 px desktop, D-144): ☰ menu button, logo (text "Brand", D-030), audience tabs Men/Women/Juniors (links to `/c/<audience>`, D-135), search (inline field look on desktop, icon on mobile; the search modal itself is M4), account icon, cart icon (count in M6), ThemeToggle icon (D-187). Hide on scroll down / show on scroll up with a transform only (teach-back §17.2), no CLS. Skip link "Skip to content" → `<main id="main">`. |
| 6 | Menu | Behind the ☰ button (teach-back §3, §17.4): desktop = full-width panel under the header (links / promo tiles / large image), mobile = full-screen drawer (left); audience tabs inside switch the link lists; ☰ ↔ ✕; Esc, outside click, focus trap (native `<dialog>`), scroll lock, 200 ms slide; link hover = 70% opacity. Mobile menu adds the "Dark theme" row (D-187). `ui` store gains `menuOpen` + `menuAudience` (replaces the planned `megaMenuOpenId`, Q1). |
| 7 | Footer | Two link columns (shopping guide anchors, account, policies, about, contact), copyright, a11y note. Newsletter block: see Q6. |
| — | **Stop** | Full checks, preview + real pages in light/dark, 360 / 768 / 1280 px, Lighthouse on `/` (first rows in `docs/AUDITS.md`), then report. |

## 2. Rendering, client leaves, state

- Layout = server components; data for the menu/announcement comes in through a cached server function (Q2) → the
  shell stays static. Header and footer HTML are fully server-rendered (SEO: menu links crawlable).
- `"use client"` leaves (reason): `MenuButton` + `MenuPanel` (open state, focus), `HeaderScroll` (scroll direction →
  `data-hidden` on the header), `ThemeToggle`
  (done), `error.tsx` (required). Everything else is server.
- Stores: `ui` adds `menuOpen`, `menuAudience` (module-level, no user data). No new store.
- URL params: none new (the menu never changes the URL, teach-back §3).
- Budgets (Part 1 §3): layout client JS counted inside each page budget; target for the shell itself ≤ 15 KB gz on top
  of the framework (measured at the stop). CLS 0 from the shell: bar, header and menu button sizes are fixed.

## 3. Tests

Unit: dictionaries load with no empty text, `t()` plurals and `{n}`, route-pattern matcher, metadata helper.
E2E: old `/en`, `/bn` URLs → 308 (D-238); `/nope` → 404 status **and** the not-found heading in the server HTML (no JS);
menu keyboard + Esc + focus return; header hide/show without layout shift;
robots/sitemap/llms.txt content; axe on header, menu, footer in light/dark; 360 px no sideways overflow.

## 4. Things I will verify before building (unverified now)

- **Real 404 HTML.** `NextResponse.rewrite` has no documented status option (checked `next-response.md`, 16.4.6), and
  `dynamicParams` is not allowed with Cache Components (`migrating-to-cache-components.md`). Plan: (1) test whether a
  rewrite to the catch-all with a 404 status works; (2) if not, move `(shop)/loading.tsx` down into the route groups
  that need it, so `notFound()` in the catch-all runs before the shell streams (404 status + our page). I report which
  one works with a production build before moving on.
- **`next/root-params`** in 16.4.6 (documented in `internationalization.md`): confirmed in the docs; used only in
  server components, never inside `'use cache'`.

## 5. Questions (one batch)

1. **Menu pattern.** The docs disagree: `reference/header-mega-menu.md` and Part 2d plan a **hover mega menu**
   (`useMegaMenu`, `megaMenuOpenId`), but your walkthrough (teach-back §3, §17.4, shot 05) shows **no hover menu**:
   everything is behind ☰ (full-width panel on desktop, drawer on mobile). Recommendation: follow the walkthrough
   (☰ panel), and update Part 2d/STATE to match.
2. **Menu + announcement data in M2.** (a) Recommended: bring the smallest slice of M3 forward: the resolver,
   `GET /content/navigation` mock (D-139) and one cached service, using the D-011 pattern from Part 1 §4 (`'use cache'`
   + `cacheLife('hours')` + `cacheTag('navigation')`, public server axios instance, `{ ok, data | error }` result).
   **D-011 asks for your approval of this pattern before any server fetching: approve it now?** (b) Build the shell with
   the menu as props and show it only in the preview with sample data; the real header gets its menu in M3.
3. **Header behaviour.** Build hide-on-scroll-down / show-on-scroll-up now (teach-back §17.2)? The transparent header
   over the home hero waits for the home page (M4).
4. **Links to pages that don't exist yet.** Audience tabs (`/c/men` …), search, account and cart link to routes built
   in M4–M9, so they show our 404 until then. OK? (Alternative: hide them until their milestone.)
5. **Slugs per language.** Answered then (same slugs); moot since D-238 (English only).
6. **Footer newsletter.** Build the form when its endpoint exists (M3, `POST /newsletter/subscribe`, D-139/D-145), so
   the M2 footer has no newsletter block yet? Or build the UI now and wire it in M3?
7. **Second-script font preload.** Answered then (D-208/D-223); moot since D-238 (English only, Inter only).

## Status (2026-12-05)
Built. Answers in D-208. Differences from the plan: real 404 by approach 3 (D-210, neither (1) nor (2) worked); routing
hooks kept out of the layout (D-211); `t()` plural helper not built (no plural text yet; `fill` covers `{n}`).
