# Plan 19 — Admin moves to `<domain>/admin` + the two L3 fixes (APPROVED and BUILT, D-269–D-271)

Date: 2026-12-19. Supersedes D-147 and the host parts of D-185, D-250, D-254 (logged as D-269; the old rows stay, marked superseded). User answers: Q1 yes, Q2 option A, Q3 yes (Chrome accepts `__Secure-` on localhost, e2e), Q4 yes (built as a meta-refresh page from the proxy, no script), Q5 yes. Added: 2FA re-ask + separate browser profile note, post-launch (D-271). No backend contract changes: the BFF still calls the same `/admin/*` backend paths.

## 0. Order of work
1. **Fix A** (bailout for new items) and **Fix B** (404 → 308 at once): small and independent of the move; done first so the refactor's full e2e covers them.
2. **Admin move**: one refactor batch, every check.
3. **L4** after review.

## 1. Fix A — new products and categories get a fast cached page, no bailout error
Cause (Next 16.4.6 docs, "ISR with Cache Components" and "dynamic-routes § With Cache Components"): `/p/[slug]` and `/c/[...slug]` `await params` at the top of the page. For a slug that `generateStaticParams` did not list, `params` is runtime data, so the prerender bails out (NEXT_STATIC_GEN_BAILOUT) and the page renders blocking.
Fix (the documented pattern, needs `partialPrefetching: true`, which we have):
- `page.tsx` stops awaiting `params`. It passes the promise into the view, which awaits it **inside `<Suspense>`**. Header, footer and the page frame stay in the static shell; the product/category content streams in the same HTML response.
- Listed slugs: still fully prerendered at build (content in the static HTML, as today).
- New slugs: the first visit gets the prebuilt App Shell at once, with the content streamed into the same HTML. Next.js then stores the full page, so later visits are fully static.
- `generateMetadata` keeps reading params: with the content deferred, metadata streams with it (docs: generate-metadata § With Cache Components).
- The fallback is the existing skeleton for that page (no new loader).
- Test (prod e2e, isolated data server): create a product and a category after the build → first visit 200; the HTML has the name and `<title>`; the server log has no `NEXT_STATIC_GEN_BAILOUT` for either route. Playwright's web-server output is captured to a file and checked.

## 2. Fix B — the old address answers 308 at once after a web-address change
The proxy remembers "this address exists" for 60 s in its own memory (D-219). On Vercel the proxy and our API handlers run as separate instances, so a save in the admin **cannot clear another instance's memory**. Options (Q2):
- **A (recommended): drop the 60 s memory.** Every `/p/*` and `/c/*` request asks `/api/catalog-exists`, which reads the cached product index or category tree (these expire at once on every change). Always correct on every instance. Cost: one extra cached lookup per product/category page view (today it's one per minute per address per instance).
- B: clear the memory on the instance that saved, and keep it elsewhere. Works locally; on Vercel other instances can still 404 for up to 60 s (doesn't meet "at once").
- C: a shared "addresses changed at" stamp in Upstash, which every proxy instance checks (one Redis read per product/category request). Correct, but adds a Redis dependency to every page view.
- Test (unit + e2e): visit an address (so it's remembered) → change its slug in the admin → the old address answers 308 at once, the new one 200. Covers products and categories.

## 3. Admin move — routes
| Before (admin host) | After |
|---|---|
| `admin.<domain>/` (overview) | `<domain>/admin` |
| `/login`, `/login/2fa` | `/admin/login`, `/admin/login/2fa` |
| `/products`, `/products/new`, `/products/{id}` | `/admin/products…` |
| `/categories…`, `/403` | `/admin/categories…`, `/admin/403` |
| BFF `/api/admin/*` | **`/admin/api/*`** |
| admin host `robots.txt` | gone (shop `robots.txt` gets `Disallow: /admin`) |

- `src/app/admin/` keeps its own root layout (already separate from `(shop)`; going between them is a full page load, so no shop code or state comes along). Handlers move from `src/app/api/admin/**` to `src/app/admin/api/**`.
- Links and redirects use the real `/admin/...` paths. The "staff URL without /admin" mapping and the proxy rewrite are removed. `x-admin-path` stays: the console layout still needs the path for `returnTo`.
- Removed: `ADMIN_HOST`, `src/config/hosts.ts`, host checks in `proxy.ts` and `next.config.ts`, `src/app/admin/robots.txt`, `admin.localhost` everywhere. `SHOP_HOST` stays (OAuth redirect allowlist).
- Proxy order: `/admin` or `/admin/*` → admin branch (IP allowlist D-171 → `/admin/api/*` passes to its handlers (same-origin + permission checks there) → unknown admin page = admin 404 → sign-in gate → 403 page). The shop branch never sees `/admin` (no catalogue lookups, no customer auth gate).
- Reserved name: `admin` is already reserved by the route-name clash test (it's a folder in `src/app`). Category paths live under `/c/` and can't clash, but the category and content-page slug checks will also refuse `admin`.

## 4. Admin move — cookies
- Names `__Secure-adm_at`, `__Secure-adm_rt`, `__Secure-adm_sx`, `__Secure-adm_2fa`; all `Path=/admin`, `Secure`, `SameSite=Strict`; `HttpOnly` on all except `adm_sx` (Q1). No Domain attribute, so the cookies are host-only.
- The browser sends them only to `/admin` and `/admin/*`. Shop pages and `/api/*` never receive them.
- Customer cookies don't change (Path=/).
- Local dev: Chrome and Firefox accept `Secure` cookies on `http://localhost`, so `ADMIN_DEV_COOKIES` and the plain names can go (Q3). If any e2e browser refuses them, the flag stays, still local-only.
- Sessions stay separate: different cookie names, different BFF, different backend tokens.

## 5. Admin move — isolation on the shared domain
- **Scripts:** analytics, Meta Pixel and every third-party script load only from the `(shop)` layout. The admin layout loads none. Same-origin BotID on admin sign-in stays (D-215).
- **CSP by path** in `next.config.ts` `headers()`: the shop CSP on every path except `/admin` and `/admin/*`; the admin CSP (`'self'` only, plus `MEDIA_UPLOAD_ORIGIN` for photo uploads) on `/admin` and `/admin/:path*`. Both also send `X-Robots-Tag: noindex, nofollow` and `Cache-Control: no-store` on the admin paths. The negative-lookahead `source` pattern will be checked against the 16.4.6 `headers` docs before use.
- **Admin API:** same-origin check (already in `guardStateChange`), SameSite=Strict cookies, and a server-side permission check on every request (already `assertStaff`).
- **Never cached or indexed:** `no-store` and `noindex` on `/admin/*`; `Disallow: /admin` in `robots.txt`. Sitemap and llms.txt are built from the catalogue and content only; a test asserts that neither contains `/admin`.
- **IP allowlist (D-171):** applies to `/admin` and `/admin/*`, API included.

## 6. Tests
- Every admin e2e moves to `/admin/...` paths; `adminUrl()` and the admin.localhost base URL are removed.
- New `admin-isolation.spec.ts`:
  - admin cookies are not sent to `/` or `/p/*` (checked on the request);
  - shop pages load no admin JavaScript (no script chunk contains an admin-only string);
  - `/admin` sends the strict CSP, `noindex` and `no-store`, and no analytics or third-party script tags;
  - `admin.localhost` paths and `/api/admin/*` answer 404.
- Unit: cookie names and options, proxy routing, robots / sitemap / llms without `/admin`.
- Then every check: typecheck, lint, unit, build, full e2e, Lighthouse.

## 7. Vercel and env (for you)
- Remove the `ADMIN_HOST` env var (Preview and Production).
- Remove the `etaan-admin-demo.vercel.app` domain. The admin demo becomes https://etaan-shop-demo.vercel.app/admin.
- `.env.local`: I'll delete `ADMIN_HOST` (and `ADMIN_DEV_COOKIES` if Q3 is yes) and change nothing else.
- Docs to update: CLAUDE.md (admin mentions), PROJECT, ARCHITECTURE, FILE-MAP, API-CONTRACTS, STATE, PROGRESS, plans 07/16/17/18, the backend checklist ("the admin URL changes no backend contract") and the demo accounts section.

## 8. Remaining shared-origin risks (plain words)
1. **Shop scripts share the admin's origin.** Any script on a shop page (including Google Analytics or Meta Pixel, if they were ever compromised) runs on the same site as the admin. If a staff member is signed in and opens the shop in the same browser, such a script could call `/admin/api/*` with their cookies. Cookie paths and SameSite don't stop same-site requests. Mitigations: the shop CSP limits which hosts can run scripts; staff should use a separate browser profile for the admin; later, ask for the password or code again before dangerous actions (staff, refunds).
2. **Shared browser storage.** localStorage, sessionStorage and IndexedDB are shared between shop and admin. Rule: the admin never stores anything sensitive there (today it stores only the theme).
3. **Customer cookies reach `/admin` requests** (Path=/). The admin ignores them; rule: never log cookies.
4. **Service workers.** A future service worker registered at `/` would also control `/admin`. Rule: never add one without excluding `/admin`.
5. **One domain, one blast radius.** An attack or outage on the shop domain (DNS, certificate, WAF, rate limits) also hits the admin, and the other way round.
6. **The address is easy to guess.** `/admin` is the first thing bots try. Protection is the IP allowlist (when set), 2FA, rate limits and generic errors, not secrecy.
7. **SameSite=Strict on links from outside.** Opening an admin link from email or chat doesn't send the cookies on that first request, so staff see the sign-in page once (Q4).
8. **One deployment.** Shop and admin deploy together; a bad admin change can break the shop build (already true today).

## 9. Questions (recommendations first)
1. **`adm_sx` stamp:** keep it JS-readable? It holds only the access-token expiry time and drives the refresh/idle timer, like the shop's `sx`. **Recommended: yes.** The alternative is HttpOnly plus a `/admin/api/session` call.
2. **Fix B approach:** **A (recommended)**, B or C (§2).
3. **Drop `ADMIN_DEV_COOKIES`** and use `__Secure-` names on localhost too? **Recommended: yes**, if the e2e browsers accept them.
4. **Links from outside under Strict cookies:** **Recommended:** when the sign-in page gets a navigation with no admin cookies, it makes one same-site reload (a tiny client step, once), so a signed-in staff member goes straight to the page. Otherwise staff see the sign-in page and must click again.
5. **Order:** **Recommended: Fix A → Fix B → admin move (one batch) → stop for review → L4.** Or move first.
