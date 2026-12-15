# Milestone 3: data layer — PLAN (APPROVED 2026-12-06, D-213; BUILT 2026-12-06, D-214)
> **D-238 (2026-12-16): English-only store.** Routes live in `src/app/(shop)/` with no language prefix; Bangla is removed. This plan is updated to match; the original bilingual reasoning is kept in DECISIONS (D-031, D-066, D-071, marked superseded).

Scope (plan 05 §6.3, D-208): finish the mock layer and the HTTP layer, add the catalog and content mocks with images,
the same-origin `/api` proxy, every cached read service the catalog pages (M4) need, and connect the footer newsletter.
Builds on the M2 slice (resolver, `call-data-source`, navigation mock, `getNavigationCached`, D-011 pattern).
Not in M3: auth, cookies, refresh bucket, cart, wishlist, checkout (M5, M6, M8). No new packages (see §5).

## 1. Batches (each: code → tests → checklist → docs)

| # | Batch | What |
|---|---|---|
| 1 | Contract types | `src/types/api/{catalog,search,content,promotions,newsletter,pagination}.ts` from `API-CONTRACTS.md` (ProductCard, ProductDetail, CategoryTree, Facets, availability, size guide, home sections D-139, content page blocks, flash sale, delivery zones, `/time`). Money `{ amount (poisha), currency: "BDT" }`. Contract Zod schemas in `src/validations/api/` (used by tests and, Q6, by the real branch). |
| 2 | Mock helpers | `src/mocks/helpers/`: `latency.ts`, `faults.ts` (`x-mock-fault` header in development only), `paginate.ts`, `filter-products.ts`, `sort-products.ts`, `search-products.ts`, `clock.ts` (`MOCK_NOW`). New server env vars (all in `env-schema.ts` + `.env.example`): `MOCK_LATENCY_MIN_MS`, `MOCK_LATENCY_MAX_MS`, `MOCK_FAULT_RATE`, `MOCK_NOW`. Router gains path patterns (`/catalog/products/:slug`). |
| 3 | Catalog mock data | Categories (Q1), ~120 products × 3 colours × 5 sizes, some sold out, some on flash sale (D-079), split into many small files (`src/mocks/data/catalog/products/<category>/*.ts`), English text (D-238). Size guides. Images: Q2. |
| 4 | Catalog + search handlers | `GET /catalog/categories`, `/catalog/categories/{path}`, `/catalog/products` (filters, sort, page-based pagination, max 48), `/catalog/products/{slug}`, `/availability`, `/related`, `/catalog/size-guides/{id}`, `/search`, `/search/suggest`. Exact envelopes, status codes and errors (`respond.ts`). |
| 5 | Content handlers | `/content/home` (fixed section types, D-139), `/content/pages/{slug}`, `/promotions/flash-sales/active`, `/time`, `/delivery/zones`; announcement stays in `/content/navigation`. |
| 6 | Server services | `src/services/{catalog,content,search}/*-cached.ts`, one function per file, the M2 pattern: `'use cache'`, `cacheLife` (catalog/content `hours`; price and stock `availability` ~60 s, D-068; failures `seconds`), `cacheTag` from the Part 7 §9 tag map (Q4). Search results: not cached (dynamic hole, D-067). |
| 7 | `/api` proxy + client HTTP | `src/app/api/[...path]/route.ts`: one catch-all handler; allowlist of public read endpoints + `POST /newsletter/subscribe` for M3 (everything else 404 until its milestone); origin check on state-changing methods (Part 3); forwards through `call-data-source` → same envelope to the browser. `src/lib/http/`: `client-http.ts` (baseURL `/api`), `request-interceptor.ts` (`x-request-id`), `response-interceptor.ts` (→ normalizer; the 401 → bucket path is added in M5), `retry-policy.ts` (network/5xx, backoff, max 3, never 401/403), `to-result.ts`. Cancellation via `AbortSignal`. |
| 8 | Rate limit | `src/lib/rate-limit/`: one interface, Upstash or no-op chosen by Upstash env presence (D-056; packages already installed, D-047). Used by the newsletter handler (5/h per IP, 1/day per email, D-145). Production without Upstash vars fails at startup (already in the D-062 plan; added to `env-schema.ts` now). |
| 9 | Newsletter | `POST /newsletter/subscribe` mock + route (Zod again on the server, §7.4), `services/newsletter/subscribe.ts` (client), `useNewsletterForm` gets the submit, loading and result states; the button is enabled. Copy: Q8. |
| 10 | Cache refresh route | `src/app/api/revalidate/route.ts` (D-153): HMAC with `REVALIDATE_SECRET`, timestamp ±5 min, rate-limited, body `{ tags[] }` → `revalidateTag`. Q5. |
| — | **Stop** | Full checks, `npm audit`, docs; report with the mock/real data-flow walk-through and what the backend must match. |

## 2. Rendering, client leaves, state

- Nothing new is rendered in M3 except the newsletter states; pages come in M4. No new `"use client"` files (the
  newsletter form is already a client leaf).
- Stores: none new. URL params: none new (listing params are M4).
- Data flow: server component → `*-cached` service → `call-data-source` → resolver → mock router | real backend
  (+ mapper, Q6). Browser: super hook → service → `client-http` → `/api/...` → catch-all handler → `call-data-source`.
  The browser never learns which one answered.

## 3. Tests

Unit (test-first for pure logic): paginate, filter, sort, search, retry policy, normalizer, origin check, rate-limit
selection, HMAC check, contract schemas against every mock response. E2E: `/api` returns the contract shapes and
statuses (200, 404, 422), unknown `/api` paths 404, cross-origin POST rejected, newsletter success / invalid / rate
limited, `/api/revalidate` rejects a bad signature. Build with `MOCK_BACKEND=true` locally still works.

## 4. Things I will verify while building

- Route handler conventions in next 16.4.6 (`params` is async, Node runtime, no caching of `POST`) from the bundled docs.
- `revalidateTag(tag, profile)` signature (D-153 notes `{ expire: 0 }` and `'max'`) from the bundled docs.
- Axios `AbortSignal` support (planned in Part 2b, from the axios docs).
- D-069 (Vercel `'use cache'` behaviour) needs a deployment: Q7.

## 5. Packages

None new. Upstash packages are already installed (D-047). Image generation (Q2 option b) would use `sharp`, which is
already in `node_modules` as Next's optional dependency **(to verify)**; if it is not usable, I will ask before anything else.

## 6. Questions (one batch)

1. **Categories vs audiences.** D-079 says "6 main categories, ~20 sub-categories", but the shop is organised by 3
   audiences (Men / Women / Juniors, D-135) with category columns under each (the M2 menu). Recommendation: 3 audiences
   × 2 main groups each (e.g. Men: Tops, Bottoms) = 6 main categories, ~20 sub-categories in total, matching the menu
   links. Or tell me the list you want.
2. **Product images (D-079: royalty-free or generated, never the reference site).** (a) You provide royalty-free photos;
   (b) recommended: I generate simple flat placeholder images (garment silhouette per product type, in each colour,
   WebP, 4:5, two per colour) with a small script in `scripts/`; (c) no images in M3, plain colour blocks until later.
3. **Mock store timing.** The per-session file store (`.mock-store/<sid>`, `mock_sid` cookie) is first needed by cart,
   wishlist and auth. Recommendation: build it in M5 with auth; M3 mocks are read-only (newsletter keeps "already
   subscribed" in memory only, reset on restart). Or build it now?
4. **Cache tag names.** Part 7 §9 names the menu tag `nav` (and `announcement`), but my M2 service uses `navigation`. Recommendation: switch to the §9 names (`nav`, `announcement`) in batch 6
   so admin invalidation matches. OK?
5. **`/api/revalidate` now (batch 10)?** It is only useful once a backend exists. Recommendation: build it in M3 (small,
   tested with a signed test request), or postpone it to admin A2?
6. **Real-branch mappers (D-074).** No backend exists, so its response shapes are unknown. Recommendation: in M3 the
   real branch validates every backend response against our contract Zod schemas (mismatch → `INTERNAL` error, logged
   without data) with identity mappers; real mappers are written when the backend's shapes are known. OK?
7. **D-069 Vercel check.** Hosting is still undecided (D-012 open). Is there a Vercel project I can test a preview on
   in M3 (with `MOCK_BACKEND=false` and a stub backend), or do we keep D-069 open until hosting is chosen?
8. **Newsletter copy.** Proposed English: success "Thanks! You're on the list.";
   already subscribed (shown as success, no enumeration) same text; rate limited "Too many tries. Please try again
   later."; network/server error "Something went wrong. Please try again." Shown inline under the field, announced to
   screen readers. Approve or change.
