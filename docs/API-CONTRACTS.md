# API CONTRACTS

Source of truth for mock and real backend (D-001, D-074). Approved with Plan Part 2 (D-085). Mock status per endpoint: **pending** for all, except **`GET /content/navigation` — done (M2, D-208)**: `src/mocks/handlers/content/get-navigation.ts` (no `locale` since D-238); `collectionTiles` empty until mock images exist (D-079).

Proposed contract for BOTH the mock and the real backend (D-001, §11.7). Types will live in `src/types/api/<domain>.ts`.
Browser path = `/api` + path below. Backend path = `BACKEND_API_URL` + path below. Money is always `{ amount: integer poisha, currency: "BDT" }` (D-029).
**English only (D-238) — changed, pending backend agreement:** every text field is a plain English string. No `?locale=` query param on any read, no `locale` in request bodies, no `Accept-Language` header. (Supersedes the `{ en, bn }` / `?locale=` proposal of D-066.)

## Conventions

- Success: `200/201` → `{ data, meta? }`. No-content actions → `204`.
- Pagination (page-based): request `?page=1&pageSize=24` (max 48); `meta.pagination = { page, pageSize, total, totalPages }`.
- Error: `{ error: { status, code, message, fieldErrors?: { [field]: code[] }, requestId } }`.
  `message` is a safe default text; the UI shows translated text by `code` (D-066 dictionaries).
- Standard codes: `VALIDATION_FAILED` 422, `UNAUTHENTICATED` 401, `TOKEN_EXPIRED` 401, `FORBIDDEN` 403, `NOT_FOUND` 404,
  `CONFLICT` 409, `OUT_OF_STOCK` 409, `PRICE_CHANGED` 409, `RESERVATION_EXPIRED` 410, `RATE_LIMITED` 429, `INTERNAL` 500, `UNAVAILABLE` 503.
- Client-only code (never sent by a server): `NOT_REPLAYED` — a write without an `Idempotency-Key` hit an expired session; the session is renewed but the write is not repeated (§12.12, D-235).
- Auth: httpOnly cookies only (§12.1); no tokens in bodies the browser can read (§11.9). Auth column: P = public, U = signed-in user, G = guest or user.
- State-changing requests: same-origin + origin check (Part 3); payment/order creation carries `Idempotency-Key` header (§18.8).
- Rate-limited (D-047): marked **RL**.

## Catalog (P, cacheable — Part 1 §4)

| Method | Path | Request | Response `data` | Errors |
|---|---|---|---|---|
| GET | `/catalog/categories` | — **(changed, pending backend agreement, D-238)** | category tree `[{ id, slug, path[], name, children[], image? }]` | — |
| GET | `/catalog/categories/{path...}` | — **(changed, pending backend agreement, D-238)** | `{ category, breadcrumbs[], facets }` facets = available sizes, colours, price range | NOT_FOUND |
| GET | `/catalog/products` | `category, sort (relevance\|newest\|price_asc\|price_desc), page, pageSize, size[], colour[], priceMin, priceMax, inStock, flashSale? (sale id, D-219)` **(changed, pending backend agreement, D-238)** | `ProductCard[]` + pagination | VALIDATION_FAILED · also called from the browser through `/api` by Load more (`services/catalog/list-products.ts`, M4, done) |
| GET | `/catalog/product-index` | — (server only, not on `/api`) | `[{ slug, updatedAt }]` every published product (D-219; mock done) | — |
| GET | `/catalog/products/{slug}` | — **(changed, pending backend agreement, D-238)** | `ProductDetail` (descriptions, images, colours, sizes, SKUs, sizeGuideId, categoryPaths[]) | NOT_FOUND |
| GET | `/catalog/products/{slug}/availability` | — | `[{ skuId, price, compareAtPrice?, flashSaleId?, stock: { status: in_stock\|low\|out, qty? } }]` (~60 s cache, D-068) | NOT_FOUND |
| GET | `/catalog/products/{slug}/related` | — **(changed, pending backend agreement, D-238)** | `ProductCard[]` (max 12) | NOT_FOUND |
| GET | `/catalog/size-guides/{id}` | — **(changed, pending backend agreement, D-238)** | `{ id, title, diagram: top\|bottom, measurements[{ point, label, howTo }], sizes[{ code, label, cm[] }] }` — `cm` in the order of `measurements`; inches are calculated by us (D-033, D-221) | NOT_FOUND |
| GET | `/search` | `q, sort, page, pageSize, filters…` **(changed, pending backend agreement, D-238)** | `ProductCard[]` + pagination + facets | VALIDATION_FAILED |
| GET | `/search/suggest` | `q` (min 2 chars) **(changed, pending backend agreement, D-238)** | `{ products[≤6] (id, slug, name, image, price, compareAtPrice?), categories[≤5] (name, href, parentName?) }` (D-221) | RATE_LIMITED |

`ProductCard = { id, slug, name, image, price, compareAtPrice?, badges[], colours[{ code, swatch }], availability }`.

## Content & promotions (P)

| Method | Path | Request | Response `data` |
|---|---|---|---|
| GET | `/content/home` | — **(changed, pending backend agreement, D-238)** | `{ hero[], featuredCategories[], sections[] }` |
| GET | `/content/pages/{slug}` | — **(changed, pending backend agreement, D-238)** | `{ title, body (structured blocks, no raw HTML), faq?[] , updatedAt }` |
| GET | `/promotions/flash-sales/active` | — **(changed, pending backend agreement, D-238)** | `[{ id, title, startsAt, endsAt, productIds[], href }]` (`href` = sale collection, D-219) |
| GET | `/time` | — | `{ now: ISO string }` server time for countdowns (D-034) |
| GET | `/delivery/zones` | — **(changed, pending backend agreement, D-238)** | `[{ id: inside_dhaka\|outside_dhaka, fee, etaDays: { min, max } }]` + `freeShippingThreshold` (D-048) |

Own route (no backend call of its own): `GET /api/catalog-exists/{c|p}/{path}` → 204 exists, 404 missing, 503 unknown; used by `proxy.ts` (D-219).

## Cart (G, never cached)

| Method | Path | Request | Response `data` | Errors |
|---|---|---|---|---|
| GET | `/cart` | — | `Cart` | — |
| POST | `/cart/items` | `{ skuId, qty }` | `Cart` | OUT_OF_STOCK, NOT_FOUND, VALIDATION_FAILED |
| PATCH | `/cart/items/{lineId}` | `{ qty }` | `Cart` | OUT_OF_STOCK, NOT_FOUND |
| DELETE | `/cart/items/{lineId}` | — | `Cart` | NOT_FOUND |
| POST | `/cart/coupon` **RL** | `{ code }` | `Cart` | VALIDATION_FAILED (`COUPON_INVALID`, `COUPON_EXCLUDES_SALE`, `COUPON_MIN_NOT_MET`) |
| DELETE | `/cart/coupon` | — | `Cart` | — |
| POST | `/cart/merge` | — (guest session → user, on login) | `Cart` + `warnings[{ code: QTY_REDUCED, lineId, requested, applied }]` (D-076) | UNAUTHENTICATED |

`Cart = { id, lines[{ lineId, skuId, product, colour, size, qty, unitPrice, lineTotal, stockStatus, priceChanged? }], coupon?, pricing: PricingBreakdown, warnings[] }`.
`PricingBreakdown` = items subtotal → coupon discount → (points, delivery, gift card only in checkout) → total (D-051; full engine in Part 4).

## Wishlist (G or U — guests allowed, server-side, D-077)

| Method | Path | Request | Response `data` |
|---|---|---|---|
| GET | `/wishlist` | — | `{ items[{ productId, addedAt, product: ProductCard }] }` |
| POST | `/wishlist/items` | `{ productId }` | same |
| DELETE | `/wishlist/items/{productId}` | — | same |
| POST | `/wishlist/merge` | — (on login) | same |

## Auth (details and flows in Part 3)

| Method | Path | Notes |
|---|---|---|
| POST | `/auth/login` **RL** | `{ email \| phone, password, remember? }` (exactly one of email/phone; remember default true, D-228) → sets cookies, `data: { user }` |
| POST | `/auth/register` **RL** | `{ firstName, lastName, email \| phone, password, acceptTerms: true }` (exactly one of email/phone) → always 204, never signed in **(changed, pending backend agreement, D-237, D-239)** |
| POST | `/auth/logout` | `{ reason: user\|expired }` (D-020: drafts kept when `expired`) → 204 |
| POST | `/auth/refresh` | cookie only → 204 / 401 |
| GET | `/auth/me` | `data: { user \| null, session: { expiresAt } }` |
| POST | `/auth/otp/send` **RL** | `{ phone, purpose: login\|register\|cod\|verify }` → `{ resendAfter }` (browser: login, register only) |
| POST | `/auth/otp/verify` **RL** | `{ phone, code, purpose, remember? }`: login → `{ user }` + cookies (unknown phone = new account, D-091); register → 204, no sign-in (D-237) · 422 `OTP_INCORRECT`, 422 `OTP_INVALIDATED` (5 wrong tries or no code) |
| POST | `/auth/password/forgot` **RL** | `{ email }` → always 204 (no enumeration, §12.13) |
| POST | `/auth/password/reset` **RL** | `{ token, password }` → 204; ends every sign-in, marks the email confirmed · 400 `TOKEN_INVALID` (used/expired link), 422 `PASSWORD_TOO_COMMON` |

**Password policy (D-092, D-094) — backend MUST enforce the same:** length 8–128, no forced symbols, reject passwords in the common-password list (SecLists `10k-most-common.txt`, case-insensitive) on register, reset and change → `422 VALIDATION_FAILED` with `fieldErrors.password = ["PASSWORD_TOO_COMMON"]`. OTP: code invalidated after 5 wrong attempts → `OTP_INVALIDATED` (D-090). Refresh TTL 30 d with remember-me, else session cookie (D-088).

| POST | `/auth/email/verify` · `/auth/email/resend` **RL** | `{ token }` → 204 / 400 `TOKEN_INVALID` · `{ email }` → always 204 **(changed, pending backend agreement, D-237)** |
| GET | `/auth/oauth/{google\|facebook}/start` · `/callback` | redirect flow through BFF (D-032) |

## Checkout (G; reservation D-050; steps D-035)

| Method | Path | Request | Response `data` | Errors |
|---|---|---|---|---|
| POST | `/checkout/sessions` | — (from current cart) | `{ checkoutId, expiresAt, steps }` reserves stock 15 min | OUT_OF_STOCK, CONFLICT (empty cart) |
| GET | `/checkout/{id}` | — | `CheckoutSession` (address, delivery, loyalty, giftCards, pricing, expiresAt) | NOT_FOUND, RESERVATION_EXPIRED |
| PUT | `/checkout/{id}/address` | `Address = { name, phone, divisionCode, districtCode, area, street }` (+ contact email for guests); server derives zone (D-081); stored server-side only (D-075) | `CheckoutSession` | VALIDATION_FAILED |
| GET | `/checkout/{id}/delivery` | — | `{ zone (derived from district, D-081), fee, etaDays }` | VALIDATION_FAILED (no address yet) |
| PUT | `/checkout/{id}/loyalty` | `{ points }` (D-052, D-058) | `CheckoutSession` | `POINTS_INSUFFICIENT`, `POINTS_LIMIT` |
| POST/DELETE | `/checkout/{id}/gift-cards` **RL** | `{ code }` / `{ code }` | `CheckoutSession` | `GIFT_CARD_INVALID`, `GIFT_CARD_EXPIRED` |
| PUT | `/checkout/{id}/payment-method` | `{ method: sslcommerz\|bkash\|nagad\|cod }` | `CheckoutSession` | `COD_LIMIT` (D-049), `COD_OTP_REQUIRED` |
| POST | `/checkout/{id}/place-order` **RL** | header `Idempotency-Key` | `{ orderId, next: { type: redirect\|cod_confirmed, url? } }` | PRICE_CHANGED, OUT_OF_STOCK, RESERVATION_EXPIRED |

Payment initiation, IPN/webhooks, verification and refunds: **Part 4**.

## Orders, tracking, returns

| Method | Path | Auth | Request | Response `data` |
|---|---|---|---|---|
| GET | `/orders` | U | `page, pageSize` | `OrderSummary[]` + pagination |
| GET | `/orders/{id}` | U / G (order token cookie) | — | `Order` (lines, pricing, payment, status, timeline) |
| POST | `/orders/track` **RL** | P | `{ orderNumber, phoneOrEmail }` | `{ status, timeline[] }` (D-032 guest tracking) |
| GET | `/returns` | U | `page` | `ReturnRequest[]` |
| POST | `/returns` | U | `{ orderId, items[{ lineId, qty, reason }], resolution: refund\|exchange\|store_credit, refundAccount?: { method: bkash\|nagad, number } }` (D-053) | `ReturnRequest` |
| GET | `/returns/{id}` | U | — | `ReturnRequest` (incl. refund split D-064) |

## Account (U)

| Method | Path | Request | Response `data` |
|---|---|---|---|
| GET/PATCH | `/account/profile` | `{ name, email?, phone? }` | `User` |
| GET/POST | `/account/addresses` | `Address` | `Address[]` |
| PATCH/DELETE | `/account/addresses/{id}` | `Address` | `Address[]` |
| GET | `/account/loyalty` | `page` | `{ balance, usable, pending, expiringSoon[], history[] }` (D-052, D-063) |
| GET | `/account/balance` | — | `{ total, entries[{ source: gift_card\|store_credit, amount, expiresAt }] }` (D-060) |
| POST | `/gift-cards/check` **RL** | `{ code }` | `{ balance, expiresAt }` |

## Gift cards (D-054, D-080, D-084)

| Method | Path | Auth | Request | Response `data` | Errors |
|---|---|---|---|---|---|
| GET | `/gift-cards/products` | P | — **(changed, pending backend agreement, D-238)** | `[{ denomination }]` ৳500 / 1,000 / 2,000 / 5,000 | — |
| POST | `/gift-cards/orders` **RL** | G | header `Idempotency-Key`; `{ denomination, buyer: { name, email }, recipient?: { name, email, message (≤ 200 chars) }, paymentMethod: sslcommerz\|bkash\|nagad }` — no coupon, no points, no gift card, no COD, no shipping | `{ orderId, next: { type: redirect, url } }` | VALIDATION_FAILED, `PAYMENT_METHOD_NOT_ALLOWED` |
| GET | `/gift-cards/orders/{id}` | G (order token cookie) | — | `{ status, deliveredAt?, recipientEmailMasked }` | NOT_FOUND |

Delivery: email only (SMS later). Payment flow: Part 4.

## Audit changes (D-135–D-142) — APPROVED, override rows above where they differ

- **Catalog facets** (`/catalog/categories/{path}` and `/search`): `facets = { size[], colour[], price{min,max}, fit[], productType[], season[] }`. Each value is `{ code, label, count }` (D-137).
- **`GET /catalog/products` and `/search`:**
  - new query params: `fit[]`, `productType[]`, `season[]`;
  - `sort` adds `best_selling` and `name_asc`.
- **`ProductCard`** adds `fitLabel?` (a plain string, for example `"Slim fit"`; D-238).
- **`ProductDetail`** adds:
  - `modelInfo? { sizeWorn, heightCm }`
  - `season?`
  - `fit?`
- **`GET /content/navigation`** (P, cached; mock done M2; hrefs are site paths like `/c/men/shirts`, used as they are, D-238) returns `{ audiences[{ id: men|women|juniors, label, href (/c/<id>), groups[] (Juniors age groups), columns[{ title, links[] }], saleLinks[], collectionTiles[{ title, image, href }] }], announcement: { messages[], href? } }` (D-139).
- **`GET /content/home`:** `sections[]` is a union, keyed by `type`:
  - `heroBanner { desktopImage, mobileImage, alt, href }`
  - `tileGrid { title, tiles[] }`
  - `tabbedRail { title, tabs[{ label, productIds[] | query }] }`
  - `productRail { title, query, viewAllHref }`
  - `promoBanner { desktopImage, mobileImage, href }`
- **Audience landing (D-135):** `GET /catalog/categories/{men|women|juniors}` adds an optional `content.sections[]`, using the same union as home.
- **`GET /cart/recommendations`** (G, not cached, ≤ 12 `ProductCard`): called only after the drawer opens (D-138).
- **`POST /newsletter/subscribe`** **RL**, BotID Basic:
  - request `{ email }`, response 204 **(changed, pending backend agreement, D-238)**;
  - the backend sends double opt-in;
  - the response is the same whether or not the email exists (no enumeration).
- **`POST /auth/register`:**
  - request becomes `{ firstName, lastName, email?, phone?, password, acceptTerms: true }`;
  - `acceptTerms` must be `true`, otherwise `422 TERMS_NOT_ACCEPTED`;
  - the server stores `acceptedTermsAt`;
  - `User` gets `firstName` and `lastName` (`name` is derived) (D-141).
- **`GET /catalog/size-guides`** (P, cached): the list for the indexable `/size-guide` page (D-140).
- **`/search` + `/search/suggest`:** our proxy allows 60 requests/min per IP for both together (429 + `Retry-After`, D-221).
- **Shop-wide collections (D-221):** a collection without a parent (`sale`) covers every audience and is a top-level entry of `GET /catalog/categories`, after the audiences.
- **Content blocks** get a stable `anchorId` (D-142).
- **404 rail:** reuses `GET /catalog/products?sort=best_selling&pageSize=8` (cached). No new endpoint.

## Admin (Part 7)
Planned only; see `docs/plan/07-admin-dashboard.md` §13–§16 (D-147–D-169). Written in detail at milestone 7.

## Back-in-stock (D-170) — mock: pending
- `POST /api/stock-alerts` — body `{ skuId: string, email?: string }` (email required for guests, ignored when logged in; Zod). Rate limit per D-047 (IP + email + global), BotID Basic, origin check. Response `202 { ok: true }` always on valid input (no enumeration; duplicates are silent). Errors: `400` validation, `429` rate limit (standard error shape).
- `GET /api/stock-alerts/me` — logged-in user's active alerts `{ items: { skuId, createdAt }[] }` (so the button shows "We'll notify you"). `401` when logged out.
- `DELETE /api/stock-alerts/:skuId` — logged-in user cancels. `204`.
- Admin: `GET /api/admin/inventory/stock-alerts?sort=&page=` → `{ items: { skuId, productName, size, colour, waiting: number, oldest: string }[], page, total }`. Role: Owner, Admin, Inventory (D-149). Emails are sent by the backend when stock returns (D-104).

## M3 status (2026-12-06, D-214)
- Every read endpoint above has a done mock, checked against the Zod contract schemas in unit tests. Mock store (writes) is M5.
- Query arrays are repeated keys (`?size=M&size=L`). Unknown `category` on `GET /catalog/products` → 404 NOT_FOUND.
- Real backend responses are validated with the same schemas; a mismatch → 500 INTERNAL, logged without data.
- Newsletter: dedicated `POST /api/newsletter/subscribe` (origin check, 422 `fieldErrors.email: ["INVALID"]`, 429 + `Retry-After`, repeat email within 1 d → silent 204). Invisible BotID Basic (403 FORBIDDEN on a bot verdict; passes everywhere off Vercel); site-wide cap 500/day → 429 (D-215).
- `POST /api/revalidate`: headers `x-signature: sha256=<hex HMAC-SHA256(secret, "<ts>.<raw body>")>`, `x-timestamp` (unix seconds, ±5 min); body `{ tags: string[1..64], immediate?: boolean }`; 204 / 401 / 422 / 429; 404 if no secret configured.

## Auth contract (M5 batch 1, D-228) — mock: login, refresh, logout, me (batch 2); OTP, register, password, email (batch 5, D-239) done; OAuth pending
- Schemas: `src/validations/api/auth/` (fields, user, login/register/logout, otp, password); types `src/types/api/auth.ts`.
- `User` = `{ id, firstName, lastName, name, email|null, phone|null, emailVerified, phoneVerified, profileComplete, roles: ["customer"] }`. `GET /auth/me` → `{ user|null, session: { expiresAt }|null }`.
- Phones: E.164 Bangladesh mobiles `+8801[3-9]XXXXXXXX`. OTP code 6 digits. `POST /auth/otp/verify` adds `remember` (default true).
- Demo accounts (mock only, password `etaan-demo-2026`): `demo@example.com` (verified), `unverified@example.com`, phone `+8801711000001` (OTP account, no name).

## Backend ↔ BFF auth (M5 batch 2) — PROPOSED, pending backend agreement (D-233); mock done

### Summary for the backend developer
Our Next.js server (the "BFF") is the only caller of these endpoints. Browsers never see tokens: we keep them in
httpOnly cookies. All bodies are JSON; success bodies are wrapped as `{ "data": … }`.

| Endpoint | Request | Success | Errors |
|---|---|---|---|
| `POST /auth/login` | `{ email \| phone, password, remember }` (exactly one of email/phone; phone `+8801[3-9]XXXXXXXX`) | 200 `{ user, tokens }` | 401 `UNAUTHENTICATED` (same answer for unknown account and wrong password), 422 `VALIDATION_FAILED` |
| `POST /auth/refresh` | `{ refreshToken }` | 200 `{ tokens }` (new pair; the old refresh token is used up) | 401 `UNAUTHENTICATED` (invalid, expired or reused) |
| `POST /auth/logout` | `{ refreshToken?, reason: "user" \| "expired" }` | 204 | — |
| `GET /auth/me` | header `Authorization: Bearer <accessToken>` | 200 `{ user, session: { expiresAt } }` | 401 `TOKEN_EXPIRED` (access token expired), 401 `UNAUTHENTICATED` (unknown or revoked) |

- `tokens` = `{ accessToken, refreshToken, accessExpiresAt, refreshExpiresAt, remember }`; times are Unix epoch **milliseconds**.
- `user` = `{ id, firstName, lastName, name, email|null, phone|null, emailVerified, phoneVerified, profileComplete, roles: ["customer"] }`.
- **Lifetimes:** access token 15 minutes; refresh token 30 days (D-088). `remember: false` → we keep the refresh token only
  for the browser session.
- **Rotation:** each refresh token works once. If an already-used refresh token comes back, revoke that whole sign-in
  (every token issued from the same login).
- **Reuse grace window (pending backend agreement, D-236):** if the same refresh token is sent again within **10 seconds**
  of its first use (two tabs or a retry racing), return the **same new token pair** that the first use produced instead
  of revoking the sign-in. After 10 seconds, reuse revokes the sign-in as above.
- **Errors** use `{ "error": { status, code, message, fieldErrors?, requestId } }`. Codes we rely on: `UNAUTHENTICATED`,
  `TOKEN_EXPIRED`, `VALIDATION_FAILED`, `RATE_LIMITED`, `UNAVAILABLE`.
- We send `x-request-id` on every call (no `Accept-Language`: English only, D-238).

### Details
Server to server only; the browser never sees these bodies (§11.9). Schemas `src/validations/api/auth/token-schemas.ts`,
types `src/types/api/auth-backend.ts`. `Tokens` = `{ accessToken, refreshToken, accessExpiresAt, refreshExpiresAt, remember }` (epoch ms).

| Method | Backend path | Request | Response | Errors |
|---|---|---|---|---|
| POST | `/auth/login` | browser body as-is | `{ user, tokens }` | 401 UNAUTHENTICATED (one generic answer for unknown account / wrong password) |
| POST | `/auth/refresh` | `{ refreshToken }` | `{ tokens }` (rotated) | 401 UNAUTHENTICATED (invalid, expired, or reused → the whole sign-in is revoked) |
| POST | `/auth/logout` | `{ refreshToken?, reason }` | 204 | — |
| GET | `/auth/me` | header `Authorization: Bearer <access token>` | `{ user, session: { expiresAt } }` | 401 TOKEN_EXPIRED · 401 UNAUTHENTICATED |

BFF (browser-facing) behaviour: login → `Set-Cookie` `at`/`rt`/`sx`, body `{ user }`; refresh → 204 + new cookies, 401/403
clears cookies, network/5xx keeps them; logout → always 204 + cookies cleared; `GET /api/auth/me` with no cookies → 200
`{ user: null, session: null }` (no backend call), only `rt` → 401 TOKEN_EXPIRED (client refreshes), else backend answer.
Login is rate-limited 5 / 15 min per IP + email/phone (D-090) and BotID Deep (D-117).

## Admin → SEO (Module 16, D-231) — mock: pending (A5; page SEO fields with A2)
Permission codes `seo.*`. List shape `{ items, page, pageSize, total }`; errors 401/403/404/409 (version)/422.

| Method | Path (`/api/admin/seo/...`) | Request | Response `data` |
|---|---|---|---|
| GET | `pages/{type}/{id}` (type `product\|category\|collection\|page\|home`) | — | `{ seo: SeoFields, canonical, index: boolean, ogImage?, version }` (English only, D-238); `SeoFields = { title, description, ogTitle? }` |
| PUT | `pages/{type}/{id}` | same + `version` | same; tags of that record invalidated |
| GET | `health` · `health/summary` | `type?, status?, page` | `[{ url, type, id, score 0–100, issues[{ code, severity, howToFix }] }]` · `{ score, counts per code }` |
| GET · POST | `redirects` | `q?, page` · `{ from, to, permanent: true }` | list · created (422 `REDIRECT_LOOP`, `REDIRECT_CHAIN` collapsed, 409 duplicate `from`) |
| PATCH · DELETE | `redirects/{id}` | partial | updated · 204 |
| POST · GET | `redirects/import` (CSV, preview then `confirm: true`) · `redirects/export` | file | `{ valid[], errors[] }` · CSV |
| GET | `sitemap/status` | — | `{ generatedAt, files[{ id, urlCount, errors[] }] }` |
| GET · PUT | `robots/ai-crawlers` | `{ [crawler]: "allow"\|"block" }` | same (tag `robots`) |
| GET | `structured-data` | `type` | `[{ url, types[], valid, errors[] }]` |
| GET · PUT | `llms` | `{ text }` (English only, D-238) | same (tag `llms`) |
| GET | `geo/readiness` | `url` | `{ checks[{ code, passed, howToFix }] }` |
| POST · GET | `pagespeed/run` · `pagespeed/history` | `{ url, strategy: mobile\|desktop }` · `url` | `{ scores, vitals{ lcp, inp, cls }, failingAudits[{ id, title, plainExplanation }], ranAt }` · list |
| GET | `search-console` | `from, to, dimension: query\|page\|country\|device` | `[{ key, clicks, impressions, ctr, position }]` |

## Admin → Analytics (Module 17, D-231) — mock: pending (A5); data from the backend
Permission `analytics.view` / `analytics.export`. Every request: `from, to` (ISO dates), `compare?: previous`.
Aggregates only, no personal data; small groups folded into "Other".

| Method | Path (`/api/admin/analytics/...`) | Extra request | Response `data` |
|---|---|---|---|
| GET | `overview` | `interval: day\|week` | `{ totals{ visitors, sessions, pageViews, bounceRate, avgSessionSeconds }, previous?, series[{ date, visitors, sessions, pageViews }] }` |
| GET | `realtime` | — | `{ visitorsNow, pages[{ path, visitors }] }` |
| GET | `sources` | `groupBy: channel\|source\|campaign` | `[{ key, channel: direct\|search\|social\|referral\|ads\|ai\|campaign, sessions, conversions }]` |
| GET | `pages` | `kind: top\|landing\|exit\|404` | `[{ path, views, sessions, exits?, hits404? }]` |
| GET | `audience` | `dimension: device\|browser\|division\|district\|language\|newVsReturning` | `[{ key, visitors, share }]` |
| GET | `funnel` | — | `{ steps[{ step: view_product\|add_to_bag\|checkout\|payment\|order, sessions, dropOff }] }` |
| GET | `search-terms` | `zeroResults?: boolean` | `[{ term, searches, zeroResults }]` |
| GET | `products/views-vs-sales` | — | `[{ productId, name, views, orders, conversion }]` |
| GET | `web-vitals` | `page?` | `[{ path, lcpP75, inpP75, clsP75, samples }]` |
| GET | `{screen}/export` | same as the screen | `text/csv` |

## Guest order linking (D-230) — pending (M8)
| POST | `/orders/claim` | U | after phone OTP sign-in: `{ orderId? }` (order token cookie proves the just-placed order) | `{ linked: orderId[] }`: the just-placed order plus every other guest order with the same verified phone (D-232) |
## M5 batch 5 additions (D-239) — mock done; pending backend agreement
- `POST /auth/login`: right password but email not confirmed → **403 `EMAIL_NOT_VERIFIED`**, and a new confirm link is sent (D-237). Wrong details stay one 401.
- `POST /auth/register`: `acceptTerms: false` → 422 `TERMS_NOT_ACCEPTED`; common password → 422 `fieldErrors.password: ["PASSWORD_TOO_COMMON"]`. Email: new address → confirm link; known address → a "someone tried to sign up" email. Phone: an SMS code (purpose `register`) for new and known numbers alike; the account is created by `otp/verify`; a known number gets a "sign-up attempt" text instead.
- One-time links: confirm 24 h, reset 1 h, each works once. OTP: 6 digits, 10 min, resend after 60 s, 5 wrong tries.
- BFF limits (D-090): OTP send 3/10 min per phone + IP, verify 5/10 min per phone, forgot + resend 5/h per IP, register 10/h per IP, reset/confirm links 10/h per IP; SMS caps `OTP_GLOBAL_PER_HOUR`, `OTP_DAILY_BUDGET` (required in production). BotID Deep: login, OTP send; Basic: register, forgot, resend.
- **Mock only, never on a real backend:** `GET /demo/mailbox` with header `x-demo-mailbox: <uuid>` → `{ messages: [{ id, type: verify-email|reset-password|sign-in-code|sign-up-attempt, to, sentAt, link|null, code|null }] }`. The BFF adds the header from the `demo_mbx` cookie, which `proxy.ts` sets only on mocks outside production.
