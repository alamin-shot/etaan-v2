# PLAN — PART 2: DATA LAYER (index)

Status: **APPROVED (D-085).** Follow-ups A–C answered by D-082–D-084. No code, no installs. Builds on Part 1 (approved) and `docs/DECISIONS.md` up to D-073.

Split for scanning (Markdown is exempt from the 100-line limit, §22):

| File | Covers (Prompt 09, Part 2 items) | Becomes on approval |
|---|---|---|
| `02a-api-contracts.md` | 1. API contracts (all endpoints, envelope, errors, pagination) | `docs/API-CONTRACTS.md` |
| `02b-mock-http-services.md` | 2. Mock layer · 3. HTTP layer · 4. Services | — |
| `02c-stores-hooks-params.md` | 5. Zustand stores (+ `persist` hydration check) · 6. Super hooks · 7. URL-params map | `docs/HOOKS.md`, `docs/STATE.md` |
| `02d-ui-catalogue.md` | 8. Shared UI catalogue | first `src/components/README.md` (created at milestone 1) |

## Key choices (summary)

1. **One response envelope** for every endpoint: `{ data, meta? }` on success, `{ error: { status, code, message, fieldErrors?, requestId } }` on failure; page-based pagination `meta.pagination = { page, pageSize, total, totalPages }`.
2. **Browser path = backend path**: browser calls `/api/<path>`, the BFF forwards to `BACKEND_API_URL/<path>` (§11.2), or to the mock handler for `<path>` (D-001). One route table maps `<method> <path>` → mock handler; the real side needs no table.
3. **Resolver** `src/lib/data-source/` is the only file that reads `MOCK_BACKEND` (via `src/config/env.ts`) and imports the mock router through ONE dynamic `import()`; deleting `src/mocks/` + that branch breaks nothing (D-001).
4. **Mappers** (D-074): `src/lib/data-source/mappers/<domain>/` convert backend responses to our contracts on the real branch only.
5. **Mock store**: JSON files in gitignored `.mock-store/<sessionId>/<domain>.json`, session id in an httpOnly cookie `mock_sid` (D-015, D-025).
5. **Server reads return results, not exceptions** (`{ ok, data } | { ok: false, error }`) because `'use cache'` drops custom error classes (Part 1 §4).
6. **Stores**: `session`, `ui` module-level (D-020); `auth`, `cart`, `wishlist`, `checkout` per-request (user data, §10.7).
7. **Checkout drafts server-side only** (D-075); `persist` stays available for future non-personal drafts with `skipHydration` (02c).
8. **Auth state on first load** comes from a server `<Suspense>` hole that reads cookies and seeds the auth store, so the static shell stays static (Cache Components) and the header has no layout shift.

## Risks

- **Contract drift**: we are defining the API before the backend exists. If the backend team designs differently, the BFF needs adapters → Q1.
- **Mock store on disk** only works where a disk persists (local dev, D-025/D-062); Vercel preview with mocks is blocked by design.
- **Per-request stores + persisted drafts** add a rehydrate step; draft UI must render a neutral state until hydrated.
- **Guest cart merge on login** is a business rule; wrong choice loses items or doubles them → Q3.

## Open questions (Part 2) — ANSWERED by D-074–D-081 (kept for history)

### New questions raised by the answers
A. **"Keyed to the session" (D-075)**: key server checkout drafts to the device/cart session cookie (survives forced token expiry, so §12.8 "drafts intact after re-login" holds) — or to the logged-in user?
B. **Inside Dhaka (D-081)**: which districts count as "inside Dhaka" — Dhaka district only, or also Gazipur / Narayanganj? (Dhaka district also includes areas like Savar and Keraniganj.)
C. **Gift-card purchase (D-080)**: delivered by email, SMS, or both? Can the buyer send it to another person (recipient name/message)? Is purchase part of the normal checkout (with D-054 "no gift card as payment") or a separate one-step checkout?

### Original questions

1. **Contract ownership**: will the future backend be built to match these contracts (we own them), or must the BFF adapt to whatever the backend team designs?
2. **Address/phone in drafts**: §13.6 allows persisting only NON-sensitive drafts. Is a checkout address + phone "non-sensitive" (persist in `sessionStorage`), or must checkout drafts live only on the server (checkout session, D-050)?
3. **Guest cart → login merge**: when a guest with a cart logs into an account that already has a cart: sum quantities (capped by stock), keep the account cart, or keep the guest cart?
4. **Guest wishlist**: allowed for guests (server mock session, merged on login), or wishlist requires login?
5. **Mock OTP in development**: fixed code from a server env var (e.g. `MOCK_OTP_CODE`), or another approach? (No `console.log` allowed, §14.5.)
6. **Mock catalogue size and images**: how many categories/products/variants to seed, and placeholder images as local files in `public/` (no remote host) or a remote placeholder service (needs a strict `remotePatterns` entry, §5.4)?
7. **Buying gift cards**: D-054 defines gift cards, but no route to *buy* one exists in the route map. Add a `/gift-cards` purchase page (and contracts), or out of scope for v1?
8. **Address data**: should the address form use a fixed list of Bangladesh divisions/districts/areas (from config/mock now, backend later), or free-text with only the D-048 zone choice (inside/outside Dhaka)?
