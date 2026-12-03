# PLAN — PART 2b: MOCK LAYER · HTTP LAYER · SERVICES

All files are planned, not created. Every file ≤ 100 lines (§2.1). Types in `src/app/_types/` (D-007).

## 1. Data source resolver (D-001) — the ONLY mock/real switch

```
src/lib/data-source/
├── resolve-data-source.ts   # import "server-only"; reads env.MOCK_BACKEND (from src/config/env.ts)
│                            # mock → `await import("@/mocks/router")` (single dynamic import)
│                            # real → server HTTP instance (public or private)
├── call-data-source.ts      # (method, path, { query, body, headers, cookies? }) → Result<T>
├── mappers/<domain>/        # backend response → our contract (real branch only, D-074); one file per resource
└── index.ts
```
- Used by: the catch-all route handler `src/app/api/[...path]/route.ts`, dedicated auth handlers, and server services.
- Returns `Result<T> = { ok: true, data, meta? } | { ok: false, error }` (serializable, Part 1 §4).
- Deleting `src/mocks/`: remove the mock branch (≈3 lines) in `resolve-data-source.ts`; nothing else imports `@/mocks`.
  A lint rule (`no-restricted-imports`, ESLint core) blocks `@/mocks` imports everywhere except this file.

`src/config/env.ts` (D-056, D-062): validates with Zod at startup; on `VERCEL_ENV=production` fails if `MOCK_BACKEND=true`
or Upstash vars missing; on any Vercel deployment (`VERCEL_ENV` set) with `MOCK_BACKEND=true` throws a clear
"previews need the real backend" error. Locally (no `VERCEL_ENV`) mocks work, including `npm run build`.

## 2. Mock layer (`src/mocks/`, deletable)

```
src/mocks/
├── router.ts                       # route table: "<METHOD> <path pattern>" → handler (split into router-*.ts if >100 lines)
├── helpers/
│   ├── latency.ts                  # random delay MOCK_LATENCY_MIN_MS..MAX_MS (server env)
│   ├── faults.ts                   # forced errors: MOCK_FAULT_RATE (0–1) + per-request header `x-mock-fault: <code>` (dev only)
│   ├── paginate.ts  filter-products.ts  sort-products.ts  search-products.ts
│   ├── respond.ts                  # builds exact envelope + status codes (02a)
│   ├── session.ts                  # reads/creates `mock_sid` cookie (httpOnly, sameSite=lax, path=/)
│   ├── tokens.ts                   # fake access/refresh tokens + expiry; MOCK_ACCESS_TTL_S (short, to exercise §12 refresh)
│   └── clock.ts                    # server time; optional MOCK_NOW override for countdown testing
├── store/
│   ├── file-store.ts               # read/write `.mock-store/<sid>/<domain>.json` (atomic write: temp file + rename)
│   └── seed.ts                     # creates per-session defaults (empty cart, demo user optional)
├── data/                           # static seed data, one small file per slice (≤100 lines each)
│   ├── categories/ (6 main, ~20 sub)  products/<category>/*.ts (~120, 3 colours × 5 sizes, some sold out / flash sale, D-079)
│   ├── size-guides/  content/  promotions/  delivery-zones.ts  users.ts  gift-cards.ts
│   (images: local files in public/mock/ — royalty-free or generated only, D-079)
└── handlers/                       # one file per endpoint group, ≤100 lines each
    ├── catalog/  content/  cart/  wishlist/  auth/  checkout/  orders/  returns/  account/  gift-cards/  payments/ (Part 4)
```
- **Same contract**: handlers return through `respond.ts`, so status codes, envelope, errors, pagination match 02a exactly.
- **401 simulation**: access tokens expire after `MOCK_ACCESS_TTL_S`; `/auth/refresh` rotates them; `x-mock-fault: TOKEN_EXPIRED` forces it.
- **Stock & reservations**: mock checkout holds stock in the session file with `expiresAt` (D-050); expired holds are released on read.
- **`.gitignore`** gets `.mock-store/`. Mock store is never used on Vercel (D-025, D-062).
- New server-only env vars (all in `.env.example`, empty, one comment each): `MOCK_BACKEND`, `MOCK_LATENCY_MIN_MS`,
  `MOCK_LATENCY_MAX_MS`, `MOCK_FAULT_RATE`, `MOCK_ACCESS_TTL_S`, `MOCK_NOW`, `MOCK_OTP_CODE` (development only, D-078).

## 3. HTTP layer (`src/lib/http/`, §11.4)

| File | Purpose |
|---|---|
| `create-http-client.ts` | factory: baseURL, timeout (proposed 15 s), JSON headers |
| `client-http.ts` | browser instance, baseURL `/api`, interceptors attached |
| `server-public-http.ts` | `server-only`; baseURL `BACKEND_API_URL`; NO cookies (§11.10); for cached reads |
| `server-private-http.ts` | `server-only`; attaches tokens read from cookies by the caller (passed in, never read inside `'use cache'`) |
| `request-interceptor.ts` | adds `x-request-id`, `Accept-Language` from locale, `Idempotency-Key` when given |
| `response-interceptor.ts` | 401 `TOKEN_EXPIRED` → refresh bucket; others → normalizer |
| `normalize-error.ts` | any failure → `AppError { status, code, message, fieldErrors?, requestId?, isNetwork, isCancelled }` |
| `retry-policy.ts` | network/5xx → exponential backoff, max 3 (§12.6); never for 401/403 |
| `refresh/refresh-bucket.ts` | queue of pending requests, FIFO flush, max wait, cancel removal (§12.3–12.4) |
| `refresh/single-flight-refresh.ts` | one shared promise + `isRefreshing` (§12.2) |
| `refresh/cross-tab-lock.ts` | Web Locks API, BroadcastChannel fallback (§12.10) |
| `refresh/session-signals.ts` | sets `session` store status via its outside-React functions (D-020) |
| `to-result.ts` | wraps a call into `Result<T>` |
| `index.ts` | exports |

- **Cancellation**: every service accepts an optional `AbortSignal`; super hooks pass `AbortController.signal` and abort on
  unmount/param change. Axios supports `signal` since v0.22; cancelled requests reject with `CanceledError`
  (https://axios.rest/pages/advanced/cancellation). `normalize-error` marks them `isCancelled` and the bucket drops them.
- Refresh bucket internals and flows: **Part 3**.

## 4. Services (`src/services/<domain>/`, one function per file)

Server-side cached reads (`'use cache'` + `cacheLife` + `cacheTag`, Part 1 §4) are suffixed `-cached`.

| Domain | Files |
|---|---|
| catalog | `get-category-tree-cached.ts`, `get-category-cached.ts`, `list-products-cached.ts` (no searchParams inside; filters passed as args, D-067), `get-product-cached.ts`, `get-product-availability-cached.ts` (~60 s, D-068), `get-related-products-cached.ts`, `get-size-guide-cached.ts` |
| search | `search-products.ts` (dynamic, server hole), `suggest.ts` (client) |
| content | `get-home-cached.ts`, `get-content-page-cached.ts`, `get-active-flash-sales-cached.ts`, `get-server-time.ts`, `get-delivery-zones-cached.ts` |
| cart | `get-cart.ts`, `add-cart-item.ts`, `update-cart-item.ts`, `remove-cart-item.ts`, `apply-coupon.ts`, `remove-coupon.ts`, `merge-cart.ts` |
| wishlist | `get-wishlist.ts`, `add-wishlist-item.ts`, `remove-wishlist-item.ts`, `merge-wishlist.ts` |
| gift-cards | `list-gift-card-products-cached.ts`, `create-gift-card-order.ts` (D-080) |
| auth | `login.ts`, `register.ts`, `logout.ts`, `get-me.ts` (server hole + client), `send-otp.ts`, `verify-otp.ts`, `forgot-password.ts`, `reset-password.ts`, `verify-email.ts`, `resend-verification.ts` |
| checkout | `create-checkout.ts`, `get-checkout.ts`, `set-address.ts`, `get-delivery.ts`, `set-loyalty.ts`, `add-gift-card.ts`, `remove-gift-card.ts`, `set-payment-method.ts`, `place-order.ts` |
| orders | `list-orders.ts`, `get-order.ts`, `track-order.ts` |
| returns | `list-returns.ts`, `create-return.ts`, `get-return.ts` |
| account | `get-profile.ts`, `update-profile.ts`, `list-addresses.ts`, `create-address.ts`, `update-address.ts`, `delete-address.ts`, `get-loyalty.ts`, `get-balance.ts`, `check-gift-card.ts` |
| payments | Part 4 |
| analytics | `track-event.ts`, `page-view.ts`, `consent.ts` (D-046; Part 5) — the only place that touches `gtag`/`fbq` |

Client-side services call `client-http` (`/api/...`); server-side services call `call-data-source` (resolver).
A service never decides mock vs real (D-001).
