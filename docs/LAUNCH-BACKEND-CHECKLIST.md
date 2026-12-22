# Etaan — Backend checklist for launch

**For:** the backend developer. **From:** the Etaan frontend (Next.js). **Date:** 2026-12-18.

## How the frontend talks to you
- The browser never calls you. Our Next.js server (the "BFF") calls `BACKEND_API_URL` with the paths below. Same paths, shapes and error format as our mocks, so switching is just setting the URL.
- Every response: `{ data }` on success, `{ error: { code, message, fields? } }` on failure, with the HTTP status listed. Money is **integer poisha** (৳1 = 100) with `currency: "BDT"`; the server rounds **down** to whole Taka (D-204).
- Customer and staff tokens are set by you and forwarded as httpOnly cookies; we never read them in the browser.
- Full request/response details: `docs/API-CONTRACTS.md` (section named in each row). Anything we propose that you'd do differently: tell us before you build it.

**Status:** **Proposed** = contract written + our mock works, waiting for your OK. **To write** = we write it in the launch batch shown, then send it to you. **Agreed** = you confirmed (none yet).

## 1. Customer auth (passwordless)
| Endpoint | Purpose | Status |
|---|---|---|
| `POST /auth/otp/send` | SMS or email code (`purpose: login \| cod`) | Proposed |
| `POST /auth/otp/verify` | sign in / create account, sets cookies | Proposed |
| `POST /auth/refresh`, `POST /auth/logout`, `GET /auth/me` | session | Proposed |
| `PATCH /account/profile`, `POST /account/contact/{send,verify}` | name, add phone/email | Proposed |
| Backend ↔ BFF cookie + refresh rules (D-233) | rotation, expiry, reuse detection | Proposed |

## 2. Catalogue (public, cached by us)
| Endpoint | Status |
|---|---|
| `GET /catalog/categories`, `GET /catalog/categories/{path}` | Proposed |
| `GET /catalog/products` (filters, sort, pages), `GET /catalog/products/{slug}`, `/related` | Proposed |
| `GET /catalog/products/{slug}/availability` (price + stock per SKU) | Proposed |
| `GET /catalog/product-index` (every published slug + `updatedAt` + `formerSlugs`) | Proposed |
| `GET /catalog/size-guides/{id}`, `GET /search`, `GET /search/suggest` | Proposed |
| `GET /content/home`, `GET /content/pages/{slug}`, `GET /delivery/zones`, `GET /time` | Proposed |
| On every catalogue change: call our `POST /api/revalidate` (signed) with the cache tags. Don't send `immediate: true` with content tags (nav, home, listing, sitemap, llms…): it's refused with 422 `IMMEDIATE_NOT_ALLOWED`. Price, stock and "does it exist" tags always refresh at once anyway. | Proposed |

## 3. Images
| Endpoint | Purpose | Status |
|---|---|---|
| `POST /admin/media/upload-url` | returns a short-lived upload target (provider-neutral, D-168): `{ mediaId, upload {url, method PUT, headers}, expiresAt }` | Proposed |
| `PUT <upload.url>` | the browser sends the shrunk WebP (≤3 MB, ≤2000 px) straight to your storage | Proposed |
| `POST /admin/media/{id}/confirm` | checks the bytes match what was announced, returns `{ mediaId, url, width, height }` | Proposed |
| Product `photos: [{ mediaId, colour, alt }]` on create/update | alt text lives on the product, not the media (no media PATCH needed); Active needs a photo per colour | Proposed |
| Delete unused media | clean up photos no product uses (your schedule) | To decide |
| Public image host (CDN) | storage is yours (D-264); tell us the public host name (for `remotePatterns`) and the upload host (for our CSP) | To decide |

## 4. Cart (guest or signed in, never cached)
| Endpoint | Status |
|---|---|
| `GET /cart`, `POST /cart/items`, `PATCH /cart/items/{lineId}`, `DELETE /cart/items/{lineId}` | Proposed (details settled in L5) |
| `POST /cart/merge` on sign-in (warnings when qty reduced) | Proposed |
| Coupons (`/cart/coupon`) | **Not needed at launch** |

## 5. Checkout
| Endpoint | Status |
|---|---|
| `POST /checkout/sessions` (15-min stock hold; 5 min for unverified guests; caps 1/session, 3/IP, 2/account) | Proposed |
| `GET /checkout/{id}`, `PUT /checkout/{id}/address`, `GET /checkout/{id}/delivery` | Proposed |
| `PUT /checkout/{id}/payment-method` (`COD_LIMIT` ৳20,000 on amount due, `COD_OTP_REQUIRED`) | Proposed |
| `POST /checkout/{id}/place-order` with `Idempotency-Key` (re-prices on the server; `PRICE_CHANGED`, `OUT_OF_STOCK`, `RESERVATION_EXPIRED`) | Proposed |
| Loyalty and gift-card checkout endpoints | **Not needed at launch** |

## 6. Orders (customer)
| Endpoint | Status |
|---|---|
| `GET /orders/{id}` (owner or guest order-token cookie) | Proposed |
| `GET /orders` (signed-in list) | Proposed |
| `POST /orders/track` (order no. + phone; generic errors; rate-limited) | Proposed |
| `POST /orders/claim` (link a guest order after sign-in, D-230) | To write (L9) |
| Order SMS (confirmed, shipped with tracking, cancelled) + email when the customer gave one — sent by you (D-104, D-264) | Agreed by the owner; details to confirm |
| Returns | **Not needed at launch** |

## 7. Payments (you own all provider calls, D-097)
| Item | Status |
|---|---|
| Return URLs `GET/POST /payments/{provider}/return` and IPN/webhooks `POST /payments/{provider}/webhook` — we forward raw body + headers unchanged | Proposed |
| Verification on every result (signature + server-side validation call + amount/currency/transaction match), stored event ids (duplicates ignored), 30-min timeout query (D-103) | Proposed |
| Order + payment state machine (plan 04 §4) enforced on your side too | Proposed |
| On/off switch per method (COD on; SSLCommerz, bKash, Nagad off until live) returned in `/checkout/{id}` | To write (L8) |
| Automatic refund when paid after stock ran out (D-100) | Needed only when online payment is switched on (Q3) |

**What the business owner must get (online payment):** for each provider a live merchant account (trade licence, bank account, NID, a live website showing prices, contact details and refund/privacy/terms pages are typically required — confirm with each provider). Then give **you** (never the frontend): SSLCommerz store ID + store password (sandbox and live); bKash tokenized-checkout app key, app secret, username, password; Nagad merchant ID + merchant private key + Nagad public key. You set the IPN/callback URLs in each merchant panel and tell us which provider hosts to allow in our CSP.

## 8. Admin (staff)
**Admin address (2026-12-19, D-269):** the staff console moved from `admin.<domain>` to `<domain>/admin`, and our staff BFF from `/api/admin/*` to `/admin/api/*`. **No backend contract changes:** we call the same `/admin/*` paths on `BACKEND_API_URL`, with the same bodies and tokens. Our staff cookies are now `__Secure-adm_*` with Path=/admin and SameSite=Strict; you never see them (we forward the tokens as a Bearer header, as before). If you allow-list our admin's origin anywhere, it is now the shop's origin.

| Endpoint | Status |
|---|---|
| Staff sign-in + 2FA + session + permissions (A1) | Proposed |
| `PATCH /admin/me/preferences` `{ theme: "light" \| "dark" \| "system" }` → `{ staff }`; `staff.theme` is one of these or `null`. **New value `"system"`** (2026-12-21, D-273): store it and return it as is; it means "follow this device" and is worked out in the browser | Proposed; the owner tells you |
| `GET /admin/overview?range&from&to`, `GET /admin/audit` (+ `entityId`) — paths corrected 2026-12-21 to match `API-CONTRACTS.md` and our code (were `/admin/stats/overview`, `/admin/audit-log`). **New field** `lowStock[].threshold` (the product's low-stock limit, for the stock bar) | Proposed |
| Products: list, options, bulk, export, `GET/POST/PATCH/DELETE /admin/products[/{id}]`, duplicate (version check, `SLUG_TAKEN`, `NOT_DELETABLE`). **New field on the list** (2026-12-21, D-275): `summary { total, active, lowStock, outOfStock }`, counted over the whole catalogue whatever the filters; each number equals the `total` of the matching filtered list. **New field per list row** (D-277): `deletable` (a draft that was never published). **Rule** (D-277): `stock` is `low` when at least one size is between 1 and the product's limit, `out` when every size is 0 | Proposed |
| Stock per SKU + low-stock threshold: `lowStockThreshold` on the product (0–99, default 5), `stock` lines in the admin detail, `PATCH /admin/products/{id}/stock` with `{ colour, size, from, to }` — refuse the whole set with 409 `STOCK_CHANGED` if any `from` isn't the current number (orders may have moved it); new SKUs start at 0; don't bump the product version | Proposed |
| Categories (minimum, Q2): `GET/POST /admin/categories`, `GET/PATCH/DELETE /admin/categories/{path}`, `POST /admin/categories/move`; a slug change moves the path and its products and keeps `formerPaths` (we 308); new categories start hidden; delete only when empty; the menu is built from your category tree (order + `hidden`) | Proposed |
| Page SEO: home + content pages title/description; sitemap/robots status | To write (L4) |
| Orders: list (status, date, method, search), detail, transition (`INVALID_TRANSITION`), courier + tracking no., COD collected/settled, cancel | To write (L10–L11) |
| Every admin write: one audit entry (who, what, before → after) | Proposed |

## 9. Platform
- SMS gateway (BD numbers only) with per-number, per-IP and daily budget limits + alert (D-241). **The daily SMS budget must cover order messages too** (confirmed, shipped with tracking, cancelled — about 3 SMS per order on top of OTP codes, D-264).
- Email sending with SPF/DKIM on our domain.
- Rate limits on OTP, track, place-order (we limit too; you are the last line).
- Database backups with a tested restore.
- Production and sandbox environments with separate keys.
