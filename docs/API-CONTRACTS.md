# API CONTRACTS

Source of truth for mock and real backend (D-001, D-074). Approved with Plan Part 2 (D-085). Mock status per endpoint: **pending** for all, except **`GET /content/navigation` — done (M2, D-208)**: `src/mocks/handlers/content/get-navigation.ts` (no `locale` since D-238); `collectionTiles` empty until mock images exist (D-079).

Proposed contract for BOTH the mock and the real backend (D-001, §11.7). Types will live in `src/types/api/<domain>.ts`.
Browser: `callShop` with the path below, or `callStaff` with the staff path (D-297); there is no `/api`. Backend path = `BACKEND_API_URL` + path below. Money is always `{ amount: integer poisha, currency: "BDT" }` (D-029).
**English only (D-238) — changed, pending backend agreement:** every text field is a plain English string. No `?locale=` query param on any read, no `locale` in request bodies, no `Accept-Language` header. (Supersedes the `{ en, bn }` / `?locale=` proposal of D-066.)

## Conventions

- **Headers on every backend call (D-288):** `x-storefront-key` (shared secret). Calls made for a browser request also carry `x-request-id` and `x-client-ip`; staff ones also `x-client-user-agent` (300 characters at most).
- The backend may answer 503 `OTP_UNAVAILABLE`, and 429 when a code is asked for within 60 s or more than 5 times an hour. The mock does not copy these waits.
- Photos (D-288): by default they go through our server (`PUT /admin/media/{id}/upload`, `GET /media/{id}`), so these two are part of the contract. Current contract for the backend developer: `BACKEND-HANDOFF.md`.

- Success: `200/201` → `{ data, meta? }`. No-content actions → `204`.
- Pagination (page-based): request `?page=1&pageSize=24` (max 48); `meta.pagination = { page, pageSize, total, totalPages }`.
- Error: `{ error: { status, code, message, fieldErrors?: { [field]: code[] }, requestId } }`.
  `message` is a safe default text; the UI shows translated text by `code` (D-066 dictionaries).
- Standard codes: `VALIDATION_FAILED` 422, `UNAUTHENTICATED` 401, `TOKEN_EXPIRED` 401, `FORBIDDEN` 403, `NOT_FOUND` 404,
  `CONFLICT` 409, `OUT_OF_STOCK` 409, `PRICE_CHANGED` 409, `ORDERS_PAUSED` 409 (our server only, `ORDERS_OPEN=false`), `RESERVATION_EXPIRED` 410, `RATE_LIMITED` 429, `INTERNAL` 500, `UNAVAILABLE` 503.
- Client-only code (never sent by a server): `NOT_REPLAYED` — a write without an `Idempotency-Key` hit an expired session; the session is renewed but the write is not repeated (§12.12, D-235).
- Auth: httpOnly cookies only (§12.1); no tokens in bodies the browser can read (§11.9). Auth column: P = public, U = signed-in user, G = guest or user.
- State-changing requests: same-origin + origin check (Part 3); payment/order creation carries `Idempotency-Key` header (§18.8).
- Rate-limited (D-047): marked **RL**.

## Catalog (P, cacheable — Part 1 §4)

| Method | Path | Request | Response `data` | Errors |
|---|---|---|---|---|
| GET | `/catalog/categories` | — **(changed, pending backend agreement, D-238)** | category tree `[{ id, slug, path[], name, children[], image? }]` | — |
| GET | `/catalog/categories/{path...}` | — **(changed, pending backend agreement, D-238)** | `{ category, breadcrumbs[], facets }` facets = available sizes, colours, price range | NOT_FOUND |
| GET | `/catalog/products` | `category, sort (relevance\|newest\|price_asc\|price_desc), page, pageSize, size[], colour[], priceMin, priceMax, inStock, flashSale? (sale id, D-219)` **(changed, pending backend agreement, D-238)** | `ProductCard[]` + pagination | VALIDATION_FAILED · also called from the browser (`callShop`) by Load more (`services/catalog/list-products.ts`, M4, done) |
| GET | `/catalog/product-index` | — (server only, not for the browser) | `[{ slug, updatedAt }]` every published product (D-219; mock done) | — |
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

Unknown products and categories: `proxy.ts` looks in the lists from `GET /catalog/product-index` and `GET /catalog/categories`, kept in memory for seconds (D-299) → 404, or 308 for a former address.

## Cart (G, never cached)

| Method | Path | Request | Response `data` | Errors |
|---|---|---|---|---|
| GET | `/cart` | — | `Cart` | — |
| GET | `/cart/count` | — | `{ count }` (sum of quantities; L5, for the header) | — |
| POST | `/cart/items` **RL** | `{ skuId, qty 1–10 }` (adds to the SKU's line) | `Cart` | OUT_OF_STOCK, QTY_LIMIT (409), CART_FULL (409, 30 lines), NOT_FOUND (unknown or unpublished), VALIDATION_FAILED |
| PATCH | `/cart/items/{lineId}` **RL** | `{ qty 1–10 }` | `Cart` | OUT_OF_STOCK, QTY_LIMIT, NOT_FOUND |
| DELETE | `/cart/items/{lineId}` | — | `Cart` | NOT_FOUND |
| POST | `/cart/coupon` **RL** | `{ code }` | `Cart` | VALIDATION_FAILED (`COUPON_INVALID`, `COUPON_EXCLUDES_SALE`, `COUPON_MIN_NOT_MET`) |
| DELETE | `/cart/coupon` | — | `Cart` | — |
| POST | `/cart/merge` **RL** | — (guest session → user, right after sign-in) | `Cart` with `warnings[{ code: QTY_REDUCED, lineId, requested, applied }]` (D-076); the guest bag is empty afterwards, so a repeat adds nothing | UNAUTHENTICATED |

**L5 (D-280), mock done:** the BFF creates the guest cart session (random UUID) on the first add, keeps it in the httpOnly cookie `cart_sid` (30 days, renewed on each change) plus the flag cookie `cart_has=1` (no data, read by the header), and sends it to the backend as header `x-cart-session`; no cookie → empty cart / `{count:0}` without a backend call. Limits on the server: 10 per line, 2 for flash-sale items (D-119), never above stock. Writes: origin check + rate limit per IP (60/min) and per cart (30/min).
`Cart = { id, lines[{ lineId, skuId, product{id,slug,name,image}, colour{code,name}, size{code,label}, qty, maxQty, unitPrice, lineTotal, stockStatus, status: ok|sold_out|unavailable, priceChanged: { from: Money } | null }], pricing{subtotal,total}, warnings[] }`. **L6 (D-282, D-283):** a line that can no longer be bought stays in the bag with `status` ≠ ok and `lineTotal` 0; `priceChanged` = the price when it was added, if different now; a quantity above stock is lowered with `QTY_REDUCED` until the customer changes that line. Signed in: the bag belongs to the user (Bearer token); guest: to `x-cart-session`. `coupon` joins after launch.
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
| POST | `/auth/logout` | `{ reason: user\|expired }` (D-020: drafts kept when `expired`) → 204 |
| POST | `/auth/refresh` | cookie only → 204 / 401 |
| GET | `/auth/me` | `data: { user \| null, session: { expiresAt } }` |
| POST | `/auth/otp/send` **RL** | `{ channel: "sms" \| "email", phone \| email, purpose: login\|cod\|verify }` → `{ resendAfter }` (browser: `login` only). Same answer for known and unknown addresses. 503 `OTP_UNAVAILABLE` when a site-wide cap is used up (BFF, D-241) **(changed, pending backend agreement, D-240)** |
| POST | `/auth/otp/verify` **RL** | `{ channel, phone \| email, code, remember? }` → `{ user, isNew }` + cookies; an unknown phone/email becomes a new account (D-091, D-240); an email code confirms the email · 422 `OTP_INCORRECT`, 422 `OTP_INVALIDATED` (5 wrong tries or no code) **(changed, pending backend agreement, D-240)** |

**Customers have no password (D-240).** Removed for customers: `POST /auth/login` (password), `/auth/register`, `/auth/password/forgot`, `/auth/password/reset`, `/auth/email/verify`, `/auth/email/resend`, and the error codes `EMAIL_NOT_VERIFIED`, `TOKEN_INVALID`, `TERMS_NOT_ACCEPTED`, `PASSWORD_TOO_COMMON`. The common-password rule (D-092, D-094) now applies to admin staff passwords only (D-148). OTP: code invalidated after 5 wrong attempts → `OTP_INVALIDATED` (D-090). Refresh TTL 30 d with remember-me, else session cookie (D-088).

| GET | `/auth/oauth/{google\|facebook}/start` · `/callback` | redirect flow through BFF (D-032) |

## Checkout (G or U, never cached) — L7–L8, mock done; pending backend agreement
Every call carries `x-cart-session` and, when signed in, `Authorization: Bearer`. A checkout that belongs to someone else answers exactly like an unknown one (404). COD only at launch (D-282 Q6).
| Method | Path | Body | Response | Errors |
|---|---|---|---|---|
| POST | `/checkout/sessions` **RL** | — (the bag as it is now; continues this owner's open checkout, address kept) | `CheckoutSession`; holds the items | CART_EMPTY, OUT_OF_STOCK (409) |
| GET | `/checkout/{id}` | — | `CheckoutSession`; reading never holds anything again | NOT_FOUND |
| PUT | `/checkout/{id}/address` **RL** | `{ name, phone (+8801…), email \| null, divisionCode, districtCode, area ≤100, street ≤200, note ≤200 }`; the server works out the zone from the district (D-081) | `CheckoutSession` | VALIDATION_FAILED, RESERVATION_EXPIRED, ALREADY_PLACED (409) |
| POST | `/checkout/{id}/phone-code` **RL** | — (SMS to the phone of the saved address; the browser never names a number) | `{ resendAfter }` | CHECKOUT_INCOMPLETE (409), RATE_LIMITED |
| POST | `/checkout/{id}/phone-code/verify` **RL** | `{ code }` | `CheckoutSession` | OTP_INCORRECT, OTP_INVALIDATED (422) |
| PUT | `/checkout/{id}/payment-method` **RL** | `{ method: cod }` | `CheckoutSession` | COD_OTP_REQUIRED, COD_LIMIT, CHECKOUT_INCOMPLETE, RESERVATION_EXPIRED, ALREADY_PLACED (409) |
| POST | `/checkout/{id}/place-order` **RL** | header `Idempotency-Key`; no body, no amounts | `{ orderId }` | PRICE_CHANGED (409; new prices are saved, the next call may succeed), OUT_OF_STOCK, RESERVATION_EXPIRED, COD_LIMIT, COD_OTP_REQUIRED, CHECKOUT_INCOMPLETE (409), ORDER_LIMIT (429) |

- `CheckoutSession = { id, status: open|placed, orderId | null, step: address|payment|review (first unfinished), heldUntil, lines[], address | null, customer{ name, phone, email } | null, delivery{ zone, zoneName, etaDays } | null, pricing{ subtotal, delivery | null, total }, paymentMethods[{ id, available }], paymentMethod | null, codMaxAmount }`.
- **One checkout makes at most one order:** any later `place-order`, same key or not, answers with the same `orderId`.
- **Hold (D-282 Q3):** guest 5 min, started again after each finished screen, 15 min at most; signed in 15 min. A hold that ran out is taken again by the next write if the items are still free.
- **Phone code:** needed unless the signed-in customer already verified that same number, or a code was confirmed in this checkout.
- **Phone code (D-300):** off at launch; the backend accepts `cod` and `place-order` without one. The two `phone-code` calls are used only if it answers `COD_OTP_REQUIRED`.
- **Order limits (backend):** 3 COD orders a day per phone, 10 a day per account. BFF limits: start 30/h per IP and 10/10 min per bag; other writes 60/min per IP and 30/min per bag; place-order 60/h per IP and 5/min per bag. BotID: Basic on start, Deep on phone-code and place-order.
- **The browser gets only `{ id, step, orderId }`** from `/checkout/*`; address and amounts are rendered on the server (D-075).
- After launch: `/checkout/{id}/loyalty`, `/checkout/{id}/gift-cards`, online payment methods with `next: { type: redirect, url }`.

## Orders, tracking, returns

| Method | Path | Auth | Request | Response `data` |
|---|---|---|---|---|
| GET | `/orders` **(L9, mock done)** | U | `page` | `OrderSummary[]` + `meta.pagination` (10 a page; corrected 2026-12-22); `OrderSummary = { id, number, placedAt, status{ delivery, money }, itemCount, total }`, newest first |
| GET | `/orders/{id}` **(L8, mock done)** | U (owner) / G (`x-cart-session` of the device that ordered) | — | `Order = { id, number "ET-" + 8 random digits, placedAt, status{ delivery, money }, paymentMethod, lines[], address, delivery, pricing{ subtotal, delivery, total } }`; `timeline[{ status, at }]` (every step so far, oldest first) and `courier { courier: pathao\|steadfast\|redx\|paperfly\|other, trackingNumber, url (https) \| null } \| null` (L9). Unknown or someone else's → 404 |
| POST | `/orders/track` **RL (L9, mock done)** | P | `{ orderNumber, phone }` | `{ number, placedAt, status, timeline[], courier }`: no name, address, items or amounts. A wrong number and a wrong phone give the same 404 (D-032 guest tracking) |
| GET | `/returns` | U | `page` | `ReturnRequest[]` |
| POST | `/returns` | U | `{ orderId, items[{ lineId, qty, reason }], resolution: refund\|exchange\|store_credit, refundAccount?: { method: bkash\|nagad, number } }` (D-053) | `ReturnRequest` |
| GET | `/returns/{id}` | U | — | `ReturnRequest` (incl. refund split D-064) |

## Account (U)

| Method | Path | Request | Response `data` |
|---|---|---|---|
| GET/PATCH | `/account/profile` | PATCH `{ firstName, lastName }` (each 1–50 chars after trim; letters of any language + space . - '; D-247) | `{ user }` · 422 `VALIDATION_FAILED` — batch 8, mock done, **pending backend agreement** |
| POST | `/account/contact/send` **RL** | `{ channel: "sms" \| "email", phone \| email }` | `{ resendAfter }` · 409 `CONTACT_IN_USE` (belongs to another account; accounts are never merged; text "We couldn't add this. Try a different number or email.") — batch 8, mock done, **pending backend agreement (D-240, D-241)** |
| POST | `/account/contact/verify` **RL** | `{ channel, phone \| email, code }` | `{ user }` (the phone/email is added and verified) · 422 `OTP_INCORRECT` / `OTP_INVALIDATED`, 409 `CONTACT_IN_USE` — batch 8, mock done |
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
- **`POST /auth/register`** (removed by D-240; kept as history):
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
- `POST /stock-alerts` — body `{ skuId: string, email?: string }` (email required for guests, ignored when logged in; Zod). Rate limit per D-047 (IP + email + global), BotID Basic, origin check. Response `202 { ok: true }` always on valid input (no enumeration; duplicates are silent). Errors: `400` validation, `429` rate limit (standard error shape).
- `GET /stock-alerts/me` — logged-in user's active alerts `{ items: { skuId, createdAt }[] }` (so the button shows "We'll notify you"). `401` when logged out.
- `DELETE /stock-alerts/:skuId` — logged-in user cancels. `204`.
- Admin: `GET /inventory/stock-alerts?sort=&page=` → `{ items: { skuId, productName, size, colour, waiting: number, oldest: string }[], page, total }`. Role: Owner, Admin, Inventory (D-149). Emails are sent by the backend when stock returns (D-104).

## M3 status (2026-12-06, D-214)
- Every read endpoint above has a done mock, checked against the Zod contract schemas in unit tests. Mock store (writes) is M5.
- Query arrays are repeated keys (`?size=M&size=L`). Unknown `category` on `GET /catalog/products` → 404 NOT_FOUND.
- Real backend responses are validated with the same schemas; a mismatch → 500 INTERNAL, logged without data.
- Newsletter: dedicated `POST /newsletter/subscribe` (origin check, 422 `fieldErrors.email: ["INVALID"]`, 429 + `Retry-After`, repeat email within 1 d → silent 204). Invisible BotID Basic (403 FORBIDDEN on a bot verdict; passes everywhere off Vercel); site-wide cap 500/day → 429 (D-215).
- The backend never calls us (D-299). Staff changes refresh pages at once; changes on the backend's side show after about 1 minute (price, stock, lists) or 5 minutes (the rest).

## Auth contract (M5 batch 1, D-228) — mock: refresh, logout, me (batch 2); OTP sign-in by SMS or email (D-240) done; OAuth pending
- Schemas: `src/validations/api/auth/` (fields, user, logout, otp, mailbox, token); types `src/types/api/auth.ts`.
- `User` = `{ id, firstName, lastName, name, email|null, phone|null, emailVerified, phoneVerified, profileComplete, roles: ["customer"] }`. `GET /auth/me` → `{ user|null, session: { expiresAt }|null }`.
- Phones: E.164 Bangladesh mobiles `+8801[3-9]XXXXXXXX`. OTP code 6 digits. `POST /auth/otp/verify` adds `remember` (default true).
- Demo accounts (mock only, no passwords, D-240): `demo@example.com`, phone `+8801711000001` (no name yet). Sign in with the code shown in `/demo/mailbox`.

## Backend ↔ BFF auth (M5 batch 2) — PROPOSED, pending backend agreement (D-233); mock done

### Summary for the backend developer
Our Next.js server (the "BFF") is the only caller of these endpoints. Browsers never see tokens: we keep them in
httpOnly cookies. All bodies are JSON; success bodies are wrapped as `{ "data": … }`.

| Endpoint | Request | Success | Errors |
|---|---|---|---|
| `POST /auth/otp/send` | `{ channel: "sms" \| "email", phone \| email, purpose: "login" }` (phone `+8801[3-9]XXXXXXXX`) | 200 `{ resendAfter }` (seconds; same answer whether the address has an account or not) | 422 `VALIDATION_FAILED` |
| `POST /auth/otp/verify` | `{ channel, phone \| email, code, remember }` | 200 `{ user, isNew, tokens }`: signs in; creates the account first when the phone/email is new (`isNew: true`, no name yet); marks that phone/email verified | 422 `OTP_INCORRECT`, 422 `OTP_INVALIDATED` (5 wrong tries, expired or no code), 422 `VALIDATION_FAILED` |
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
- **Passwordless (D-240):** customers have no password and there is no register, forgot/reset password or email-confirm
  endpoint. Codes are 6 digits, live 10 minutes, may be resent after 60 s, and die after 5 wrong tries. One account per
  phone and per email (emails compared in lower case). Adding a phone or email to an account comes in batch 8
  (`/account/contact/*`); two existing accounts are never merged automatically. We rate-limit before calling you:
  send 3/10 min per phone or email + IP, verify 5/10 min per phone or email, plus site-wide caps for SMS and email.

### Details
Server to server only; the browser never sees these bodies (§11.9). Schemas `src/validations/api/auth/token-schemas.ts`,
types `src/types/api/auth-backend.ts`. `Tokens` = `{ accessToken, refreshToken, accessExpiresAt, refreshExpiresAt, remember }` (epoch ms).

| Method | Backend path | Request | Response | Errors |
|---|---|---|---|---|
| POST | `/auth/otp/send` | browser body as-is | `{ resendAfter }` | 422 VALIDATION_FAILED |
| POST | `/auth/otp/verify` | browser body as-is | `{ user, isNew, tokens }` | 422 OTP_INCORRECT · 422 OTP_INVALIDATED |
| POST | `/auth/refresh` | `{ refreshToken }` | `{ tokens }` (rotated) | 401 UNAUTHENTICATED (invalid, expired, or reused → the whole sign-in is revoked) |
| POST | `/auth/logout` | `{ refreshToken?, reason }` | 204 | — |
| GET | `/auth/me` | header `Authorization: Bearer <access token>` | `{ user, session: { expiresAt } }` | 401 TOKEN_EXPIRED · 401 UNAUTHENTICATED |

BFF (browser-facing) behaviour: OTP verify → `Set-Cookie` `at`/`rt`/`sx`, body `{ user, isNew }`; refresh → 204 + new cookies, 401/403
clears cookies, network/5xx keeps them; logout → always 204 + cookies cleared; `GET /auth/me` with no cookies → 200
`{ user: null, session: null }` (no backend call), only `rt` → 401 TOKEN_EXPIRED (client refreshes), else backend answer.
Login is rate-limited 5 / 15 min per IP + email/phone (D-090) and BotID Deep (D-117).

## Admin page SEO (L4, D-278) — mock done; pending backend agreement
- Pages: `home`, `about`, `contact`, `faq`, `shipping`, `returns-policy`, `privacy`, `terms`, `size-guide`. Type `home` only for `home`; the rest are `page`.
- `GET /seo/pages` (seo.view) → `{ items: [{ type, id, title, description, version, updatedAt | null }] }`, every page in that order; never saved = empty text, version 1.
- `GET /seo/pages/{type}/{id}` (seo.view) → one item; wrong type or id → 404.
- `PUT /seo/pages/{type}/{id}` (seo.edit; same-origin; 60/min `adminCatalogWrite`) `{ title ≤60, description ≤160, version }` → the item, version+1. 409 `VERSION_CONFLICT`; 422; one audit entry (entity `page-seo`). The BFF refreshes tag `page-seo` in the background.
- `GET /content/page-seo` (public, cached, tag `page-seo`) → `{ pages: { [id]: { title, description } } }`, only pages with text. The shop uses a non-empty field, else the page's own text (home and size guide: our texts; content pages: their `title`/`description`).
- The sitemap/robots card on `/admin/seo` is computed by the BFF from the shop's own sitemap and robots code (no endpoint).

## Admin → SEO (Module 16, D-231) — mock: pending (A5; page SEO fields with A2). `pages/{type}/{id}` for home and content pages is built in L4 with `{ title, description, version }` only (D-278)
Permission codes `seo.*`. List shape `{ items, page, pageSize, total }`; errors 401/403/404/409 (version)/422.

| Method | Path (`/seo/...`) | Request | Response `data` |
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

| Method | Path (`/analytics/...`) | Extra request | Response `data` |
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

## Guest order linking (D-230) — L9, mock done; pending backend agreement
| POST | `/orders/claim` | U | right after every sign-in: `{ orderId? }` (the device's `x-cart-session` proves the just-placed order) | `{ linked: orderId[] }`: the just-placed order plus every other guest order with the same **verified** phone (D-232). 401 `UNAUTHENTICATED` without a customer |
## M5 batch 5 additions (D-239) — SUPERSEDED by D-240 (passwordless); kept as history
- `POST /auth/login`: right password but email not confirmed → **403 `EMAIL_NOT_VERIFIED`**, and a new confirm link is sent (D-237). Wrong details stay one 401.
- `POST /auth/register`: `acceptTerms: false` → 422 `TERMS_NOT_ACCEPTED`; common password → 422 `fieldErrors.password: ["PASSWORD_TOO_COMMON"]`. Email: new address → confirm link; known address → a "someone tried to sign up" email. Phone: an SMS code (purpose `register`) for new and known numbers alike; the account is created by `otp/verify`; a known number gets a "sign-up attempt" text instead.
- One-time links: confirm 24 h, reset 1 h, each works once. OTP: 6 digits, 10 min, resend after 60 s, 5 wrong tries.
- BFF limits (D-090): OTP send 3/10 min per phone + IP, verify 5/10 min per phone, forgot + resend 5/h per IP, register 10/h per IP, reset/confirm links 10/h per IP; SMS caps `OTP_GLOBAL_PER_HOUR`, `OTP_DAILY_BUDGET` (required in production). BotID Deep: login, OTP send; Basic: register, forgot, resend.
- **Mock only, never on a real backend:** `GET /demo/mailbox` with header `x-demo-mailbox: <uuid>` → `{ messages: [{ id, type: verify-email|reset-password|sign-in-code|sign-up-attempt, to, sentAt, link|null, code|null }] }`. The BFF adds the header from the `demo_mbx` cookie, which `proxy.ts` sets only on mocks outside production.
## Passwordless rework (D-240, D-241) — mock done; pending backend agreement
- Sign-in = `POST /auth/otp/send` + `POST /auth/otp/verify` only (rows above). The `login` purpose covers new and returning customers.
- BFF limits: send 3/10 min per phone or email + IP, verify 5/10 min per phone or email (D-090); BotID Deep on send. Site-wide caps: SMS `OTP_DAILY_BUDGET` + `OTP_GLOBAL_PER_HOUR`, email `OTP_EMAIL_DAILY_BUDGET` (2000) + `OTP_EMAIL_GLOBAL_PER_HOUR` (300), all required in production; a used-up cap → 503 `OTP_UNAVAILABLE` + `Retry-After`.
- **Mock only, never on a real backend:** `GET /demo/mailbox` with header `x-demo-mailbox: <uuid>` → `{ messages: [{ id, type: sign-in-code, to (phone or email), sentAt, code }] }`, newest first, at most 50, kept one day.
## Google / Facebook sign-in (M5 batch 7, D-243) — POSTPONED (D-245): both switches off by default, mocks included; mock done; pending backend agreement
### Summary for the backend developer
- `POST /auth/oauth/{google|facebook}/start` body `{ redirectUri, state, codeChallenge, codeChallengeMethod: "S256" }` → `{ url }` (the provider's sign-in URL, built by the backend). All client IDs and secrets stay on the backend; Etaan only has the on/off switches `OAUTH_GOOGLE_ENABLED` / `OAUTH_FACEBOOK_ENABLED`.
- `POST /auth/oauth/{google|facebook}/callback` body `{ code, codeVerifier, redirectUri }` → same success shape as `POST /auth/otp/verify` (tokens for the BFF cookies + user).
- Linking rule (D-243): a provider-**verified** email equal to an account's email signs in to that account and adds the provider as a sign-in method (not a merge of two accounts). No matching account → new account. Phone-only accounts are never linked automatically (D-095).
- Errors: 422 `OAUTH_EMAIL_UNVERIFIED` (email not verified by the provider), 422 `OAUTH_NO_EMAIL` (provider gave no email, e.g. Facebook), 400 `OAUTH_FAILED` (bad code / PKCE / provider).
### BFF (Etaan)
- `GET /login/oauth/{p}/start?returnTo=` → creates `state` + PKCE verifier, sets `oauth_tx` (httpOnly, Lax, path `/login/oauth`, 10 min), 302 to `url`. Unknown or switched-off provider → 404; 20 per 10 min per IP → 429; backend failure → `/login?error=oauth`.
- `GET /login/oauth/{p}/callback?code&state` → state/provider must match `oauth_tx` (else `/login?error=oauth&provider=`); provider `error` (cancel) → `/login?returnTo=` with no notice; success → auth cookies + 303 to safe `returnTo`. `oauth_tx` is cleared every time. `redirectUri` = request origin + `/login/oauth/{p}/callback`.
- **Mock only, never on a real backend:** `GET /demo/oauth/{p}?state&redirect_uri&code_challenge` → `{ choices: [{ choice: verified|unverified|no-email, href }], cancelHref }` for the `/demo/oauth/[provider]` page.
## M5 batch 8 — account and route protection (D-246, D-247) — mock done
- `GET /session/renew?returnTo=` (BFF only): proxy.ts / `requireUser` send a protected page here when `at` is gone but `sx` exists. New tokens → 303 to the checked `returnTo`; backend 401/403 → cookies cleared, 303 `/login?returnTo=…&reason=expired`; no `rt` cookie or a passing failure → 303 `/login?returnTo=…`, nothing cleared.
- `/account/profile` (PATCH), `/account/contact/send`, `/account/contact/verify` (POST): origin check; `at` → bearer to the backend; no `at` → 401 (`TOKEN_EXPIRED` when `sx` exists, so the client refreshes and replays; else `UNAUTHENTICATED`). No BotID (signed in).
- OAuth redirect address (D-246): request host only when it equals `SHOP_HOST`, `VERCEL_URL` or `VERCEL_BRANCH_URL` exactly; else `NEXT_PUBLIC_SITE_URL`.

### BFF rate limits (every current limit)
| Endpoint | Limit | Key | Over the limit |
|---|---|---|---|
| `POST /auth/otp/send`, `POST /account/contact/send` | 3 per 10 min (`otp-send`) | IP + hashed phone/email | 429 + `Retry-After` |
| same two | SMS: `OTP_GLOBAL_PER_HOUR` per hour, `OTP_DAILY_BUDGET` per day; email: `OTP_EMAIL_GLOBAL_PER_HOUR` (300), `OTP_EMAIL_DAILY_BUDGET` (2000) | whole site, per channel | 503 `OTP_UNAVAILABLE` + `Retry-After` |
| `POST /auth/otp/verify`, `POST /account/contact/verify` | 5 per 10 min (`otp-verify`) | hashed phone/email | 429 |
| `GET /login/oauth/{p}/start` + `/callback` | 20 per 10 min (`oauth`, D-244) | IP | 429 `RATE_LIMITED` + `Retry-After` |
| `PATCH /account/profile` | 20 per minute (`account-write`) | IP | 429 |
| `POST /newsletter/subscribe` | 5 per hour; 1 per day; 500 per day | IP; email; whole site | 429 (generic) |
| `GET /search`, `/search/suggest` (catch-all) | 60 per min (`search`) | IP | 429 |
| `/cart/*` writes, merge included | 60 per min; 30 per min (`cart-write-*`) | IP; bag | 429 |
| `POST /checkout/sessions` | 30 per hour; 10 per 10 min (`checkout-start-*`) | IP; bag | 429 |
| `PUT /checkout/{id}/address`, `/payment-method`, `POST …/phone-code`, `…/phone-code/verify` | 60 per min; 30 per min (`checkout-write-*`) | IP; bag | 429 |
| `POST /checkout/{id}/phone-code`, also | the `otp-send` limit and the site-wide SMS caps above | IP + hashed phone; whole site | 429; 503 `OTP_UNAVAILABLE` |
| `POST /checkout/{id}/place-order` | 60 per hour; 5 per min (`place-order-*`) | IP; bag | 429 |
| `POST /orders/track` | 10 per 10 min; 5 per 10 min (`order-track-*`) | IP; order number | 429 |
| `POST /orders/claim` | 20 per 10 min (`order-claim-ip`) | IP | 429 |
| `/orders/*` writes | 60 per min (`admin-order-write`) | staff member | 429 |
Sign-in and add-contact share the same buckets (same rule names), so adding a phone cannot be used to get extra codes.

## Admin A1 (plan 16, D-250) — mock done; pending backend agreement
- `POST /auth/login` (staff) {email,password} → {challenge}; 401 one generic error; 429 limits (5/15 min account, 20/h IP, 200/h global); BotID deep.
- Two-step sign-in off in the backend (D-308): its login answer has `codeRequired: false`; our server then calls `verify-2fa` itself without a code and sets the staff cookies. Field missing = a code is needed.
- `POST /auth/verify-2fa` {code} → {staff}; CODE_WRONG, CODE_TOO_MANY (5 tries), CHALLENGE_EXPIRED (5 min). Sets `__Secure-adm_at/rt/sx` (Path=/admin, Secure, SameSite=Strict; D-269).
- `POST /auth/refresh (staff) · GET /admin/session/renew` (rotate; 8 h cap), `POST /auth/logout`, `GET /auth/me`.
- `GET /overview?range=&from=&to=` → KPIs + change, daily revenue, lists (permission overview.view). `lowStock: [{ id, name, left, threshold }]`: `threshold` = the product's own low-stock limit, ≥ 1 (D-274).
- `GET /audit` → recent activity (audit.view). `PATCH /me/preferences` {theme: light|dark|system} → {staff}; `staff.theme` is light|dark|system|null (**"system" added by D-273, pending backend agreement**).
- Demo accounts list (mocks only, never production).

## Admin products list (A2 batch 3, D-260) — mock done; pending backend agreement
- `GET /products?q&status&category&type&season&fit&stock&sort&page` (products.view) → `{ items: [{ id, slug, name, status, price {amount,currency}, image, category {id,name}, stock in_stock|low|out, skuCount, deletable, updatedAt }], page, pageSize 50, total, summary { total, active, lowStock, outOfStock } }`. `summary` (D-275) counts the whole catalogue, whatever the filters; each number equals `total` of the list with no filter, `status=active`, `stock=low`, `stock=out`. `stock` word (D-277): `out` = every size 0; `low` = at least one size from 1 up to the product's limit; else `in_stock`. `deletable` (D-277) = a draft that was never published. Every status. `sort` = name|-name|price|-price|updated|-updated (default -updated). Bad value → 422.
- `GET /products/options` (products.view) → `{ categories, types, seasons, fits }` as `{ value, label }` (categories: leaf categories, label "Men · Shirts").
- `POST /products/bulk` (products.edit; same-origin; 60/min per staff member) `{ action: publish|archive|setCategory, ids (1–100), categoryId? }` → `{ updated: [{ id, slug }] }` (only products that changed). Unknown category → 422. Each change: version+1, updatedAt, one audit entry; the BFF refreshes shop cache tags.
- `GET /admin/products/export?…filters | ids=a,b` (products.export) → CSV file (BFF builds it from the backend's JSON `{ items }`, max 5,000 rows): id, slug, name, status, category, type, fit, season, price_taka, compare_at_taka, colours, sizes (joined by `|`), stock, updated_at.

## Catalogue reads and product status (A2, D-258)
- Shop catalogue endpoints (`/catalog/products*`, `/catalog/product-index`, `/catalog/categories*`, `/search*`) return **active** products only; drafts and archived products answer 404 like a missing product. Backend: same rule.

## Admin product editor (A2 batch 4, D-262) — mock done; pending backend agreement
- `GET /admin/products/:id` (products.view) → `AdminProductDetail` (editable fields + id, version, deletable, formerSlugs, updatedAt); 404.
- `POST /admin/products` (products.create) body `ProductEditable` → 201 detail; 409 SLUG_TAKEN; 422 VALIDATION / bad category, type or size.
- `PATCH /admin/products/:id` (products.edit) body `ProductEditable + version` → detail (version+1); 409 VERSION_CONFLICT / SLUG_TAKEN.
- `DELETE /admin/products/:id` (products.delete) → 204; 409 NOT_DELETABLE unless a never-published draft.
- `POST /admin/products/:id/duplicate` (products.create) → 201 draft copy (`-copy`, `-copy-2`…).
- `GET /admin/products/options` adds `editorCategories` (with sizeSet), `ageGroups`, `colours` (swatch), `sizeSets`. Audit list accepts `entityId`.
- Shop: product index items may carry `formerSlugs`; product detail has no search texts (D-309). `/p/<old-slug>` → proxy 308.
- Every write (create included, D-265): one audit entry; for public products the BFF expires price, stock and "does it exist" tags at once (incl. former slugs) and refreshes content tags in the background.

## Product photos (L1, D-266) — mock done; pending backend agreement
- `POST /admin/media/upload-url` (products.edit; same-origin; 200/min `adminMediaUpload`) `{ contentType: "image/webp", bytes (≤3 MB), width, height (≤2000) }` → 201 `{ mediaId (med_…), upload { url, method: "PUT", headers }, expiresAt }` (15 min). Bad body → 422.
- PUT raw bytes to `upload.url` with `upload.headers` (production: the storage host, `MEDIA_UPLOAD_ORIGIN`; otherwise through `callStaff`). Not the announced size/type → 422.
- `POST /admin/media/{id}/confirm` (products.edit) → `{ mediaId, url, width, height }`; unknown or expired → 404.
- Product editable fields add `photos: [{ mediaId, colour, alt (1–200) }]`, max 8 per colour, 48 total, order = display order, first per colour = main. Detail returns each with `url, width, height`. Active (create, update, bulk publish) needs ≥1 photo per chosen colour, every photo's colour chosen; else 422 field `photos` (bulk publish leaves such products unchanged). Unknown or not-confirmed mediaId → 422 `photos`.
- Admin list row `image` may be `null`. Shop card/detail images come from the photos (alt = staff alt text).
- Mock only: `GET /media/{id}` → the WebP (public, `immutable`).

## Stock per SKU (L2, D-267) — mock done; pending backend agreement
- Product editable fields add `lowStockThreshold` (int 0–99; default 5). Detail adds `stock: [{ colour, size, qty }]` for every colour × size (read-only there).
- `PATCH /admin/products/{id}/stock` (inventory.edit; same-origin; 60/min `adminCatalogWrite`) `{ changes: [{ colour, size, from, to (0–9,999) }] }` (1–400, one per SKU) → `{ stock: [{ colour, size, qty }] }`. All or nothing: any `from` ≠ current → 409 `STOCK_CHANGED`; colour/size not on the product → 422; unknown product → 404. Does not change the product `version`. One audit entry `changedStock`. BFF then refreshes `stock:{id}` at once and `listing` in the background.
- New SKUs (a new product, a duplicate, colours/sizes added by a save) start at 0.
- Shop availability: `low` when 1 ≤ qty ≤ the product's threshold (with `qty`), `out` at 0, else `in_stock`. Cards: the best SKU decides.

## Categories minimum (L3, D-268) — mock done; pending backend agreement
- Category ids are paths ("men/shirts"); a leaf's path is `<audience>/<slug>`.
- `GET /admin/categories` (categories.view) → `{ items: [{ id, kind, name, parentId, depth, hidden, scope full|text, productCount, deletable }] (tree order = staff order), groups: [{ value, label "Men · Topwear" }], sizeSets: string[] }`.
- `GET /admin/categories/{path}` → detail `{ …row facts, name, slug, description, seoTitle, seoDescription, sizeSet, version, formerPaths }`; 404.
- `POST /admin/categories` (categories.create) `{ parentId (a group), name ≤60, slug, sizeSet, description ≤1000, seoTitle ≤60, seoDescription ≤160 }` → 201 detail, `hidden: true`, last in its group; 409 SLUG_TAKEN (current or former path); 422 bad group / size set.
- `PATCH /admin/categories/{path}` (categories.edit) `{ name, slug, hidden, description, seoTitle, seoDescription, version }` → detail (version+1). "text" rows: slug and hidden must stay as they are (422). New slug → new path; its products move; old path added to `formerPaths`. 409 VERSION_CONFLICT / SLUG_TAKEN.
- `DELETE /admin/categories/{path}` (categories.delete) → 204; 409 NOT_EMPTY unless a "full" row with no products (any status) and no children.
- `POST /admin/categories/move` (categories.edit) `{ id, direction up|down }` → 204; swaps with the neighbour in its group (no-op at the edge); "text" rows 422.
- Every write: same-origin, 60/min `adminCatalogWrite`, one audit entry (entity `category`); BFF refreshes `categoryTags` (old and new path on a slug change).
- Shop: category tree nodes may carry `formerPaths`; `/c/<old-path>` → proxy 308 to `/c/<path>`. Category page `category` may carry `seoTitle`, `seoDescription`. `/content/navigation` "Clothing" column and Juniors' groups are built from visible categories.

## Admin orders (L10–L11, plan 22 §4.6–§4.8, D-284, D-285) — mock done; pending backend agreement
Types: `src/validations/api/admin/{order-schemas,order-change-schemas}.ts`. The browser calls `/orders/*` for writes; pages read on the server.
- `GET /admin/orders?q&status&payment&from&to&page` (orders.view) → `{ items: [{ id, number, placedAt, status{ delivery, money }, customer{ name, phone }, itemCount, total }], page, pageSize, total, counts }`. `q` = order number or phone; `from`/`to` = Bangladesh days, both included; newest first. `counts` = `GET /admin/orders/counts`.
- `GET /admin/orders/counts` (orders.view) → `{ toConfirm (placed), toShip (packed), onTheWay (shipped), failed (delivery_failed) }`, all orders whatever the filters.
- `GET /admin/orders/{id}` (orders.view) → the customer's `Order` + `version, guest, cancelReason | null, notes[{ id, at, author, text }]` (newest first). Unknown → 404.
- `POST /admin/orders/{id}/status` → the order, version+1. Body by step: `{ to: confirmed|packed|delivered|delivery_failed|returned, version }`, `{ to: shipped, version, courier }`, `{ to: cancelled, version, reason ≤200 }`. **Permissions:** confirm `orders.approve`; cancel after confirmation `orders.cancel`; everything else `orders.edit`. 409 `VERSION_CONFLICT`; 409 `INVALID_TRANSITION` (audit entry `refusedStatus`); 403.
- Allowed steps: placed → confirmed | cancelled; confirmed → packed | cancelled; packed → shipped | cancelled; shipped → delivered | delivery_failed; delivery_failed → shipped | returned. Money: delivered → `collected`; cancelled and returned → `nothing_due`; `settled` only through `/settle`.
- Stock goes back on `cancelled` and on `returned`; the BFF then refreshes those products' stock pages.
- `PATCH /admin/orders/{id}/contact` (orders.edit) `{ version, address }` → the order. Until the parcel ships, else 409 `ORDER_SHIPPED`. A district with another delivery fee → 409 `FEE_WOULD_CHANGE`. The audit entry names the changed fields, never their values.
- `POST /admin/orders/{id}/notes` (orders.notes) `{ text ≤500 }` → the order. Notes don't raise the version.
- `POST /admin/orders/settle` (orders.settle) `{ ids: 1–100 }` → `{ updated: ids }`; only orders whose money is `collected` change, the others are left as they are.
- New permission codes: `orders.settle`, `orders.cancel` (Owner, Admin); `orders.notes` (Owner, Admin, Order manager, Support).
- `GET /admin/overview` gains `ordersByStatus[{ status, count }]` (the chosen period) and `recentOrders` (the five newest list rows; `null` without orders.view). Revenue and order numbers count every order of the period except cancelled and returned ones.

## Switches of our own server (L12, D-287)
- `ORDERS_OPEN=false`: `POST /checkout/sessions` and `POST /checkout/{id}/place-order` answer 409 `ORDERS_PAUSED`; the backend is not asked.
- `features.newsletter=false`: `POST /newsletter/subscribe` answers 404.

## New admin modules (plan 24, D-310) — pending: the backend builds them
Every call, field, rule and error is in `docs/BACKEND-ADMIN.md` (one source; not copied here). Built on our side so far: `GET /admin/categories` rows may carry `seoTitle` (optional until the backend sends it). Products: `seoTitle` and `seoDescription` are always sent as `""`.
