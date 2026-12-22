# Etaan — Backend checklist for launch

**For:** the backend developer. **From:** the Etaan frontend (Next.js). **Date:** 2026-12-18.

**Send the backend developer `docs/BACKEND-HANDOFF.md`** (2026-12-22): it is self-contained. This file only tracks the status per endpoint.

## How the frontend talks to you
- The browser never calls you. Our Next.js server (the "BFF") calls `BACKEND_API_URL` with the paths below. Same paths, shapes and error format as our mocks, so switching is just setting the URL.
- Every response: `{ data }` on success, `{ error: { status, code, message, fieldErrors?, requestId } }` on failure, with the HTTP status listed. Money is **integer poisha** (৳1 = 100) with `currency: "BDT"`; the server rounds **down** to whole Taka (D-204).
- Customer and staff tokens are set by you and forwarded as httpOnly cookies; we never read them in the browser.
- Full request/response details: `docs/API-CONTRACTS.md` (section named in each row). Anything we propose that you'd do differently: tell us before you build it.

**Status:** **Proposed** = contract written + our mock works, waiting for your OK. **To write** = we write it in the launch batch shown, then send it to you. **Agreed** = you confirmed.

**2026-12-22, backend reply (D-288):** the developer built against the handoff and sent 12 points and a few differences. The differences are accepted and part of `BACKEND-HANDOFF.md`; its section 20 has the open questions. What we did about each point: D-288. The rows below stay "Proposed" until each one has passed against the test server (L12B).

**Settings that must match on both sides, per environment:** `STOREFRONT_API_KEY` (sent as `x-storefront-key` on every call) and `REVALIDATE_SECRET`. Set the key on our side first, then on the backend.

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
| `PUT <upload.url>` | the browser sends the shrunk WebP (≤3 MB, ≤2000 px) through our server to `PUT /admin/media/{id}/upload` by default, or straight to your storage when direct uploads are on (D-288) | Proposed |
| `POST /admin/media/{id}/confirm` | checks the bytes match what was announced, returns `{ mediaId, url, width, height }` | Proposed |
| Product `photos: [{ mediaId, colour, alt }]` on create/update | alt text lives on the product, not the media (no media PATCH needed); Active needs a photo per colour | Proposed |
| Delete unused media | clean up photos no product uses (your schedule) | To decide |
| Public image host (CDN) | storage is yours (D-264); tell us the public host name (for `remotePatterns`) and the upload host (for our CSP) | To decide |

## 4. Cart (guest or signed in, never cached)
| Endpoint | Status |
|---|---|
| `GET /cart`, `GET /cart/count`, `POST /cart/items`, `PATCH /cart/items/{lineId}`, `DELETE /cart/items/{lineId}`; cart keyed by header `x-cart-session` (UUID made by our BFF); limits 10 per line / 2 flash sale / stock; codes QTY_LIMIT, CART_FULL, OUT_OF_STOCK; each line carries `maxQty` (see API-CONTRACTS "Cart") | Proposed (L5, D-280) |
| `POST /cart/merge` on sign-in; each line has `status` (ok, sold_out, unavailable) and `priceChanged`; `warnings` QTY_REDUCED; a signed-in customer has one bag on every device (see API-CONTRACTS "Cart") | Proposed (L6) |
| Coupons (`/cart/coupon`) | **Not needed at launch** |

## 5. Checkout
| Endpoint | Status |
|---|---|
| `POST /checkout/sessions`: stock hold of 5 min for a guest (started again after each finished screen, 15 at most), 15 min signed in; one open checkout per owner | Proposed (L7) |
| `GET /checkout/{id}`, `PUT /checkout/{id}/address` (zone and fee worked out from the district by you) | Proposed (L7) |
| `POST /checkout/{id}/phone-code` + `/verify` (SMS to the saved address's phone), `PUT /checkout/{id}/payment-method` (`COD_LIMIT` ৳20,000 on the total, `COD_OTP_REQUIRED`) | Proposed (L8) |
| `POST /checkout/{id}/place-order` with `Idempotency-Key`: checks prices, stock and limits again (`PRICE_CHANGED`, `OUT_OF_STOCK`, `RESERVATION_EXPIRED`, `ORDER_LIMIT`: 3 COD orders a day per phone, 10 per account); **one checkout makes at most one order**, a repeat answers with the same order; lowers the stock and then calls our `/api/revalidate` | Proposed (L8) |
| Loyalty and gift-card checkout endpoints | **Not needed at launch** |

## 6. Orders (customer)
| Endpoint | Status |
|---|---|
| `GET /orders/{id}` (the signed-in owner, or the device's `x-cart-session`), with `timeline[]` and `courier` | Proposed (L8–L9) |
| `GET /orders?page` (signed-in list, newest first) | Proposed (L9) |
| `POST /orders/track` `{ orderNumber, phone }`: status, timeline and courier only, no personal data; the same 404 for a wrong number and a wrong phone; rate-limited | Proposed (L9) |
| `POST /orders/claim` `{ orderId? }`, called after every sign-in: links the just-placed order (same `x-cart-session`) and every guest order with the same verified phone (D-230, D-232) | Proposed (L9) |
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
| Page SEO (L4, D-278): `GET /admin/seo/pages` (seo.view) → `{ items: [{ type home\|page, id, title, description, version, updatedAt }] }` for `home`, the 7 content pages and `size-guide`; `GET/PUT /admin/seo/pages/{type}/{id}` (`home/home` or `page/{slug}`; PUT seo.edit, `{ title ≤60, description ≤160, version }`, 409 `VERSION_CONFLICT`, one audit entry, empty = the page's own text); public `GET /content/page-seo` → `{ pages: { [id]: { title, description } } }` with only pages that have text. The sitemap/robots card needs nothing from you | Proposed |
| Orders (see API-CONTRACTS "Admin orders"): `GET /admin/orders` (filters, search, counts), `/counts`, `/{id}`; `POST /{id}/status` (allowed steps only, version check, courier or reason, stock back on cancel and return), `PATCH /{id}/contact`, `POST /{id}/notes`, `POST /settle`; permission codes `orders.settle`, `orders.cancel`, `orders.notes`; `ordersByStatus` and `recentOrders` on the overview | Proposed (L10–L11) |
| Every admin write: one audit entry (who, what, before → after) | Proposed |

## 9. Platform
- SMS gateway (BD numbers only) with per-number, per-IP and daily budget limits + alert (D-241). **The daily SMS budget must cover order messages too** (confirmed, shipped with tracking, cancelled — about 3 SMS per order on top of OTP codes, D-264).
- Email sending with SPF/DKIM on our domain.
- Rate limits on OTP, track, place-order (we limit too; you are the last line).
- Database backups with a tested restore.
- Production and sandbox environments with separate keys.
