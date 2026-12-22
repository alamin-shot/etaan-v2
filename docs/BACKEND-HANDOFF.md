# Etaan: backend handoff

**For:** the backend developer. **From:** the Etaan frontend (Next.js). **Date:** 2026-12-22.

**Updated 2026-12-22** after the backend's reply: your differences are now part of this file. Section 20 has the questions still open.

This file is self-contained: you can build the whole backend from it without reading the frontend code. Where the code is the final word, the file is named.

**Status.** The shop and the staff admin are built and tested against a mock backend that follows this contract. You have built against it and told us where you differ; this version includes those differences. If you want to change something, tell us first.

## Contents

1. What Etaan is
2. How the pieces connect
3. Rules for every call
4. Shared shapes
5. Customer sign-in
6. Catalogue, search and content
7. Bag
8. Checkout
9. Orders (customer)
10. Admin: sign-in and permissions
11. Admin: products, stock, photos, categories, SEO
12. Admin: orders
13. Admin: dashboard and audit log
14. Calling us: cache refresh
15. SMS and email
16. Security and limits
17. Data that needs a source (no admin screen yet)
18. Not needed at launch
19. What we need from you
20. Open questions for you
21. Suggested build order
22. Acceptance checklist
23. Appendix: districts, permissions, error codes

---

## 1. What Etaan is

An online clothing store for Bangladesh: men, women and juniors. One currency (BDT), one language (English).

- **Customers** browse, search, fill a bag, check out as a guest or signed in, and track orders. They sign in with a one-time code by SMS or email. There are no customer passwords.
- **Payment at launch** is cash on delivery (COD) only.
- **Staff** work at `<domain>/admin`: products, stock, photos, categories, page SEO, orders, invoices and packing slips, a dashboard. They sign in with email, password and a 6-digit authenticator code.

You own: the database, prices, stock, orders, accounts, tokens, SMS, email and photo storage. We own: everything the browser sees, page caching, cookies, bot checks and a first layer of rate limits.

## 2. How the pieces connect

```
Browser ──> Etaan's Next.js server ("BFF") ──> your API (BACKEND_API_URL)
                     ^                                   │
                     └── POST /api/revalidate (signed) ──┘
Staff browser ── PUT photo ──> our server ──> your API (or straight to your storage, section 11)
```

- The browser never calls your API. Only our server does, so you need no CORS for the API.
- The one possible exception is photo upload. By default photos go through our server too. Only if you turn on direct uploads does the staff browser send the file straight to your storage; **the storage host then needs CORS** for `PUT` from our site's origin, with the headers you return.
- We join `BACKEND_API_URL` and the paths in this file. If you version the API, put the version in that URL (`https://api.example.com/v1`).
- We wait **15 seconds** at most for an answer. Aim for well under 1 second.
- Public pages are cached by us. We ask you again when you tell us something changed (section 14) or when the cache runs out.

## 3. Rules for every call

### Request headers we send

| Header | When | Meaning |
|---|---|---|
| `x-request-id` | calls made for a browser request | write it to your logs, return it in errors |
| `Authorization: Bearer <accessToken>` | signed-in customer or staff | the access token you issued |
| `x-cart-session` | bag, checkout, orders | the device's bag id (a random UUID we create) |
| `Idempotency-Key` | place order | see section 8 |
| `x-storefront-key` | every call to you | the shared key that proves the call comes from us (`STOREFRONT_API_KEY`) |
| `x-client-ip` | calls made for a browser request | the visitor's or staff member's IP; `local` on a developer's computer |
| `x-client-user-agent` | staff calls made for a browser request | the browser's user agent, cut to 300 characters, for the audit log |

- We don't send cookies, or `Accept-Language`.
- **Refuse calls without the right key** when `STOREFRONT_API_KEY` is set. We refuse to start in production without it. Turn it on in this order: our side first, then yours.
- **Some calls carry no IP:** pages we render or cache on our server (the catalogue, content, an order page, the first load of an admin page) send only the key and, where needed, the token. All state-changing calls send it.
- Ignore `x-mock-fault` and `x-demo-mailbox` if you ever see them. They are for our mock.
- Lists in a query are repeated keys: `?size=M&size=L`.

### Answers

Success, `200` or `201`:

```json
{ "data": { }, "meta": { } }
```

`meta` is only used where this file says so. "204" below means no body.

Failure, with the matching HTTP status:

```json
{
  "error": {
    "status": 422,
    "code": "VALIDATION_FAILED",
    "message": "Safe text without internal details.",
    "fieldErrors": { "phone": ["invalid"] },
    "requestId": "…"
  }
}
```

- `fieldErrors` is optional. We choose what the user reads from `code`, so **codes must match exactly**.
- **Every answer is checked.** A missing field, a wrong type or an unknown word in a fixed list makes the page fail with a 500. Extra fields are ignored. "Optional" (`?`) means leave the field out, not `null`; send `null` only where this file says `| null`.

### Formats

| Thing | Format |
|---|---|
| Money | `{ "amount": 129000, "currency": "BDT" }`: whole **poisha**, ৳1 = 100, never a decimal. ৳1,290 = `129000` |
| Money in the product editor | a plain number of poisha, a multiple of 100 (whole Taka) |
| Calculated amounts | round **down** to whole Taka |
| Dates | ISO 8601 with an offset, `2026-12-22T10:15:00Z`, except token times (epoch milliseconds) |
| Days | `2026-12-22`, always a **Bangladesh** day (UTC+6) |
| Phone | `+8801XXXXXXXXX`, matching `^\+8801[3-9]\d{8}$` |
| Email | up to 254 characters, compared in lower case |
| Slug | lower-case letters, digits and single hyphens |
| Checkout and order ids | letters, digits, `_`, `-`, up to 120 |
| Product ids | `^[a-z0-9_-]{1,80}$` (lower case only) |
| Customer list pages | `page` from 1, `pageSize` 24 (max 48) |
| Admin list pages | 50 rows |

### Common error codes

`VALIDATION_FAILED` 422, `UNAUTHENTICATED` 401, `TOKEN_EXPIRED` 401, `FORBIDDEN` 403, `NOT_FOUND` 404, `RATE_LIMITED` 429, `INTERNAL` 500, `UNAVAILABLE` 503. The full list is in the appendix.

`TOKEN_EXPIRED` and `UNAUTHENTICATED` are not the same. `TOKEN_EXPIRED` makes us refresh quietly and repeat the call. `UNAUTHENTICATED` means the sign-in is gone.

## 4. Shared shapes

```ts
Money      = { amount: int >= 0, currency: "BDT" }
Image      = { src, alt, width, height }              // src: "/api/media/<mediaId>", or a full https URL on your photo host
Link       = { label, href }                          // href: a path on our site, "/c/men/shirts"
Colour     = { code, name, swatch }                   // swatch: "#1F2A44"
StockWord  = "in_stock" | "low" | "out"

ProductCard = {
  id, slug, name,
  image: Image, hoverImage?: Image,
  price: Money, compareAtPrice?: Money,               // compareAtPrice = the old, higher price
  badges: ("new" | "sale" | "flash_sale" | "best_seller")[],
  colours: Colour[],
  availability: StockWord,                            // the best size decides
  fitLabel?: string
}

Address = {
  name,                 // 1–50, letters of any language, space . ' -
  phone,                // +8801…
  email: string | null,
  divisionCode, districtCode,                         // appendix; the district must belong to the division
  area,                 // 2–100
  street,               // 3–200
  note                  // 0–200, "" when empty
}

Facets = {
  size, fit, productType, season: { code, label, count }[],
  colour: { code, label, count, swatch }[],
  price: { min: Money, max: Money }
}
```

## 5. Customer sign-in

One code flow does everything: a new phone or email creates an account, a known one signs in.

| Call | Body | Answer | Errors |
|---|---|---|---|
| `POST /auth/otp/send` | `{ channel: "sms", phone, purpose: "login" }` or `{ channel: "email", email, purpose: "login" }` | `{ resendAfter }` (seconds) | 422 |
| `POST /auth/otp/verify` | `{ channel, phone \| email, code, remember }` | `{ user, isNew, tokens }` | 422 `OTP_INCORRECT`, `OTP_INVALIDATED` |
| `POST /auth/refresh` | `{ refreshToken }` | `{ tokens }` | 401 `UNAUTHENTICATED` |
| `POST /auth/logout` | `{ refreshToken?, reason: "user" \| "expired" }` | 204, also for an unknown token | |
| `GET /auth/me` | Bearer | `{ user, session: { expiresAt } }` | 401 |
| `PATCH /account/profile` | Bearer, `{ firstName, lastName }` | `{ user }` | 401, 422 |
| `POST /account/contact/send` | Bearer, `{ channel, phone \| email }` | `{ resendAfter }` | 409 `CONTACT_IN_USE` |
| `POST /account/contact/verify` | Bearer, `{ channel, phone \| email, code }` | `{ user }` | 409 `CONTACT_IN_USE`, 422 OTP codes |

```ts
User = {
  id, firstName, lastName, name,                      // "" until the customer adds a name
  email: string | null, phone: string | null,
  emailVerified, phoneVerified, profileComplete: boolean,
  roles: ["customer"]
}
Tokens = {
  accessToken, refreshToken,                          // up to 2048 characters each
  accessExpiresAt, refreshExpiresAt,                  // epoch milliseconds
  remember: boolean                                   // the value sent at verify; keep it on refresh
}
```

**Codes**
- 6 digits, valid 10 minutes, dead after 5 wrong tries. Used once.
- A new code after 60 seconds, counted for each purpose, and at most 5 codes an hour for one phone or email. Earlier or more: 429 `RATE_LIMITED`.
- If a code can't be sent, or the day's limit is used up: 503 `OTP_UNAVAILABLE`. The same goes for the checkout and contact codes.
- Keep codes apart by purpose: `login`, `cod` (checkout) and `verify` (adding a contact). A code for one purpose never works for another.
- `OTP_INVALIDATED` covers too many tries, expired and no code at all.
- `/auth/otp/send` answers the same whether or not the account exists.
- Store codes hashed. Never write them to logs.

**Accounts**
- One account per phone and one per email. Never merge two accounts.
- Verifying a code marks that phone or email as verified.

**Tokens**
- Access token 15 minutes, refresh token 30 days.
- Each refresh token works once and gives a new pair (rotation).
- **The same refresh token again within 10 seconds: return the same new pair.** Two tabs can race; without this rule customers get signed out at random.
- After 10 seconds, reuse means the token was copied: end that whole sign-in and answer 401.
- Answer 401 or 403 on refresh only when the sign-in is really over. Use 5xx for temporary problems, because we sign the customer out on 401 and 403.

## 6. Catalogue, search and content

Public and cached by us. These calls never carry a token. **Return only products with status `active`**; a draft or archived product answers 404, exactly like one that doesn't exist.

### Categories

Three fixed levels: audience (`men`, `women`, `juniors`) → groups and collections → categories.

- A category's **id is its path**: `men`, `men/topwear`, `men/shirts`. A category's path is `<audience>/<slug>`; the group is not part of it.
- `kind` is `audience`, `group`, `category` or `collection`.
- Collections are rules, not lists: `new` (16 newest per audience), `best-sellers` (16 best per audience), `sale` (everything with an old price). There is also `sale` with no audience, for the whole shop.

```ts
CategorySummary = { id, slug, path: string[], name, kind, href, formerPaths?: string[] }
```

| Call | Answer |
|---|---|
| `GET /catalog/categories` | `(CategorySummary & { children: (CategorySummary & { children: CategorySummary[] })[] })[]` |
| `GET /catalog/categories/{path}` | `{ category: CategorySummary & { description, seoTitle?, seoDescription? }, breadcrumbs: Link[], children: CategorySummary[], facets: Facets, content?: { sections } }`; 404 |

The path keeps its slash: `/catalog/categories/men/shirts`. `content.sections` is only for the three audiences and uses the home page sections below.

### Products

| Call | Answer |
|---|---|
| `GET /catalog/products` | `ProductCard[]` with `meta.pagination = { page, pageSize, total, totalPages }` |
| `GET /catalog/products/{slug}` | `ProductDetail`; 404 |
| `GET /catalog/products/{slug}/availability` | price and stock per SKU, below; 404 |
| `GET /catalog/products/{slug}/related` | `ProductCard[]`, 12 at most; 404 |
| `GET /catalog/product-index` | `{ slug, updatedAt, formerSlugs?: string[] }[]`: **every** active product, no pages |

List filters: `category` (path), `flashSale` (sale id), `sort`, `page`, `pageSize`, `size[]`, `colour[]`, `fit[]`, `productType[]`, `season[]`, `priceMin`, `priceMax` (poisha), `inStock` (`true` or `false`). `sort` is `relevance` (default), `newest`, `best_selling`, `price_asc`, `price_desc` or `name_asc`. Values inside one filter are "or"; different filters are "and".

We send size codes back exactly as you write them (`XL`, `2-3Y`, `0-3M`). All other filter codes are sent in lower case.

```ts
ProductDetail = {
  id, slug, name, description,
  seoTitle?, seoDescription?,
  details: string[], care: string[],
  productType: { code, label }, fit?: { code, label }, season?: { code, label },
  modelInfo?: { sizeWorn, heightCm },
  colours: (Colour & { images: Image[] })[],          // at least 1 image per colour
  sizes: { code, label }[],
  skus: { id, colour, size }[],                       // colour and size are codes
  badges,
  sizeGuideId,
  categoryPaths: string[][],                          // at least one, e.g. [["men","shirts"]]
  breadcrumbs: Link[]
}

Availability = {
  skuId, price: Money, compareAtPrice?: Money, flashSaleId?,
  stock: { status: StockWord, qty? }                  // qty only when status is "low"
}[]
```

- Price and stock are not in `ProductDetail` on purpose: they have their own shorter cache.
- Stock words per SKU: `out` at 0, `low` from 1 up to the product's own low-stock limit, otherwise `in_stock`.
- `formerSlugs` and `formerPaths` are old addresses. We send visitors on with a 308. Keep them; Google links depend on it.

### Search

| Call | Answer |
|---|---|
| `GET /search?q=…` | `q` 1–100 characters plus the product filters → `ProductCard[]`, `meta.pagination` **and** `meta.facets` |
| `GET /search/suggest?q=…` | `q` from 2 characters → `{ products: (id, slug, name, image, price, compareAtPrice?)[] max 6, categories: { name, href, parentName? }[] max 5 }` |

### Size guides

| Call | Answer |
|---|---|
| `GET /catalog/size-guides` | `{ id, title }[]` |
| `GET /catalog/size-guides/{id}` | `{ id, title, diagram: "top" \| "bottom", measurements: { point, label, howTo }[], sizes: { code, label, cm: number[] }[] }`; 404 |

`point` is one of `chest, length, shoulder, sleeve, waist, hip, inseam, outseam`. `cm` has one number per measurement, in the same order.

### Content

| Call | Answer |
|---|---|
| `GET /content/navigation` | `{ audiences: { id, label, href, groups: Link[], columns: { title, links: Link[] }[], saleLinks: Link[], collectionTiles: { title, href, image }[] }[], announcement: { messages: string[], href? } }` |
| `GET /content/home` | `{ sections: Section[] }` |
| `GET /content/pages/{slug}` | `{ slug, title, description, updatedAt, blocks: Block[], faq?: { anchorId, question, answer }[] }`; 404 |
| `GET /content/page-seo` | `{ pages: { [id]: { title, description } } }`, only pages staff gave their own text |
| `GET /promotions/flash-sales/active` | `{ id, title, startsAt, endsAt, productIds: string[], href }[]`, `[]` when none |
| `GET /delivery/zones` | `{ zones: { id: "inside_dhaka" \| "outside_dhaka", name, fee: Money, etaDays: { min, max } }[], freeShippingThreshold: Money }` |
| `GET /time` | `{ now }` |

Content pages: `about`, `contact`, `faq`, `shipping`, `returns-policy`, `privacy`, `terms`.

```ts
Block =                                               // never HTML
  | { type: "heading", anchorId, level: 2 | 3, text }
  | { type: "paragraph", anchorId, text }
  | { type: "list", anchorId, ordered: boolean, items: string[] }

Section =
  | { type: "heroBanner", desktopImage, mobileImage, href, title, ctaLabel }
  | { type: "promoBanner", desktopImage, mobileImage, href }
  | { type: "tileGrid", title, tiles: { title, href, image }[] }
  | { type: "tabbedRail", title, tabs: { label, query: Rail }[] }
  | { type: "productRail", title, query: Rail, viewAllHref }
Rail = { category?, sort, pageSize: 1–24 }
```

The menu is built from your category tree, in staff order, without `hidden` categories.

## 7. Bag

Never cached. **Who owns a bag:** with a Bearer token, the customer (one bag on all devices). Without one, the `x-cart-session` id. With neither, 422. With an invalid token answer 401; never fall back to the guest bag.

| Call | Body | Answer | Errors |
|---|---|---|---|
| `GET /cart` | | `Cart` | |
| `GET /cart/count` | | `{ count }`, the sum of quantities | |
| `POST /cart/items` | `{ skuId, qty: 1–10 }`, added to the SKU's line | `Cart` | 404; 409 `OUT_OF_STOCK`, `QTY_LIMIT`, `CART_FULL` |
| `PATCH /cart/items/{lineId}` | `{ qty: 1–10 }` | `Cart` | 404; 409 `OUT_OF_STOCK`, `QTY_LIMIT` |
| `DELETE /cart/items/{lineId}` | | `Cart` | 404 |
| `POST /cart/merge` | Bearer + `x-cart-session` | `Cart` | 401 |

```ts
Cart = {
  id,
  lines: {
    lineId, skuId,
    product: { id, slug, name, image: Image },
    colour: { code, name }, size: { code, label },
    qty, maxQty,
    unitPrice: Money,
    priceChanged: { from: Money } | null,             // the price when it was added, if different now
    lineTotal: Money,                                 // 0 when it can't be bought
    status: "ok" | "sold_out" | "unavailable",
    stockStatus: StockWord
  }[],
  pricing: { subtotal: Money, total: Money },         // no delivery fee here
  warnings: { code: "QTY_REDUCED", lineId, requested, applied }[]
}
```

- Limits: 10 per line, 2 for a flash-sale item, never more than the stock, 30 lines. `maxQty` is the lowest of these.
- Always use today's price. Never accept a price from us.
- A sold-out or unpublished item stays in the bag with its status and counts as 0.
- Stock below the wanted quantity: lower it and add `QTY_REDUCED`, until the customer changes that line.
- **Merge** runs right after sign-in. Add the quantities together and empty the guest bag, so a repeat changes nothing.

## 8. Checkout

Three screens: address → payment → review. Every call carries `x-cart-session` and, when signed in, the Bearer token. Someone else's checkout answers **the same 404** as an unknown one, also when both customers use the same device.

| Call | Body | Answer | Errors (409 unless noted) |
|---|---|---|---|
| `POST /checkout/sessions` | none; uses the bag as it is now | `CheckoutSession` | `CART_EMPTY`, `OUT_OF_STOCK` |
| `GET /checkout/{id}` | | `CheckoutSession` | 404 |
| `PUT /checkout/{id}/address` | `Address` | `CheckoutSession` | `RESERVATION_EXPIRED`, `ALREADY_PLACED`, 422 |
| `POST /checkout/{id}/phone-code` | none | `{ resendAfter }` | `CHECKOUT_INCOMPLETE` |
| `POST /checkout/{id}/phone-code/verify` | `{ code }` | `CheckoutSession` | `CHECKOUT_INCOMPLETE`, 422 OTP codes |
| `PUT /checkout/{id}/payment-method` | `{ method: "cod" }` | `CheckoutSession` | `CHECKOUT_INCOMPLETE`, `COD_LIMIT`, `COD_OTP_REQUIRED`, `RESERVATION_EXPIRED`, `ALREADY_PLACED` |
| `POST /checkout/{id}/place-order` | none; header `Idempotency-Key` | `{ orderId }` | see below |

```ts
CheckoutSession = {
  id, status: "open" | "placed", orderId: string | null,
  step: "address" | "payment" | "review",             // the first screen that isn't finished
  heldUntil,                                          // in the past = no longer held
  lines: OrderLine[],                                 // at least 1
  address: Address | null,
  customer: { name, phone: string | null, email: string | null } | null,   // signed in only
  delivery: { zone, zoneName, etaDays: { min, max } } | null,              // null until the address
  pricing: { subtotal: Money, delivery: Money | null, total: Money },
  paymentMethods: { id: "cod", available: boolean }[],
  paymentMethod: "cod" | null,
  codMaxAmount: Money
}
OrderLine = { skuId, product, colour, size, qty, unitPrice, lineTotal }    // as in the bag
```

**One open checkout per owner.** Starting again continues it: same id, address kept, lines replaced by the bag, payment method cleared.

**Holding stock**
- Starting a checkout holds its items, so nobody else can buy them.
- Guest: 5 minutes, started again after each finished screen, 15 minutes at most. Signed in: 15 minutes.
- Reading a checkout never extends the hold.
- After the hold ran out, the next write takes it again if the items are still free. If not: `RESERVATION_EXPIRED`.
- Two people buying the last piece at the same moment must never both succeed. Use a transaction or a row lock.

**Delivery fee**
- The zone comes from the district: `dhaka` is `inside_dhaka`, every other district is `outside_dhaka`.
- Inside ৳80, 1–2 days. Outside ৳150, 3–5 days. Free from ৳3,000 of items.

**Phone check.** COD needs a confirmed phone: a code confirmed in this checkout for the saved number, or a signed-in customer whose verified phone is that same number. The SMS goes to the saved address's phone. We never send you a number here.

**Placing the order.** In one transaction, in this order:

1. Already placed? Return the same `orderId`, whatever the key. **One checkout makes at most one order.**
2. No `Idempotency-Key` → 422.
3. Address or payment method missing → `CHECKOUT_INCOMPLETE`.
4. Phone not confirmed → `COD_OTP_REQUIRED`.
5. 3 COD orders for this phone, or 10 for this account, in 24 hours → **429** `ORDER_LIMIT`.
6. Stock no longer free → `RESERVATION_EXPIRED` if the hold had run out, else `OUT_OF_STOCK`.
7. A price changed → save the new prices and answer `PRICE_CHANGED`. The next call may succeed.
8. Total above ৳20,000 → `COD_LIMIT`.
9. Create the order, lower the stock, end the hold, remove the ordered items from the bag.
10. After the commit, call our cache refresh with the stock tags (section 14).

The customer can press twice, reload or lose the connection after step 9. All of these must end in one order.

## 9. Orders (customer)

| Call | Who | Answer |
|---|---|---|
| `GET /orders?page=1` | Bearer | `OrderSummary[]` with `meta.pagination`, newest first, 10 a page |
| `GET /orders/{id}` | the signed-in owner, or the device that ordered (`x-cart-session`) | `Order`; anyone else 404 |
| `POST /orders/track` | public, `{ orderNumber, phone }` | `{ number, placedAt, status, timeline, courier }` |
| `POST /orders/claim` | Bearer + `x-cart-session`, `{ orderId? }` | `{ linked: orderId[] }` |

```ts
Order = {
  id, number,                                         // "ET-" + 8 random digits
  placedAt,
  status: { delivery: DeliveryStatus, money: MoneyStatus },
  timeline: { status: DeliveryStatus, at }[],         // every step so far, oldest first
  courier: Courier | null,
  paymentMethod: "cod",
  lines: OrderLine[],
  address: Address,
  delivery: { zone, zoneName, etaDays },
  pricing: { subtotal, delivery, total: Money }
}
OrderSummary = { id, number, placedAt, status, itemCount, image: Image, total: Money }
Courier = { courier: "pathao" | "steadfast" | "redx" | "paperfly" | "other",
            trackingNumber, url: string | null }      // url: https only
```

- **An order is a snapshot.** Names, photos, prices and the address stay as they were, even when the product changes or is deleted.
- The order number is random, so nobody can count our orders.
- **Track:** a wrong number and a wrong phone give the same 404. Never return a name, address, items or amounts.
- **Claim** runs after every sign-in. It links the just-placed guest order (`orderId`, proved by `x-cart-session`) and every guest order with the same **verified** phone.

### Order states

Parcel and money are tracked apart, because a parcel can be delivered days before the courier pays the shop.

| Parcel is | May become |
|---|---|
| `placed` | `confirmed`, `cancelled` |
| `confirmed` | `packed`, `cancelled` |
| `packed` | `shipped`, `cancelled` |
| `shipped` | `delivered`, `delivery_failed` |
| `delivery_failed` | `shipped`, `returned` |
| `delivered`, `returned`, `cancelled` | nothing |

| Money | When |
|---|---|
| `due` | from the start |
| `collected` | set by you when the parcel becomes `delivered` |
| `nothing_due` | set by you on `cancelled` and `returned` |
| `settled` | only through `/admin/orders/settle`, and only from `collected` |

Refuse every other step with 409 `INVALID_TRANSITION`. On `cancelled` and `returned` the pieces go back into stock, once.

## 10. Admin: sign-in and permissions

Staff accounts are separate from customer accounts. A customer token must never work on `/admin/*`, and the other way round.

| Call | Body | Answer | Errors (401) |
|---|---|---|---|
| `POST /admin/auth/login` | `{ email, password }` | `{ challengeId, expiresAt }` (epoch ms) | `INVALID_CREDENTIALS` |
| `POST /admin/auth/verify-2fa` | `{ challengeId, code }` | `{ staff, tokens }` | `CODE_WRONG`, `CODE_TOO_MANY`, `CHALLENGE_EXPIRED` |
| `POST /admin/auth/refresh` | `{ refreshToken }` | `{ tokens }` | `UNAUTHENTICATED` |
| `POST /admin/auth/logout` | `{ refreshToken?, reason: "user" \| "idle" \| "expired" }` | 204 | |
| `GET /admin/auth/me` | Bearer | `{ staff, session: { expiresAt } }` | `TOKEN_EXPIRED`, `UNAUTHENTICATED` |
| `PATCH /admin/me/preferences` | Bearer, `{ theme: "light" \| "dark" \| "system" }` | `{ staff }` | |

```ts
Staff = { id, name, email, role, permissions: string[], theme: "light" | "dark" | "system" | null }
```

- `challengeId` is 16–128 characters, lives 5 minutes and ends after 5 wrong codes.
- The code is a standard authenticator code (TOTP).
- A wrong email and a wrong password give the same answer in the same time.
- After failed sign-ins, delay the answer by 0, 0, 1, 2, 4, then 8 seconds, counted per account and `x-client-ip` for 15 minutes.
- `tokens` has the same shape as for customers, with `remember: false`. Access 15 minutes. **The whole sign-in ends 8 hours after it began**; a refresh never extends that. Rotation and the 10-second rule are the same.
- Hash passwords with Argon2id or bcrypt. Store TOTP secrets encrypted.

**Permissions.** Codes are `module.action`, for example `products.edit`. We hide buttons with them; **you must check them on every call** (403 `FORBIDDEN`). The matrix is in the appendix. If you take away a permission or switch off an account, it must stop working on the next call.

## 11. Admin: products, stock, photos, categories, SEO

**Version check.** Products, categories, page SEO and orders carry a `version`. We send back the one we loaded. If it is no longer current, answer 409 `VERSION_CONFLICT` and save nothing. Each save adds 1, except an order note.

### Products

| Call | Permission | Answer |
|---|---|---|
| `GET /admin/products` | `products.view` | list, below |
| `GET /admin/products/options` | `products.view` | choices, below |
| `GET /admin/products/export` | `products.export` | `{ items }`, 5,000 at most; the list's filters without `page`, or `ids=a,b` |
| `POST /admin/products/bulk` | `products.edit` | `{ updated: { id, slug }[] }`, only those that changed |
| `POST /admin/products` | `products.create` | `ProductAdmin`; 409 `SLUG_TAKEN` |
| `GET /admin/products/{id}` | `products.view` | `ProductAdmin`; 404 |
| `PATCH /admin/products/{id}` | `products.edit` | `ProductAdmin`; 409 `VERSION_CONFLICT`, `SLUG_TAKEN` |
| `DELETE /admin/products/{id}` | `products.delete` | 204; 409 `NOT_DELETABLE` |
| `POST /admin/products/{id}/duplicate` | `products.create` | a draft copy, slug `-copy`, `-copy-2`… |
| `PATCH /admin/products/{id}/stock` | `inventory.edit` | `{ stock }`; 409 `STOCK_CHANGED` |

List filters: `q`, `status`, `category`, `type`, `season`, `fit`, `stock` (`in_stock`, `low`, `out`), `sort` (`name`, `price`, `updated`, with `-` in front for descending; default `-updated`), `page`.

```ts
ProductList = {
  items: {
    id, slug, name, status: "draft" | "active" | "archived",
    price: Money, image: Image | null, category: { id, name },
    stock: StockWord, skuCount, updatedAt, deletable: boolean
  }[],
  page, pageSize, total,
  summary: { total, active, lowStock, outOfStock }    // whole catalogue, whatever the filters
}

ProductFields = {
  name,                       // 2–120
  slug,
  description,                // 1–2000
  categoryId,                 // "men/shirts"
  ageGroup: string | null,    // "juniors/boys", "juniors/girls", "juniors/baby"; Juniors only
  productType, fit: string | null, season: string | null,
  status,
  colours: string[],          // 1–6 codes, no doubles
  sizes: string[],            // 1–20, from the category's size set
  price: int, compareAtPrice: int | null,             // poisha, multiple of 100; the old price is higher
  seoTitle,                   // 0–60, "" = use the name
  seoDescription,             // 0–160, "" = use the description
  lowStockThreshold: int      // 0–99, default 5
}
ProductWrite = ProductFields & { photos: { mediaId, colour, alt }[] }      // PATCH adds { version }
ProductAdmin = ProductFields & {
  id, version, deletable, formerSlugs: string[], updatedAt,
  photos: { mediaId, colour, alt, url, width, height }[],
  stock: { colour, size, qty }[]                      // every colour × size
}

BulkBody = { action: "publish" | "archive", ids } | { action: "setCategory", ids, categoryId }   // 1–100 ids; categoryId is one of editorCategories, never an age group (422)
ExportRow = the list row without image, skuCount and deletable,
            plus { type, fit, season, compareAtPrice: Money | null, colours: string[], sizes: string[] }
Options = {
  categories, types, seasons, fits: { value, label }[],
  editorCategories: { value, label, sizeSet }[],
  ageGroups: { value, label, sizeSet: string | null }[],
  colours: { value, label, swatch }[],
  sizeSets: { [name]: string[] }
}
```

- Product stock word in the admin: `out` when every size is 0, `low` when at least one size is between 1 and the product's limit, otherwise `in_stock`. Each `summary` number must equal the `total` of the matching filtered list.
- Only a draft that was **never published** can be deleted. Everything else is archived.
- When the slug of a product that was ever public changes, keep the old one in `formerSlugs`.
- An `active` product needs at least one photo for every colour. If not: 422 with `fieldErrors.photos`. A bulk publish skips such products instead.
- New SKUs start at stock 0. A SKU id must stay the same for the life of that colour and size.

**Stock.** Body `{ changes: { colour, size, from, to }[] }`, 1–400 changes, `to` 0–9,999. `from` is the number staff saw. If any `from` is wrong, because an order came in meanwhile, save **nothing** and answer 409 `STOCK_CHANGED`. This does not change the product's `version`.

### Photos

1. `POST /admin/media/upload-url` (`products.edit`), `{ contentType: "image/webp", bytes, width, height }`, at most 3 MB and 2,000 px a side → `{ mediaId, upload: { url, method: "PUT", headers }, expiresAt }`. Valid 15 minutes. `mediaId` matches `^med_[a-z0-9]{10,40}$`.
2. The browser sends the bytes to `upload.url` with exactly `upload.headers`. There are two ways:
   - **Through our server (default):** answer with `upload.url` = `/admin/api/media/{id}/upload` and `headers` = `{ "Content-Type": "image/webp" }`. We then call `PUT /admin/media/{id}/upload` on you with `{ contentType: "image/webp", data }` (`data` in base64); answer 204, or 422 when it isn't the announced photo.
   - **Straight to storage** (`MEDIA_DIRECT_UPLOAD=true` on your side): a short-lived https address on your upload host. We must set that host in `MEDIA_UPLOAD_ORIGIN`.
3. `POST /admin/media/{id}/confirm` → `{ mediaId, url, width, height }`. Check that the file really is the announced WebP. Unknown or expired: 404.
4. The product is saved with `photos`: 8 per colour at most, in display order, the first one per colour is the main photo. `alt` is 1–200 characters. An unknown or unconfirmed `mediaId` is a 422.

**Showing photos.** Without a public photo host, use `/api/media/{id}` as the photo's URL. We fetch it from `GET /media/{id}` (public, no token) → `{ contentType: "image/webp", data }`, 404 for an unknown or unconfirmed one. With a public host, use full https URLs and tell us the host for `MEDIA_PUBLIC_ORIGIN`; both media settings accept only https. Either way a photo's URL is permanent and safe to cache for a long time: a new photo gets a new URL. Remove unused photos on your own schedule.

### Categories

| Call | Permission | Answer |
|---|---|---|
| `GET /admin/categories` | `categories.view` | `{ items: Row[], groups: { value, label }[], sizeSets: string[] }`, in menu order |
| `GET /admin/categories/{path}` | `categories.view` | `Detail`; 404 |
| `POST /admin/categories` | `categories.create` | `Detail`; 409 `SLUG_TAKEN` |
| `PATCH /admin/categories/{path}` | `categories.edit` | `Detail`; 409 `VERSION_CONFLICT`, `SLUG_TAKEN` |
| `DELETE /admin/categories/{path}` | `categories.delete` | 204; 409 `NOT_EMPTY` |
| `POST /admin/categories/move` | `categories.edit` | 204; body `{ id, direction: "up" \| "down" }` |

```ts
Row    = { id, kind, name, parentId: string | null, depth, hidden, scope: "full" | "text", productCount, deletable }
Text   = { name, description, seoTitle, seoDescription }                   // max 60, 1000, 60, 160
Detail = Text & { id, kind, parentId, hidden, scope, productCount, deletable,
                  slug, sizeSet: string | null, version, formerPaths: string[] }
Create = Text & { parentId, slug, sizeSet }           // parentId is a group; starts hidden, last in its group
Update = Text & { slug, hidden, version }
```

- `scope: "full"`: normal categories, everything can change. `scope: "text"`: audiences, groups, age groups and collections, only their texts change.
- A new slug moves the category **and its products** to the new path and keeps the old one in `formerPaths`. The path of a deleted category may be used again; a former path of a category that still exists may not.
- The slug `admin` is not allowed.
- Only an empty `full` category can be deleted. Count products of every status.

### Page SEO

| Call | Permission | Answer |
|---|---|---|
| `GET /admin/seo/pages` | `seo.view` | `{ items: PageSeo[] }`: `home`, the 7 content pages, `size-guide` |
| `GET /admin/seo/pages/{type}/{id}` | `seo.view` | `PageSeo`; 404 |
| `PUT /admin/seo/pages/{type}/{id}` | `seo.edit` | `PageSeo`; body `{ title, description, version }`; 409 `VERSION_CONFLICT` |

`PageSeo = { type: "home" | "page", id, title, description, version, updatedAt: string | null }`. `version` starts at 1 for a page nobody has edited. Title up to 60, description up to 160; empty means "use the page's own text".

## 12. Admin: orders

| Call | Permission | Answer |
|---|---|---|
| `GET /admin/orders` | `orders.view` | `{ items: OrderRow[], page, pageSize, total, counts }`, newest first |
| `GET /admin/orders/counts` | `orders.view` | `counts` |
| `GET /admin/orders/{id}` | `orders.view` | `AdminOrder`; 404 |
| `POST /admin/orders/{id}/status` | see below | `AdminOrder`; 409 `VERSION_CONFLICT`, `INVALID_TRANSITION` |
| `PATCH /admin/orders/{id}/contact` | `orders.edit` | `AdminOrder`; 409 `VERSION_CONFLICT`, `ORDER_SHIPPED`, `FEE_WOULD_CHANGE` |
| `POST /admin/orders/{id}/notes` | `orders.notes` | `AdminOrder`; body `{ text }`, 1–500 |
| `POST /admin/orders/settle` | `orders.settle` | `{ updated: id[] }`; body `{ ids }`, 1–100 |

Filters: `q` (order number or phone), `status`, `payment` (money status), `from`, `to` (days, both included), `page`.

```ts
OrderRow   = { id, number, placedAt, status, customer: { name, phone }, itemCount, total: Money }
counts     = { toConfirm, toShip, onTheWay, failed }  // placed, packed, shipped, delivery_failed; all orders
AdminOrder = Order & { version, guest: boolean, cancelReason: string | null,
                       notes: { id, at, author, text }[] }                 // newest first

StatusBody = { to: "confirmed" | "packed" | "delivered" | "delivery_failed" | "returned", version }
           | { to: "shipped", version, courier: Courier }
           | { to: "cancelled", version, reason }     // 1–200
```

- Permission per step: `confirmed` needs `orders.approve`. Cancelling an order that is no longer `placed` needs `orders.cancel`. Everything else needs `orders.edit`.
- A refused step is also written to the audit log (`refusedStatus`).
- **Contact** (`{ version, address }`) can change until the parcel ships. A district with another delivery fee is refused with `FEE_WOULD_CHANGE`, because the customer agreed to the total.
- **Notes** don't change the version.
- **Settle** means the courier has paid the shop. Only `collected` orders change; skip the rest without an error.

We make the invoice and packing slip from `AdminOrder`. You don't build any PDF.

## 13. Admin: dashboard and audit log

`GET /admin/overview?range=today|7d|30d|custom&from&to` (`overview.view`), default `7d`. `from` and `to` only with `custom`.

```ts
Overview = {
  period: { from, to },
  kpis: { key, format, value, previous, count? }[],
  revenue: { date, value, previous }[],               // one per day, poisha
  topProducts: { id, name, sold }[],                  // 5
  ordersByStatus: { status, count }[],                // all 8 states, orders placed in the period
  recentOrders: OrderRow[] | null,                    // the 5 newest of all; null without orders.view
  lowStock: { id, name, left, threshold }[],          // 5; one row per product, name "Oxford shirt · M"
  recentActivity: AuditEntry[]                        // the 5 newest
}
```

| `key`, in this order | `format` | Meaning |
|---|---|---|
| `sales` | `money` | order totals, without cancelled and returned |
| `orders` | `count` | all orders placed in the period |
| `aov` | `money` | sales ÷ the orders counted in sales |
| `returnRate` | `percent` | returned ÷ all orders, one decimal |
| `codDue` | `money` | totals still `due`; `count` = how many orders |

`previous` is the same figure for the period just before, of equal length.

`GET /admin/audit?page&pageSize&entity&entityId&actor` (`audit.view`) → `{ items: AuditEntry[], page, pageSize, total }`.

```ts
AuditEntry = {
  id, at, actor: { id, name, role },
  action: "created" | "updated" | "deleted" | "changedStatus" | "changedStock"
        | "addedNote" | "refusedStatus" | "signedIn" | "signedOut",
  entity: { type, id, label },                        // type: "product", "category", "order", "staff"…
  changes: { field, before: string | null, after: string | null }[],       // up to 50
  ip: string | null, userAgent: string | null
}
```

Every staff write makes exactly one entry (a bulk action makes one per changed product). Never store passwords, codes, tokens, or a customer's old and new contact details: for a contact change, name the field and leave `before` and `after` null. Nobody can edit or delete entries.

## 14. Calling us: cache refresh

We cache public pages, so tell us when something changes.

```
POST https://<shop-domain>/api/revalidate
Content-Type: application/json
x-timestamp: <Unix seconds>
x-signature: sha256=<hex HMAC-SHA256 of "<timestamp>.<raw body>" with REVALIDATE_SECRET>

{ "tags": ["stock:prd_1", "listing"] }
```

```js
import { createHmac } from "node:crypto";

const body = JSON.stringify({ tags: ["stock:prd_1", "listing"] });
const timestamp = Math.floor(Date.now() / 1000).toString();
const signature = createHmac("sha256", process.env.REVALIDATE_SECRET)
  .update(`${timestamp}.${body}`)
  .digest("hex");
// Send exactly this `body` string; sign what you send.
```

Check your code with this example: secret `test-secret`, timestamp `1798000000`, body `{"tags":["stock:prd_1","listing"]}` gives
`6f5700291f5ec12d2b0d359d89fb9a50e56c2eacebb10eb07970e1087b6a5add`.

- 1–64 tags a call, body up to 8 KB, your clock within 5 minutes, 60 calls a minute.
- Answers: 204 done, 401 bad signature or clock, 422 bad body, 429 too many, 404 the secret isn't set on our side.
- Call it **after** your database commit. On 429, 5xx or no answer, try again a few times with growing waits.
- Leave `immediate` out. Price, stock and "does it exist" tags always refresh at once.

| What changed | Tags |
|---|---|
| Stock of a product (order placed, cancelled, returned, import) | `stock:<productId>`, `listing` |
| Price, or a flash sale starting or ending | `price:<productId>`, `stock:<productId>`, `listing`, `home` |
| Product created, edited, published, archived | `product:<id>`, `product-slug:<slug>` (and the old slug), `price:<id>`, `stock:<id>`, `product-index`, `listing`, `home`, `nav`, `sitemap`, `llms` |
| Category | `category:<path>`, `facets:<path>`, `category-index`, `listing`, `home`, `nav`, `sitemap`, `llms` |
| Home page | `home` |
| Audience landing page | `landing:<audience>` |
| Content page | `page:<slug>` |
| Size guide | `size-guide:<id>`, `size-guide-page` |
| Menu, announcement bar | `nav`, `announcement` |
| Page SEO | `page-seo` |
| Delivery fees, delivery days, free-delivery amount | `settings:delivery` |

When staff change something in our admin, we refresh these ourselves. You call us for everything that happens on your side: **every placed order**, imports, scheduled sales, direct database changes.

## 15. SMS and email

You send all messages. We never talk to an SMS or email provider.

| Message | When | How |
|---|---|---|
| Sign-in code, contact code | on request | the channel asked for |
| Checkout phone code | on request | SMS |
| Order confirmed | staff confirm the order | SMS, plus email if the customer gave one |
| Order shipped, with tracking | becomes `shipped` | same |
| Order cancelled | becomes `cancelled` | same |
| New order | an order is placed | email to the shop |
| SMS budget nearly used | your daily limit | email to the shop |

- A failed message must never undo an order or a status change. Send from a queue, with retries, and never send the same message twice.
- SMS only to Bangladesh mobile numbers.
- The daily SMS budget covers codes **and** order messages. The numbers come from the owner.
- Email needs SPF, DKIM and DMARC on the shop's domain.
- The owner approves the text of every message.

## 16. Security and limits

We check origin, bots and rate limits before we call you. **You are the last line**: treat every value from us as untrusted and enforce the business limits yourself.

| Our limits | |
|---|---|
| Send a code | 3 per 10 minutes per phone or email + IP |
| Check a code | 5 per 10 minutes per phone or email |
| Staff sign-in | 5 per 15 minutes per account, 20 per hour per IP, 200 per hour in total |
| Search | 60 per minute per IP |
| Bag changes | 60 per minute per IP, 30 per bag |
| Start checkout | 30 per hour per IP, 10 per 10 minutes per bag |
| Place order | 60 per hour per IP, 5 per minute per bag |
| Track an order | 10 per 10 minutes per IP, 5 per order number |
| Staff writes | 60 per minute per person (photos 200) |

**Our limiter lets requests through when its own service is down**, so that customers can still shop. That includes SMS sending. You must therefore enforce, on your side: SMS per number, SMS per day in total, order limits, code tries, and tracking attempts per order number.

Also required:

- All money is worked out by you, from your own data. We only send SKU ids and quantities.
- Secrets, tokens, codes and full addresses never appear in logs or error messages.
- Access and refresh tokens stored hashed (or signed, for access tokens, with a way to end a sign-in at once).
- HTTPS only. The database is not reachable from the internet.
- Daily backups, with a restore you have really tried.
- Separate test and live environments, databases and keys.

## 17. Data that needs a source (no admin screen yet)

The launch admin has no screens for these. Please agree with the owner how each is filled (a seed file, a script or your own tool):

- staff accounts, roles and authenticator setup (you make these with `npm run staff`)
- the three audiences, groups, age groups and collections
- colours, size sets, product types, fits and seasons
- size guides
- home page, audience landing pages, announcement bar, content pages and FAQ
- flash sales
- delivery fees, delivery days and the free-delivery amount
- the `details`, `care` and `modelInfo` texts of a product (the editor doesn't have them)

Codes the mock uses, as a starting point:

- **Size sets:** `men-tops` S–XXL, `men-bottoms` 30–38, `women-tops` XS–XL, `women-bottoms` 26–34, `kids` 2-3Y to 10-11Y, `baby` 0-3M to 18-24M.
- **Size guides:** `men-tops`, `men-bottoms`, `women-tops`, `women-bottoms`, `kids-tops`, `kids-bottoms`, `baby-tops`, `baby-bottoms`.
- **Product types:** `shirt`, `t-shirt`, `polo`, `panjabi`, `top`, `kurti`, `dress`, `trousers`, `jeans`.
- **Fits:** `slim`, `regular`, `relaxed`, `oversized`. **Seasons:** `summer`, `winter`, `eid`, `all_season`.

All products, orders, texts and measurements in our mock are samples. Don't import them as real data.

## 18. Not needed at launch

The newsletter form is switched off: it needs confirm and unsubscribe pages first. You store addresses as `pending` and send nothing, which is fine.

Don't build these now: online payment (SSLCommerz, bKash, Nagad) and its webhooks, coupons, wishlist, gift cards, loyalty points, online returns, reviews, newsletter, back-in-stock alerts, Google and Facebook sign-in, customer passwords, saved address books, admin screens for staff, customers and reports.

Online payment comes later, so leave room for more payment methods and a payment record beside the order.

Our internal documents still describe some of these. Where they differ from this file, this file is right.

Never build these paths; they belong to our mock: `/demo/*`.

## 19. What we need from you

| | What |
|---|---|
| 1 | Your answers to the open points in section 20 |
| 2 | A test API address with test data, then the live address |
| 3 | The region your server is in (we place ours near it) |
| 4 | The public photo host and the upload host, only if you use them |
| 5 | A test staff account per role, with a way to get authenticator codes |
| 6 | A way to read test SMS codes without a real phone |
| 7 | Dates for each step in section 21 |

`REVALIDATE_SECRET` and `STOREFRONT_API_KEY` are two different long random values (32 characters or more) per environment, the same on both sides, shared through a password manager. Never send it by email or chat, and never put it in the code.

## 20. Open questions for you

1. Do you follow the 10-second rule for refresh tokens (section 5)?
2. Is an early or a 6th code answered with 429 `RATE_LIMITED`, as section 5 now says?
3. Which SMS and email services do you use, and what are the daily limits?
4. Who fills the data in section 17, and how?
5. Where does the API run, and who watches it when something breaks? You suggest a private network; our site is planned on Vercel, which normally calls you over the public internet. So plan on https plus the shared key, unless we agree on a private connection.
6. When can we have the address of a test server?

## 21. Suggested build order

Each step can be connected and tested on its own.

1. **Base:** environments, answer format, errors, logging, `/time`, `/delivery/zones`.
2. **Catalogue:** categories, products, availability, search, size guides, content, and the signed cache refresh.
3. **Staff:** sign-in with 2FA, permissions, audit log, products, stock, photos, categories, page SEO.
4. **Customers:** codes, tokens, profile.
5. **Bag and checkout:** bag, merge, stock holds, place order.
6. **Orders:** customer pages, tracking, claim, admin orders, dashboard, messages.
7. **Together:** the full test in section 22, a load test, a restore test.

## 22. Acceptance checklist

- [ ] Every answer in this file matches in names, types and codes
- [ ] Drafts and archived products give 404 everywhere in the shop
- [ ] A changed slug or category path still reaches the right page
- [ ] The same refresh token twice within 10 seconds gives the same pair; after that, the sign-in ends
- [ ] Two customers buying the last piece: exactly one order
- [ ] Place order twice, at the same time and with different keys: exactly one order
- [ ] A price change during checkout gives `PRICE_CHANGED`, then the order can be placed
- [ ] A 4th COD order for one phone in 24 hours gives `ORDER_LIMIT`
- [ ] Total above ৳20,000 gives `COD_LIMIT`; items of ৳3,000 deliver free
- [ ] A call without the right `x-storefront-key` is refused, on every path
- [ ] Someone else's order or checkout gives the same 404 as an unknown one
- [ ] Every step not in the order table is refused and logged
- [ ] Cancel and return put stock back once
- [ ] Each staff role can do what the appendix says, and nothing more, when calling the API directly
- [ ] Staff sign-ins end after 8 hours
- [ ] A stock change made by an order shows in the shop at the next visit
- [ ] SMS limits hold even when our own limits are switched off
- [ ] A failed SMS doesn't undo an order
- [ ] No codes, tokens or passwords in the logs
- [ ] A backup was restored successfully

## 23. Appendix

### Divisions and districts (64)

| Division | District codes |
|---|---|
| `barishal` | barguna, barishal, bhola, jhalokathi, patuakhali, pirojpur |
| `chattogram` | bandarban, brahmanbaria, chandpur, chattogram, coxs-bazar, cumilla, feni, khagrachhari, lakshmipur, noakhali, rangamati |
| `dhaka` | dhaka, faridpur, gazipur, gopalganj, kishoreganj, madaripur, manikganj, munshiganj, narayanganj, narsingdi, rajbari, shariatpur, tangail |
| `khulna` | bagerhat, chuadanga, jashore, jhenaidah, khulna, kushtia, magura, meherpur, narail, satkhira |
| `mymensingh` | jamalpur, mymensingh, netrokona, sherpur |
| `rajshahi` | bogura, chapai-nawabganj, joypurhat, naogaon, natore, pabna, rajshahi, sirajganj |
| `rangpur` | dinajpur, gaibandha, kurigram, lalmonirhat, nilphamari, panchagarh, rangpur, thakurgaon |
| `sylhet` | habiganj, moulvibazar, sunamganj, sylhet |

### Roles and permissions used at launch

V = `view`, C = `create`, E = `edit`, D = `delete`, X = `export`, A = `approve`. A dash means no access. `owner` has every permission.

| Module | admin | catalogManager | orderManager | support | contentEditor | viewer |
|---|---|---|---|---|---|---|
| `overview` | V | V | V | V | V | V |
| `products` | VCEDX | VCEDX | V | V | V | V |
| `categories` | VCED | VCED | – | – | VE | V |
| `inventory` | VEX | VE | VE | V | – | V |
| `orders` | VEXA | V | VEA | V | – | V |
| `seo` | VCEDX | VE | – | – | VCED | V |
| `audit` | V | – | – | – | – | – |
| `orders.notes` | yes | – | yes | yes | – | – |
| `orders.settle` | yes | – | – | – | – | – |
| `orders.cancel` | yes | – | – | – | – | – |

Return the codes written out: `["overview.view", "products.view", …]`. The full matrix, with modules planned for later, is in `src/config/admin/role-matrix.ts`.

### Error codes by area

| Area | Codes |
|---|---|
| Common | `VALIDATION_FAILED` 422, `UNAUTHENTICATED` 401, `TOKEN_EXPIRED` 401, `FORBIDDEN` 403, `NOT_FOUND` 404, `RATE_LIMITED` 429, `INTERNAL` 500, `UNAVAILABLE` 503 |
| Customer sign-in | `OTP_INCORRECT` 422, `OTP_INVALIDATED` 422, `OTP_UNAVAILABLE` 503, `CONTACT_IN_USE` 409 |
| Staff sign-in | `INVALID_CREDENTIALS`, `CODE_WRONG`, `CODE_TOO_MANY`, `CHALLENGE_EXPIRED`, all 401 |
| Bag | `OUT_OF_STOCK`, `QTY_LIMIT`, `CART_FULL`, all 409 |
| Checkout | `CART_EMPTY`, `OUT_OF_STOCK`, `RESERVATION_EXPIRED`, `ALREADY_PLACED`, `CHECKOUT_INCOMPLETE`, `COD_LIMIT`, `COD_OTP_REQUIRED`, `PRICE_CHANGED`, all 409; `ORDER_LIMIT` 429 |
| Admin catalogue | `VERSION_CONFLICT`, `SLUG_TAKEN`, `NOT_DELETABLE`, `NOT_EMPTY`, `STOCK_CHANGED`, all 409 |
| Admin orders | `VERSION_CONFLICT`, `INVALID_TRANSITION`, `ORDER_SHIPPED`, `FEE_WOULD_CHANGE`, all 409 |

`ORDERS_PAUSED` and `NOT_REPLAYED` are made by our own server. Don't use them for anything else.

### Where the exact rules live in our code

| What | Where |
|---|---|
| Checks for every answer | `src/validations/api/` |
| A working example of every call | `src/mocks/` |
| Order steps | `src/lib/orders/order-transitions.ts` |
| Signature check | `src/lib/security/` and `src/lib/api-handlers/revalidate-tags.ts` |
| Tag names | `src/lib/cache/cache-tags.ts` |
