# AUDITS

Performance and SEO audits (D-041, plan 05 §5). One row per page or milestone. Lab runs use LHCI; field data comes later.
Targets (§3.7): SEO 100 on indexable pages; Performance, Accessibility, Best Practices ≥ 90; LCP ≤ 2.5 s, INP ≤ 200 ms,
CLS ≤ 0.1.

| Date | Route | Device | Perf | A11y | BP | SEO | LCP | TBT (INP lab) | CLS | Client JS (KB) | Issues found / fixed |
|---|---|---|---|---|---|---|---|---|---|---|---|

| 2026-12-05 | `/en` (M2 shell) | mobile | 100 | 100 | 96 | 100 | 0.76 s | 67 ms | 0.000 | 210 (all scripts, gz) | BP: `/favicon.ico` 404 (no brand mark yet, D-030) |
| 2026-12-05 | `/en` (M2 shell) | desktop | 100 | 100 | 96 | 100 | 0.21 s | 0 ms | 0.000 | 210 | same |
| 2026-12-05 | `/bn` (M2 shell) | mobile | 99 | 100 | 96 | 100 | 0.76 s | 109 ms | 0.000 | 210 | same |
| 2026-12-05 | `/bn` (M2 shell) | desktop | 100 | 100 | 96 | 100 | 0.21 s | 0 ms | 0.001 | 210 | same |
| 2026-12-06 | `/en`, `/bn` | mobile + desktop | 100 (all 4) | 100 | 100 | 100 | — | — | — | — | fixed: placeholder `icon.svg` (D-212); single run each |

**M2 notes (2026-12-05).** Lighthouse 13.6.0 from `node_modules`, local production build (`next start`, mock backend),
median of 3 runs per row, default throttling (mobile = Moto G emulation + slow 4G; desktop preset). Placeholder home page,
so LCP is a text block (footer newsletter text): the numbers are the shell's own cost, not a real home page.
- `/bn` CLS: 0.000 mobile / 0.001 desktop with the Bengali font **not preloaded** (D-208): the size-adjusted fallback
  causes no measurable shift. `/bn` LCP equals `/en`.
- Both pages download both fonts (Inter 48 KB + Noto Sans Bengali 106 KB): `/en` also needs Bengali glyphs for the
  `৳` sign (announcement bar) and the word "বাংলা" (language switch). Open question for the user (PROGRESS).
- Client JS 210 KB gz is everything (framework + shell + dev tooling-free prod build); a split of the shell's own share
  is measured in M4 with the bundle analyzer.
- Field data (CrUX/RUM) comes after launch.
Analytics cost check (D-046) goes here when analytics is added.

## M4 (2026-12-08): catalog, product, search and content pages
Lighthouse from `node_modules`, local production build (`next start`, mock backend and images), median of 3 runs.
"simulated" = Lighthouse's default estimate; "slowed" = network and CPU really slowed down (`--throttling-method=devtools`).

| Date | Route | Device | Perf | A11y | BP | SEO | LCP | TBT (INP lab) | CLS | Client JS (KB) | Result |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 | `/en` | mobile (simulated) | 73 | 100 | 100 | 100 | 4.80 s | 397 ms | 0.000 | 267 | **misses target:** Performance, LCP |
| 2026-12-08 | `/en` | desktop (simulated) | 98 | 100 | 100 | 100 | 1.12 s | 26 ms | 0.000 | 267 | OK |
| 2026-12-08 | `/bn` | mobile (simulated) | 71 | 100 | 100 | 100 | 4.89 s | 435 ms | 0.000 | 267 | **misses target:** Performance, LCP |
| 2026-12-08 | `/bn` | desktop (simulated) | 98 | 100 | 100 | 100 | 1.16 s | 24 ms | 0.001 | 267 | OK |
| 2026-12-08 | `/en/c/men/topwear` | mobile (simulated) | 86 | 100 | 100 | 100 | 4.01 s | 157 ms | 0.000 | 218 | **misses target:** Performance, LCP |
| 2026-12-08 | `/en/c/men/topwear` | desktop (simulated) | 99 | 100 | 100 | 100 | 0.87 s | 12 ms | 0.000 | 218 | OK |
| 2026-12-08 | `/en/c/sale` | mobile (simulated) | 85 | 100 | 100 | 100 | 4.06 s | 174 ms | 0.000 | 218 | **misses target:** Performance, LCP |
| 2026-12-08 | `/en/c/sale` | desktop (simulated) | 99 | 100 | 100 | 100 | 0.87 s | 13 ms | 0.000 | 218 | OK |
| 2026-12-08 | `/en/p/oxford-shirt` | mobile (simulated) | 83 | 100 | 100 | 100 | 4.05 s | 212 ms | 0.000 | 218 | **misses target:** Performance, LCP |
| 2026-12-08 | `/en/p/oxford-shirt` | desktop (simulated) | 100 | 100 | 100 | 100 | 0.78 s | 9 ms | 0.000 | 218 | OK |
| 2026-12-08 | `/bn/p/oxford-shirt` | mobile (simulated) | 86 | 100 | 100 | 100 | 3.62 s | 240 ms | 0.000 | 218 | **misses target:** Performance, LCP |
| 2026-12-08 | `/bn/p/oxford-shirt` | desktop (simulated) | 99 | 100 | 100 | 100 | 0.86 s | 21 ms | 0.001 | 218 | OK |
| 2026-12-08 | `/en/search?q=shirt` | mobile (simulated) | 86 | 100 | 100 | 69 | 3.91 s | 184 ms | 0.000 | 210 | **misses target:** Performance, LCP; SEO 69 = `noindex` on purpose |
| 2026-12-08 | `/en/search?q=shirt` | desktop (simulated) | 99 | 100 | 100 | 69 | 0.87 s | 17 ms | 0.000 | 218 | OK; SEO 69 = `noindex` on purpose |
| 2026-12-08 | `/en/size-guide` | mobile (simulated) | 95 | 100 | 100 | 100 | 0.91 s | 249 ms | 0.000 | 207 | OK |
| 2026-12-08 | `/en/size-guide` | desktop (simulated) | 100 | 100 | 100 | 100 | 0.25 s | 13 ms | 0.000 | 215 | OK |
| 2026-12-08 | `/en/shipping` | mobile (simulated) | 95 | 100 | 100 | 100 | 0.76 s | 248 ms | 0.000 | 207 | OK |
| 2026-12-08 | `/en/shipping` | desktop (simulated) | 100 | 100 | 100 | 100 | 0.21 s | 14 ms | 0.000 | 215 | OK |
| 2026-12-08 | `/en/faq` | mobile (simulated) | 97 | 100 | 100 | 100 | 0.76 s | 209 ms | 0.000 | 205 | OK |
| 2026-12-08 | `/en/faq` | desktop (simulated) | 100 | 100 | 100 | 100 | 0.21 s | 15 ms | 0.000 | 215 | OK |
| 2026-12-08 | `/en` | mobile (slowed) | 80 | 100 | 100 | 100 | 2.68 s | 550 ms | 0.000 | 267 | **misses target:** Performance, LCP |
| 2026-12-08 | `/bn` | mobile (slowed) | 67 | 100 | 100 | 100 | 3.49 s | 862 ms | 0.000 | 267 | **misses target:** Performance, LCP |
| 2026-12-08 | `/en/c/men/topwear` | mobile (slowed) | 86 | 100 | 100 | 100 | 1.98 s | 461 ms | 0.000 | 218 | **misses target:** Performance |
| 2026-12-08 | `/en/c/sale` | mobile (slowed) | 85 | 100 | 100 | 100 | 1.95 s | 484 ms | 0.000 | 218 | **misses target:** Performance |
| 2026-12-08 | `/en/p/oxford-shirt` | mobile (slowed) | 88 | 100 | 100 | 100 | 2.01 s | 406 ms | 0.000 | 218 | **misses target:** Performance |
| 2026-12-08 | `/bn/p/oxford-shirt` | mobile (slowed) | 83 | 100 | 100 | 100 | 2.16 s | 559 ms | 0.000 | 218 | **misses target:** Performance |
| 2026-12-08 | `/en/search?q=shirt` | mobile (slowed) | 84 | 100 | 100 | 69 | 2.00 s | 545 ms | 0.000 | 210 | **misses target:** Performance; SEO 69 = `noindex` on purpose |
| 2026-12-08 | `/en/size-guide` | mobile (slowed) | 88 | 100 | 100 | 100 | 2.05 s | 409 ms | 0.000 | 207 | **misses target:** Performance |
| 2026-12-08 | `/en/shipping` | mobile (slowed) | 89 | 100 | 100 | 100 | 1.86 s | 391 ms | 0.000 | 207 | **misses target:** Performance |
| 2026-12-08 | `/en/faq` | mobile (slowed) | 88 | 100 | 100 | 100 | 1.91 s | 429 ms | 0.000 | 205 | **misses target:** Performance |

**Not met: mobile Performance ≥ 90 and LCP ≤ 2.5 s.**
- Simulated: home, category, sale, product and search miss both. Size guide, shipping and FAQ pass.
- Slowed: LCP passes everywhere except home (`/en` 2.68 s, `/bn` 3.49 s); Performance is 67–89 on every page, mainly because of blocking JavaScript (TBT 391–862 ms).
- With all scripts blocked the simulated LCP was still about 2.9 s (home 2.86, category 2.94; single run), so a local server can't show 2.5 s there. The LCP photo itself is small, high priority and in the HTML.
- With the Bengali font blocked, `/en` pages gained about 0.3 s (simulated).
- Desktop passes everywhere.

**Fixed during the audit**
- Zod and axios (about 50 KB) no longer load with every page: the newsletter form, search form and Load more load them on first use. Home still loads them after the page has loaded, for the flash-sale clock.
- Category pages skipped a heading level (accessibility 98 → 100).

**Next:** measure on a Vercel preview, then work on the home page's JavaScript and HTML size (470 KB uncompressed).
This table was measured over **HTTP/1.1** (`next start` directly).

## After the speed work (2026-12-14): HTTP/2, median of 5 (D-222, D-223)
**Method:** local production build (`next start`, mock backend) behind a local HTTP/2 (TLS) front, like production;
Lighthouse 13 from `node_modules`, default simulated throttling, median of 5 runs. The M4 table above is the "before",
measured over **HTTP/1.1** (`next start` directly), so the two tables differ in method too: HTTP/1.1 alone added about
0.7–1 s to the simulated LCP. Bangla pages use system fonts only (D-223).

| Date | Route | Device | Perf | A11y | BP | SEO | LCP | TBT (INP lab) | CLS | Client JS (KB) | Result |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 | `/en` | mobile | 91 | 100 | 100 | 100 | 2.12 s | 358 ms | 0.000 | 238 | OK (gate 90) |
| 2026-12-14 | `/en` | desktop | 100 | 100 | 100 | 100 | 0.49 s | 24 ms | 0.000 | 238 | OK (gate 90) |
| 2026-12-14 | `/bn` | mobile | 89 | 100 | 100 | 100 | 2.11 s | 399 ms | 0.000 | 238 | OK (gate 88) |
| 2026-12-14 | `/bn` | desktop | 100 | 100 | 100 | 100 | 0.47 s | 24 ms | 0.000 | 238 | OK (gate 90) |
| 2026-12-14 | `/en/c/men` | mobile | 93 | 100 | 100 | 100 | 2.09 s | 291 ms | 0.000 | 200 | OK (gate 90) |
| 2026-12-14 | `/en/c/men` | desktop | 100 | 100 | 100 | 100 | 0.47 s | 17 ms | 0.000 | 182 | OK (gate 90) |
| 2026-12-14 | `/bn/c/men` | mobile | 90 | 100 | 100 | 100 | 2.20 s | 366 ms | 0.000 | 200 | OK (gate 88) |
| 2026-12-14 | `/bn/c/men` | desktop | 100 | 100 | 100 | 100 | 0.48 s | 20 ms | 0.000 | 182 | OK (gate 90) |
| 2026-12-14 | `/en/c/men/topwear` | mobile | 94 | 100 | 100 | 100 | 2.33 s | 234 ms | 0.000 | 187 | OK (gate 90) |
| 2026-12-14 | `/en/c/men/topwear` | desktop | 100 | 100 | 100 | 100 | 0.53 s | 27 ms | 0.000 | 187 | OK (gate 90) |
| 2026-12-14 | `/bn/c/men/topwear` | mobile | 91 | 100 | 100 | 100 | 2.48 s | 314 ms | 0.000 | 187 | OK (gate 88) |
| 2026-12-14 | `/bn/c/men/topwear` | desktop | 100 | 100 | 100 | 100 | 0.52 s | 25 ms | 0.000 | 187 | OK (gate 90) |
| 2026-12-14 | `/en/c/sale` | mobile | 91 | 100 | 100 | 100 | 2.41 s | 312 ms | 0.000 | 187 | OK (gate 90) |
| 2026-12-14 | `/en/c/sale` | desktop | 100 | 100 | 100 | 100 | 0.52 s | 27 ms | 0.000 | 187 | OK (gate 90) |
| 2026-12-14 | `/en/p/oxford-shirt` | mobile | 91 | 100 | 100 | 100 | 2.09 s | 355 ms | 0.000 | 179 | OK (gate 90) |
| 2026-12-14 | `/en/p/oxford-shirt` | desktop | 100 | 100 | 100 | 100 | 0.47 s | 22 ms | 0.000 | 187 | OK (gate 90) |
| 2026-12-14 | `/bn/p/oxford-shirt` | mobile | 90 | 100 | 100 | 100 | 2.09 s | 382 ms | 0.000 | 179 | OK (gate 88) |
| 2026-12-14 | `/bn/p/oxford-shirt` | desktop | 100 | 100 | 100 | 100 | 0.48 s | 18 ms | 0.000 | 187 | OK (gate 90) |
| 2026-12-14 | `/en/search?q=shirt` | mobile | 91 | 100 | 100 | 69 | 2.26 s | 329 ms | 0.000 | 199 | OK; SEO 69 = `noindex` on purpose (gate 90) |
| 2026-12-14 | `/en/search?q=shirt` | desktop | 100 | 100 | 100 | 69 | 0.49 s | 33 ms | 0.000 | 206 | OK; SEO 69 = `noindex` on purpose (gate 90) |
| 2026-12-14 | `/en/size-guide` | mobile | 90 | 100 | 100 | 100 | 0.91 s | 398 ms | 0.000 | 176 | OK (gate 90) |
| 2026-12-14 | `/en/size-guide` | desktop | 100 | 100 | 100 | 100 | 0.28 s | 16 ms | 0.000 | 184 | OK (gate 90) |
| 2026-12-14 | `/en/shipping` | mobile | 97 | 100 | 100 | 100 | 0.90 s | 203 ms | 0.000 | 190 | OK (gate 90) |
| 2026-12-14 | `/en/shipping` | desktop | 100 | 100 | 100 | 100 | 0.24 s | 13 ms | 0.000 | 197 | OK (gate 90) |
| 2026-12-14 | `/en/faq` | mobile | 96 | 100 | 100 | 100 | 0.90 s | 213 ms | 0.000 | 188 | OK (gate 90) |
| 2026-12-14 | `/en/faq` | desktop | 100 | 100 | 100 | 100 | 0.24 s | 13 ms | 0.000 | 197 | OK (gate 90) |

**Result: every page meets its gate.** Mobile Performance 90–97 on /en pages, 89–91 on /bn pages (gate 88, D-223);
desktop 100 everywhere; Accessibility and Best Practices 100; SEO 100 on indexable pages; CLS 0; LCP ≤ 2.5 s everywhere.
- Remaining cost is TBT (200–400 ms), mostly the framework hydrating the page (react-dom + Next router ≈ 120 KB gz).
  Bangla pages spend about twice the English style/layout time (Bangla text shaping), so they sit 2–3 points lower.
- Lighthouse CI now gates these pages (median of 3, same HTTP/2 method): `lighthouse/*.cjs`, `.github/workflows/lighthouse.yml`.
- **Next:** real PageSpeed Insights on the Vercel deploy (field data later), especially /bn (D-223).

## English-only refactor (D-238) — 2026-12-15

Older rows above measured the pre-D-238 `/en/*` and `/bn/*` URLs; they stay as history.
Median of 3 runs, HTTP/2 local server, all mobile pages gated at Performance 90.

| Page | Mobile P/A/BP/SEO | Desktop P/A/BP/SEO | Result |
|---|---|---|---|
| `/` | 94/100/100/100 | 100/100/100/100 | OK |
| `/about` | 99/100/100/100 | 100/100/100/100 | OK |
| `/c/juniors` | 95/100/100/100 | 100/100/100/100 | OK |
| `/c/men` | 96/100/100/100 | 100/100/100/100 | OK |
| `/c/men/shirts` | 96/100/100/100 | 100/100/100/100 | OK |
| `/c/men/topwear` | 96/100/100/100 | 100/100/100/100 | OK |
| `/c/sale` | 96/100/100/100 | 100/100/100/100 | OK |
| `/c/women` | 97/100/100/100 | 100/100/100/100 | OK |
| `/contact` | 99/100/100/100 | 100/100/100/100 | OK |
| `/faq` | 99/100/100/100 | 100/100/100/100 | OK |
| `/p/oxford-shirt` | 96/100/100/100 | 100/100/100/100 | OK |
| `/privacy` | 98/100/100/100 | 100/100/100/100 | OK |
| `/returns-policy` | 99/100/100/100 | 100/100/100/100 | OK |
| `/search?q=shirt` | 94/100/100/69 | 100/100/100/69 | OK; SEO 69 = `noindex` on purpose |
| `/shipping` | 99/100/100/100 | 100/100/100/100 | OK |
| `/size-guide` | 99/100/100/100 | 100/100/100/100 | OK |
| `/terms` | 99/100/100/100 | 100/100/100/100 | OK |

**Result: every page meets its gate.** Mobile Performance 94–99, desktop 100; Accessibility and Best Practices 100; SEO 100 on every indexable page.

## Passwordless rework (D-240, D-242) — 2026-12-17

Mobile re-run on its own (reports in `.lighthouseci/mobile/`, desktop in `.lighthouseci/desktop/`, D-242). Desktop from the
rework run the same day. Median of 3 runs, HTTP/2 local server, every page gated at Performance 90. `/login` joins the gate.

| Page | Mobile P/A/BP/SEO | Desktop P/A/BP/SEO | Result |
|---|---|---|---|
| `/` | 96/100/100/100 | 100/100/100/100 | OK |
| `/about` | 99/100/100/100 | 100/100/100/100 | OK |
| `/c/juniors` | 97/100/100/100 | 100/100/100/100 | OK |
| `/c/men` | 96/100/100/100 | 100/100/100/100 | OK |
| `/c/men/shirts` | 96/100/100/100 | 100/100/100/100 | OK |
| `/c/men/topwear` | 95/100/100/100 | 100/100/100/100 | OK |
| `/c/sale` | 95/100/100/100 | 100/100/100/100 | OK |
| `/c/women` | 96/100/100/100 | 100/100/100/100 | OK |
| `/contact` | 99/100/100/100 | 100/100/100/100 | OK |
| `/faq` | 99/100/100/100 | 100/100/100/100 | OK |
| `/login` | 99/100/100/66 | 100/100/100/66 | OK; SEO 66 = `noindex` on purpose (§3.7) |
| `/p/oxford-shirt` | 96/100/100/100 | 100/100/100/100 | OK |
| `/privacy` | 99/100/100/100 | 100/100/100/100 | OK |
| `/returns-policy` | 99/100/100/100 | 100/100/100/100 | OK |
| `/search?q=shirt` | 95/100/100/69 | 100/100/100/69 | OK; SEO 69 = `noindex` on purpose |
| `/shipping` | 99/100/100/100 | 100/100/100/100 | OK |
| `/size-guide` | 98/100/100/100 | 100/100/100/100 | OK |
| `/terms` | 99/100/100/100 | 100/100/100/100 | OK |

## 2026-12-21 — admin overview, signed in (plan 20 B, local production build)
Perf / A11y / Best Practices (SEO exempt: noindex)

| Page | Mobile | Desktop | Notes |
|---|---|---|---|
| `/admin` | 92/100/100 (3 runs, all 92) | 100/100/100 | Mobile LCP 1.1 s, CLS 0, TBT 330–360 ms. Was 80–84 (LCP 3.6 s) before the heading left the streamed hole and the fade was removed. Desktop measured before that change |

## 2026-12-21 — admin products, signed in (plan 20 C, local production build)
Perf / A11y / Best Practices (SEO exempt: noindex)

| Page | Mobile | Desktop | Notes |
|---|---|---|---|
| `/admin/products` | 89 then 91/100/100 (single runs 87–93) | 100/100/100 | **Borderline.** LCP 1.1 s, TBT 330–510 ms (50 rows). Was 79–88 before the lighter browser code |
| `/admin/products/prd_008` | 88 then 92/100/100 (single runs 80–93) | 100/100/100 | **Borderline.** LCP 1.1 s; one of six runs 3.8 s |
| `/admin/products/new` | 91 then 92/100/100 | 100/100/100 | |
| `/admin` | 93 then 94/100/100 | 100/100/100 | Two `npm run lighthouse:admin` runs, median of 3 each |
| Shop, 18 pages | all gates pass, Performance 93–99 | Performance 100 | `lighthouse:mobile` / `:desktop` |

## 2026-12-21 — admin, signed in (plan 20 D, local production build)
Perf / A11y / Best Practices (SEO exempt: noindex). Two runs, median of 3 each; no single mobile run below 90.

| Page | Mobile, run 1 and 2 | Desktop |
|---|---|---|
| `/admin` | 95 and 95/100/100 | 100/100/100 |
| `/admin/products` | 97 and 97/100/100 | 100/100/100 |
| `/admin/products/prd_008` | 92 and 92/100/100 | 100/100/100 |
| `/admin/products/new` | 91 and 92/100/100 | 100/100/100 |
| `/admin/categories` | 93 and 93/100/100 | 100/100/100 |
| `/admin/categories/men/shirts` | 93 and 94/100/100 | 100/100/100 |
| Shop, 18 pages | all gates pass, Performance 94–99 | Performance 100 |

## 2026-12-22 — L12, shop and admin (local production build)
Performance, median of 3. Accessibility and Best Practices ≥ 90 everywhere; SEO 100 on every indexable page.

| Page | Mobile | Desktop | Notes |
|---|---|---|---|
| Shop, 20 pages (new: `/cart`, `/track`) | gates pass on 19; `/cart` 88, then 93 after the fix | gates pass | `/cart` layout shift 0.22 (footer jumped when a short bag replaced the skeleton) → 0 |
| `/admin/products/prd_008` | 88, then 91 and 92 (single runs 88–92) | 100 | **Borderline**; no code change between the runs |
| Admin, the other 8 pages | 92–97 | 100 | |

Not measured: a product page with analytics on (D-046). It needs the real GA4 ID and an accepted cookie banner; without consent nothing from Google loads.
