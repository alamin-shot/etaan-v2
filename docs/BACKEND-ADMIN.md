# Etaan: new admin calls

**For:** the backend developer. **From:** the Etaan frontend. **Date:** 2026-12-24.

This file adds to `BACKEND-HANDOFF.md`. Everything in its section 3 (headers, answer format, money in poisha, errors) and section 16 (limits) also applies here. Where the two files differ, this one is right: the handoff's section 18 said not to build coupons, returns and the staff, customer and report screens. **The owner now wants them.** Still not wanted: online payment, gift cards, points, reviews, wishlist, newsletter.

Nothing here blocks the launch. We build each screen when its calls are agreed, and show it in the menu when they work.

## Contents

1. Small changes to existing calls
2. Rules for every new call
3. Settings
4. Staff accounts
5. Customers
6. Returns, exchanges and refunds
7. Discount codes
8. Flash sales
9. Product details
10. Content
11. Stock over all products
12. Reports
13. Build order
14. Questions for you

## 1. Small changes to existing calls

| Call | Change | Why |
|---|---|---|
| `POST /admin/products`, `PATCH /admin/products/{id}` | We now always send `seoTitle: ""` and `seoDescription: ""`. Please make both optional, then drop them | Products have no search text of their own any more |
| `GET /catalog/products/{slug}` | Leave out `seoTitle` and `seoDescription`; we ignore them | same |
| `GET /admin/categories` | Add `seoTitle: string` (`""` when empty) to every row | Our SEO page lists categories next to pages |
| `GET /admin/orders` | Add `courier: string \| null` and `district: string` (name) to every row | Staff sort parcels by courier and place |
| `GET /admin/products` | Add `stockQty: int` (all SKUs together) to every row | "12 in stock" instead of only "in stock" |
| `GET /admin/overview` | Add `productId` to every `lowStock` row | The row can open its product |

Adding a field never breaks us: we ignore fields we don't know.

## 2. Rules for every new call

- **Permission** is checked by you on every call. No permission: 403 `FORBIDDEN`. Section 14, question 2, is about the codes.
- **Version.** Everything editable has `version`. A write sends the version staff saw; if it is old, save nothing and answer 409 `VERSION_CONFLICT`.
- **Audit log.** Every write makes one entry, as today. New `entity.type` values: `setting`, `staff`, `customer`, `return`, `refund`, `discount`, `flashSale`, `content`, `sizeGuide`. New `action` values: `approved`, `rejected`, `blocked`, `unblocked`, `invited`. **Tell us before you send a new action**: our page checks the list and refuses an unknown one.
- **Personal data** (names, phones, addresses) never goes into `changes` of the audit log.
- **Repeated clicks.** Calls marked 🔑 carry an `Idempotency-Key`. The same key again gives the same answer and changes nothing.
- **Lists** have 50 rows a page: `{ items, page, pageSize, total }`. Unknown filter values: 422.
- **Dates** in filters are Bangladesh days, both included.

## 3. Settings

| Call | Permission | Answer |
|---|---|---|
| `GET /admin/settings` | `settings.view` | `Settings` |
| `PATCH /admin/settings/store` | `settings.edit` | `Settings`; body `{ ...Store, version }` |
| `PATCH /admin/settings/delivery` | `settings.edit` | `Settings`; body `{ ...Delivery, version }` |

```ts
Settings = { store: Store & { version }, delivery: Delivery & { version } }
Store = {
  name,                                     // 1–60
  phone, email, address,                    // shown in the footer, on contact, invoice and packing slip
  openingHours,                             // 0–120
  social: { facebook, instagram, youtube, tiktok }   // https address or ""
}
Delivery = {
  zones: { id: "inside_dhaka" | "outside_dhaka", name, fee: int, etaDays: { min, max } }[],   // both, always
  freeShippingThreshold: int,               // poisha
  codMaxAmount: int                         // poisha
}
```

- Fees and amounts: poisha, a multiple of 100, not negative. `min` ≤ `max`, both 0–30.
- **An open checkout** keeps its fee until the next write; if the fee changed, answer `PRICE_CHANGED` at "Place order", as for a product price. Placed orders never change.
- New public call for the shop: `GET /content/store` → `Store` without `version`.
- Security limits (codes, tries, order limits per phone) are **not** settings. They change only with a deploy.

## 4. Staff accounts

Owner only (`staff.*`).

| Call | Permission | Answer |
|---|---|---|
| `GET /admin/staff` | `staff.view` | `{ items: StaffRow[] }`, no pages |
| `POST /admin/staff` 🔑 | `staff.create` | `StaffRow`; body `{ name, email, role }`; 409 `EMAIL_TAKEN` |
| `PATCH /admin/staff/{id}` | `staff.edit` | `StaffRow`; body `{ name, role, active, version }`; 409 `LAST_OWNER`, `OWN_ACCOUNT` |
| `POST /admin/staff/{id}/invite` | `staff.edit` | 204; sends a new invitation; 409 `ALREADY_ACTIVE` |
| `POST /admin/staff/{id}/reset-two-step` | `staff.edit` | 204; the old authenticator stops working |
| `POST /admin/auth/accept-invite` | none | 204; body `{ token, password }`; 422 `INVITE_INVALID` |

```ts
StaffRow = { id, name, email, role, status: "invited" | "active" | "inactive",
             twoStep: boolean, lastSignInAt: string | null, version }
```

- **Invitation:** you email a link `https://<domain>/admin/invite?token=…`. The token is random, works once, for 24 hours, and you store only its hash. An unknown, used and expired token give the same answer.
- Making someone inactive, changing the role or resetting two-step sign-in **ends all of that person's sessions at once**.
- There is always at least one active owner (`LAST_OWNER`). Nobody can change their own role or deactivate themselves (`OWN_ACCOUNT`).
- Password: 12–128 characters, not a common one.
- **Email is needed first** (handoff section 20, question 2). Until then accounts are made with `npm run staff`.

## 5. Customers

One customer = one phone number, made from the orders. There are no customer accounts at launch.

| Call | Permission | Answer |
|---|---|---|
| `GET /admin/customers` | `customers.view` | list of `CustomerRow` |
| `GET /admin/customers/{id}` | `customers.view` | `Customer`; 404 |
| `POST /admin/customers/{id}/notes` | `customers.edit` | `Customer`; body `{ text }`, 1–500 |
| `POST /admin/customers/{id}/block` | `customers.block` | `Customer`; body `{ blocked: boolean, reason, version }`; reason 1–200 when blocking |

Filters: `q` (name or phone), `status` (`blocked`, `refused`), `sort` (`lastOrder`, `orders`, `spent`, with `-` for descending; default `-lastOrder`), `page`.

```ts
CustomerRow = { id, name, phone, orders: int, spent: Money, refused: int, lastOrderAt, blocked: boolean }
Customer = CustomerRow & {
  version, email: string | null, firstOrderAt, blockedReason: string | null,
  addresses: Address[],                                  // the 5 newest different ones
  recentOrders: OrderRow[],                              // 10
  notes: { id, at, author, text }[]
}
```

- **`id` is your own random id, never the phone number**: it stands in the address bar and in logs.
- `name` is the one from the newest order. `spent` counts delivered orders, minus paid refunds. `refused` counts parcels that became `delivery_failed` and then `returned`.
- **Warning on an order:** add `customer: { id, refused, blocked }` to `AdminOrder`. We show a warning from 2 refused parcels.
- **Blocked number:** "Place order" answers 409 `PHONE_BLOCKED`. Check it **after** the idempotency check and before stock. Tracking and open orders keep working. The number can come back any time with `blocked: false`.
- `customers.block` is for Owner and Admin only. It is a new code.
- **Two-step sign-in must be on** before this goes live: these lists make a stolen password much worse.

## 6. Returns, exchanges and refunds

Staff open a case; customers don't do it online. Orders are cash on delivery, so **a refund here is a record of money staff sent by hand**. No call sends money.

| Call | Permission | Answer |
|---|---|---|
| `GET /admin/returns` | `returns.view` | list of `ReturnRow`; filters `q` (order number, phone), `status`, `page` |
| `GET /admin/returns/{id}` | `returns.view` | `Return`; 404 |
| `GET /admin/orders/{id}/returnable` | `returns.view` | `{ until, lines: { lineId, qty, exchangeOnly }[] }` |
| `POST /admin/returns` 🔑 | `returns.edit` | `Return`; 409 `NOT_RETURNABLE` |
| `POST /admin/returns/{id}/receive` | `returns.edit` | `Return`; body `{ lines: { lineId, restock: boolean }[], version }` |
| `POST /admin/returns/{id}/cancel` | `returns.edit` | `Return`; body `{ reason, version }` |
| `POST /admin/returns/{id}/refund` 🔑 | `returns.edit` | `Return`; asks for a refund; 409 `REFUND_TOO_HIGH` |
| `POST /admin/returns/{id}/refund/decision` | `returns.approve` | `Return`; body `{ approve: boolean, reason, version }` |
| `POST /admin/returns/{id}/refund/paid` 🔑 | `returns.edit` | `Return`; body `{ reference, version }` |
| `POST /admin/returns/{id}/exchange` 🔑 | `returns.edit` | `Return`; makes the new order; 409 `OUT_OF_STOCK`, `PRICE_DIFFERS` |

```ts
Reason = "size" | "damaged" | "wrong_item" | "changed_mind"
CreateReturn = { orderId, kind: "return" | "exchange", note,                 // note 0–500
                 lines: { lineId, qty, reason: Reason, newSkuId?: string }[] }  // newSkuId: exchange only
RefundBody = { amount: int, method: "bkash" | "nagad" | "cash", number: string | null, version }

ReturnRow = { id, number, orderId, orderNumber, kind, status, createdAt, customer: { name, phone }, itemCount }
Return = ReturnRow & {
  version, note,
  lines: { lineId, product, colour, size, qty, unitPrice, reason, restocked: boolean | null, newSkuId? }[],
  refundable: Money,                                     // the most that may still be paid back
  refund: { amount, method, number, status: "requested" | "approved" | "rejected" | "paid",
            requestedBy, decidedBy, reference, paidAt } | null,
  exchangeOrderId: string | null
}
```

`lineId`: please add a permanent `id` to every order line. `number` is `RT-` plus 8 random digits.

| Case is | May become |
|---|---|
| `open` | `received`, `cancelled` |
| `received` | `refunding` (refund asked for), `done` (exchange sent) |
| `refunding` | `done` (paid), `received` (rejected) |
| `done`, `cancelled` | nothing |

Every other step: 409 `INVALID_TRANSITION`.

**Rules**
- Only `delivered` orders, up to **7 days** after delivery.
- Items bought at a sale price: exchange only (`exchangeOnly: true`).
- The customer pays the return delivery, unless the item was damaged or wrong.
- **Every refund needs approval by Owner or Admin**, whatever the amount. `returns.approve` is for these two roles only; please take it away from the order manager.
- A refund is at most what the customer paid for the returned items, after discount, **rounded down** to whole Taka. All refunds of an order together never pass its total.
- A piece goes back into stock only when staff tick it at `receive`, and only once.
- **Exchange:** a new order linked to the old one, total ৳0, only when old and new item cost the same. Otherwise `PRICE_DIFFERS`: staff do a return and a new order. The new order holds stock like any other.
- `number` (the bKash or Nagad number) is personal data: never in the audit log.

**A human must check the shop's written return policy before this goes live.**

## 7. Discount codes

| Call | Permission | Answer |
|---|---|---|
| `GET /admin/discounts` | `promotions.view` | list of `Discount`; filters `q`, `status` (`scheduled`, `active`, `ended`, `off`), `page` |
| `GET /admin/discounts/{id}` | `promotions.view` | `Discount`; 404 |
| `POST /admin/discounts` 🔑 | `promotions.create` | `Discount`; 409 `CODE_TAKEN` |
| `PATCH /admin/discounts/{id}` | `promotions.edit` | `Discount`; 409 `CODE_LOCKED` |
| `DELETE /admin/discounts/{id}` | `promotions.delete` | 204; 409 `ALREADY_USED` |

```ts
DiscountFields = {
  code,                                    // 3–20, A–Z and 0–9; compared without regard to capitals
  kind: "percent" | "amount" | "free_delivery",
  value: int,                              // percent 1–90; amount in poisha, multiple of 100; free_delivery 0
  maxDiscount: int | null,                 // percent only
  minSpend: int | null,                    // on items, before the discount
  startsAt, endsAt: string | null,
  usageLimit: int | null, perPhoneLimit: int | null,
  excludeSaleItems: boolean,
  active: boolean
}
Discount = DiscountFields & { id, version, status, used: int, givenAway: Money }
```

**In the shop** (needs `x-cart-session`):

| Call | Answer |
|---|---|
| `PUT /cart/discount`, body `{ code }` | the bag; 422 `CODE_INVALID`, `CODE_MIN_SPEND` (with `minSpend: Money` in `meta`) |
| `DELETE /cart/discount` | the bag |

Add to the bag, `CheckoutSession.pricing` and `Order.pricing`: `discount: { code, amount: Money } | null`.

**Rules**
- **You** calculate everything. We never send an amount.
- Order of steps: item prices (with any flash sale) → code → delivery fee. Free delivery is checked on the amount **after** the code. One code per order. Round **down** to whole Taka: the total never goes below 0.
- `CODE_INVALID` is one answer for unknown, switched off, not started, ended and used up, so nobody can guess codes.
- **10 wrong codes in an hour** (per bag or IP): refuse all codes for one hour, 429 `RATE_LIMITED`.
- Check the code again when the order is placed, in the same transaction that raises `used`. If it no longer works: take it off and answer `PRICE_CHANGED`. Two orders at the same moment must never pass `usageLimit`.
- `perPhoneLimit` counts orders that aren't cancelled. A cancelled order gives its use back.
- After the first use, `code`, `kind` and `value` can't change (`CODE_LOCKED`); a used code can only be switched off (`ALREADY_USED`).

## 8. Flash sales

| Call | Permission | Answer |
|---|---|---|
| `GET /admin/flash-sales` | `promotions.view` | list of `FlashSale` without `items` |
| `GET /admin/flash-sales/{id}` | `promotions.view` | `FlashSale`; 404 |
| `POST /admin/flash-sales` 🔑 | `promotions.create` | `FlashSale`; 409 `OVERLAP` |
| `PATCH /admin/flash-sales/{id}` | `promotions.edit` | `FlashSale`; 409 `OVERLAP`, `ENDED` |
| `POST /admin/flash-sales/{id}/end` | `promotions.edit` | `FlashSale`; ends it now |
| `DELETE /admin/flash-sales/{id}` | `promotions.delete` | 204; only before it starts, else 409 `ALREADY_STARTED` |

```ts
FlashSale = {
  id, version, title, startsAt, endsAt, status: "scheduled" | "active" | "ended",
  perCustomerLimit: int,                                 // default 2 per item
  items: { productId, name, price: Money, salePrice: int }[]   // 1–200
}
```

- `salePrice` is whole Taka in poisha and lower than the product's price. A product can't be in two sales at the same time (`OVERLAP`; send the product ids in `meta.productIds`).
- Start and end happen on your clock. Our pages follow within about a minute.
- The limit per customer is checked when adding to the bag and when placing the order.

## 9. Product details

Add to `ProductWrite` and `ProductAdmin` (optional in the request until both sides are live):

```ts
details: string[],                                  // 0–10 lines, 1–120 each ("100% cotton")
care: string[],                                     // the same
modelInfo: { sizeWorn, heightCm } | null            // heightCm 80–220; sizeWorn is one of the product's sizes
```

**Category picture and size set:** add `image: { mediaId, alt } | null` to the category `Text`. The photo is uploaded like a product photo, with the permission `categories.edit`. New calls to edit size sets aren't needed yet.

## 10. Content

| Call | Permission | Answer |
|---|---|---|
| `GET /admin/content/home` | `content.view` | `{ version, sections: (Section & { id, hidden })[] }` |
| `PUT /admin/content/home` | `content.edit` | the same; the whole list, in order; at most 20 |
| `GET /admin/content/announcement` | `content.view` | `{ version, messages: string[], href: string \| null }` |
| `PUT /admin/content/announcement` | `content.edit` | the same; 0–5 messages, 1–120 each |
| `GET /admin/content/pages/{slug}` | `content.view` | `{ slug, title, description, blocks: Block[], faq, version, updatedAt }` |
| `PUT /admin/content/pages/{slug}` | `content.edit` | the same |
| `GET /admin/content/size-guides/{id}` | `content.view` | the size guide with `version` |
| `PUT /admin/content/size-guides/{id}` | `content.edit` | the same |

- `Section`, `Block` and the size guide have the shapes of the handoff's section 6.
- **Never store or return HTML.** One addition: text inside a `paragraph` and inside list items may be a list of parts, so bold and links work:

```ts
Text = string | { text, bold?: true, href?: string }[]      // href: "/path", https:, mailto: or tel:
```

- Refuse any other `href` with 422 (`javascript:` and `data:` above all). Check it yourself, even though we check it too.
- `anchorId` stays the same when a heading's text changes; it is part of links.
- Banner pictures are uploaded like product photos, with the permission `media.create`, up to 3 MB and 2,400 px a side.
- The seven page addresses are fixed. Pages can't be added or deleted.

## 11. Stock over all products

We build the first version of the stock page with today's calls. For the full one:

`GET /admin/stock` (`inventory.view`), filters `q`, `category`, `stock` (`low`, `out`), `sort` (`qty`, `name`), `page` → rows of

```ts
{ skuId, productId, productName, image: Image | null, colour, size, qty: int, threshold: int }
```

Saving stays `PATCH /admin/products/{id}/stock`.

## 12. Reports

`GET /admin/reports/{kind}?from&to` (`reports.view`). At most 366 days. `format=csv` is not needed: we make the file from the answer (`reports.export` is checked on our side **and** please on yours with `export=true`).

| `kind` | Rows `{ key, label, … }` |
|---|---|
| `sales-by-day` | `orders`, `items`, `sales`, `discount`, `refunds` |
| `sales-by-category`, `sales-by-product` | `items`, `sales` |
| `sales-by-variant` | `items`, `sales`, `productId`, `colour`, `size` |
| `sales-by-district` | `orders`, `sales`, `failed`, `returned` |
| `couriers` | `parcels`, `delivered`, `failed`, `due`, `collected`, `settled` |

- Answer: `{ from, to, rows, totals }`. Money in poisha. At most 1,000 rows, best first; then `truncated: true`.
- `sales` is counted as on the dashboard: order totals without cancelled and returned. The same period must give the same number in both places.

## 13. Build order

Each step can be connected on its own.

1. Section 1 (small changes).
2. Settings, then staff.
3. Customers, then returns.
4. Discount codes, flash sales, product details.
5. Content.
6. Stock list and reports.

For each step we need: the calls on the test server, test data, and a message that it is there.

## 14. Questions for you

1. Your server also has calls under `/v1/admin/…` (users, media) with another answer format (`{ success, statusCode, data, timestamp }`). What are they for? We don't use them. We'd like everything here in the format of the handoff, with the same staff token.
2. The permission codes `settings.*`, `staff.*`, `customers.*`, `returns.*`, `promotions.*`, `content.*`, `media.*`, `inventory.*` and `reports.*` exist in our role table. Do you already send them in `permissions` at sign-in? `customers.block` is new.
3. Can you give every order line a permanent `id` (section 6), also for orders that exist already?
4. Is there anything here you want to do differently? Tell us **before** you build it.
5. Dates for the six steps in section 13?
