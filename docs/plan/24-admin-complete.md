# PLAN — PART 24: THE COMPLETE ADMIN — APPROVED (D-310, all recommended)

User (2026-12-24): complete the admin with what a fashion shop needs, upgrade and polish the existing pages, **no SEO for products, SEO for pages** (D-309). Progress: `docs/PROGRESS.md`.

**How to answer:** "all recommended", then exceptions, for example "all recommended except Q3 B".

## 1. What decides the order: the backend

Checked on 2026-12-24 in the backend's published list of calls. No mock data in the app (D-291), so a screen can only go live when its calls exist.

| Ready in the backend | Missing in the backend |
|---|---|
| overview, orders (list, steps, contact, notes, settle), products, stock per product, categories, photos of products, page SEO, change history, sign-in | discounts, returns and refunds, customers, home page and page texts, delivery fees and shop details, staff accounts, reports, stock across all products, more product details |

A second media library and a user list exist under `/v1/admin/…`, with another answer format and probably another sign-in. We don't use them until the backend developer says how they fit.

## 2. Modules

### Part 1: can be built now
| Module | What it does |
|---|---|
| Product SEO removed | The SEO tab leaves the product editor. Product pages keep an automatic title and description, so SEO 100 still holds |
| SEO for pages | One list with home, information pages, size guide and categories; search and "own text / automatic" filter; plain-language robots summary |
| Activity | New page `/admin/activity`: who changed what and when, before → after, filter by staff member and kind. Permission `audit.view` |
| Stock | New page `/admin/stock`: low and sold-out products first, with a quick stock editor per colour and size. Uses existing calls |
| Search (Ctrl K) | Finds orders by number or phone and products by name, not only admin pages |
| Print | Packing slips for several ticked orders in one print |
| Polish | §4 |

### Part 2: needs new backend calls
| Module | What it does |
|---|---|
| Discounts | Codes (percent, fixed amount, free delivery), minimum spend, dates, total and per-phone limits, excluded sale items; flash sales with sale prices, start and end |
| Returns and exchanges | Staff open a case from an order: items, reason (size, damaged, wrong item, changed mind), received, back in stock yes/no, refund record or exchange |
| Customers | One row per phone number: orders, spent, refused parcels, last order, notes, block. Helps against fake cash-on-delivery orders |
| Content | Home page sections (add, order, hide), announcement bar, banners, information pages, FAQ, size guides |
| Settings | Delivery zones, fees, days, free-delivery amount, COD limit; shop name, phone, address, social links |
| Staff | Invite, role, deactivate, reset the authenticator. Owner only |
| Reports | Sales by day, category, product, **size and colour**, district; delivery-failed and return rate; cash per courier; CSV |
| Product details | Fabric, care, model size, details list, sale price, low-stock number; category image and size set |

### Not included
Online payment (own plan first, §17), gift cards, points, reviews, wishlist, newsletter, traffic statistics (Google Analytics has them), product import by file, several warehouses.

## 3. Batches (each stops for your review)

| Batch | Contents | Waits for |
|---|---|---|
| A | Product SEO out, SEO for pages, all shared polish (§4), overview | approval |
| B | Orders and products polish, phone layouts, search, printing | A |
| C | Activity, Stock | B |
| D | `docs/BACKEND-ADMIN.md`: every new call with fields, rules, errors and permissions, for the backend developer | approval (written first, with A) |
| E | Settings, Staff | D built by the backend |
| F | Customers, Returns | D |
| G | Discounts, flash sales, product details | D |
| H | Content | D |
| I | Reports | D |

## 4. Polish of the existing pages (from screenshots, 1440 and 390 px)

The look stays: same colours, cards and type. The shop itself doesn't change.

| Where | Now | After |
|---|---|---|
| Everywhere | ৳ looks smaller than the digits | same size and baseline |
| Everywhere | long dates ("November 29, 6:00 AM") | "Today, 9:24 AM", "Nov 29"; full date on hover |
| Editors | the save bar covers the field below it, also when nothing changed | slim bar only when something changed, with "Unsaved changes" and Discard; room below the last field |
| Menu | one flat list of 5 | groups: Sell, Catalogue, Shop, System |
| Overview | COD "↑ 7841%" | changes over 999% say "New" |
| Overview | order-status rows go nowhere; empty space under recent orders | every row opens its list; equal heights; "Needs attention" row first (to confirm, delivery failed, sold out) |
| Orders | on a phone only 2 of 7 columns are visible | cards on phones: number, customer, total, status, call button |
| Orders | 5 filters, no quick views | tabs: To confirm, To ship, On the way, Failed, All |
| Order | history says "Nothing to show for this period." | "No changes yet." |
| Order | progress is a plain list; phone is only text | step line; call, WhatsApp and copy buttons |
| Products | 7 filters always open | search, status, category, stock; the rest under "More filters" with a count |
| Product editor | one long column, status at the very bottom | two columns on desktop: text left; status, category and shop link right |
| Categories | one long table of 40+ rows | tabs Men, Women, Juniors, Sale; groups fold |
| SEO | technical robots rules, an address like `/*?*sort=*` | one plain sentence, rules behind "Show details" |

Numbers in products ("12 in stock") and courier and city in the orders list need one more field from the backend; they are in batch D.

## 5. Routes, rendering, budgets

All admin pages stay as today: per-user, never cached, `noindex`, static shell with streamed data, permission checked on the server. Performance, Accessibility and Best Practices ≥ 90 (D-154). LCP element: page heading or first card. Images: product thumbnails through `next/image`. Font: the existing one. Client JS per new page: at most what the products list loads today; editors and dialogs load on demand.

| Route | Part | Permission |
|---|---|---|
| `/admin/activity` | 1 | `audit.view` |
| `/admin/stock` | 1 | `inventory.view` |
| `/admin/discounts`, `/new`, `/[id]`, `/flash-sales`, `/flash-sales/[id]` | 2 | `promotions.*` |
| `/admin/returns`, `/[id]` | 2 | `returns.*` |
| `/admin/customers`, `/[id]` | 2 | `customers.*` |
| `/admin/content`, `/home`, `/pages/[page]`, `/size-guides/[id]` | 2 | `content.*` |
| `/admin/settings`, `/delivery` | 2 | `settings.*` |
| `/admin/staff` | 2 | `staff.*` |
| `/admin/reports` | 2 | `reports.*` |

The role table (D-149) already has all of these. No `route.ts`; every call is a handler plus a row in `staff-routes.ts` (D-297, D-299).

## 6. Structure (as today, nothing new in kind)

```
src/app/admin/(console)/<module>/page.tsx            composes only
src/components/pages/admin-<module>/                 sections, forms, table, dialogs
src/hooks/admin/<module>/                            super hook + small hooks
src/services/admin/<module>.ts                       client calls
src/lib/api-handlers/admin/staff-<module>.ts         server side of each call
src/lib/admin/<module>/                              params, formatting, rules
src/validations/api/admin/<module>-schemas.ts        contract
src/types/…/admin-<module>.ts                        all types
tests/stubs/                                         stub answers for new modules
```

- **Reused:** PageHeader, StatCard, StatLinks, Panel, DataTable, FilterBar, SearchFilter, ListPager, ListEmpty, ListSkeleton, StatusBadge, AuditTimeline, EditorTitle, StickyActions, SeoFields, GooglePreview, ConfirmDialog, Tabs, Drawer, Dialog, DatePicker, MoneyInput, form fields, Toast.
- **New shared:** `CardList` (phone version of a table), `UnsavedBar` (StickyActions extended), `ContactButtons` (call, WhatsApp, copy), `StepLine`, `MoreFilters`, `ReorderList` (up/down buttons).
- **`"use client"` leaves:** each module's filter bar, table, form and dialogs, because they react to typing and ticking; the search box; `ContactButtons` (copy); `UnsavedBar`. Pages, headers, cards and lists stay on the server.
- **Stores:** no new one for lists (URL). `admin/ui` gets nothing new. One draft store `admin/content-draft` (sessionStorage, page text only) if Q7 is A; created on the client only.
- **URL params:** lists `q, status, sort, page` as today; activity `actor, entity, page`; stock `stock, category, page`; reports `kind, from, to`; tabs `tab`.
- **Session:** unchanged. New writes use the existing guard: same origin, limits, permission, version check, one history entry.
- **Packages:** Tiptap only if Q7 is A (approved in D-165; versions checked again before installing). Nothing else.

## 7. Money rules
- Discounts and totals are calculated only by the backend; the admin sends the rule, never an amount per order.
- Orders are cash on delivery, so a refund is a **record** of money staff sent by hand (method, amount, reference). The admin can't send money.
- A refund can't be more than was paid, needs a key against double clicks, and stays in the history.
- Real money needs a human check of the return policy before use (§18.17).

## 8. What can go wrong
1. **Backend late:** Part 2 screens stay hidden. Part 1 is useful without them.
2. **Backend answers differently:** the contract check shows it at the first call; D is agreed before the backend builds.
3. **Too many screens for a small team:** the menu shows only what a role may use.
4. **A blocked customer uses another phone number:** blocking helps, it doesn't stop everyone. Staff still call before shipping.
5. **Two-step sign-in off:** customer lists make a stolen password more harmful. It must be on before Customers goes live.

## 9. Questions

| # | Question | A (recommended) | B |
|---|---|---|---|
| Q1 | **Which modules?** | All of §2, "Not included" stays out | Name the ones to drop or add |
| Q2 | **Screens before the backend is ready?** | Build Part 1 now and give the backend developer the list of calls. Build each Part 2 screen when its calls are agreed, tested with a stub in `tests/`, and hide it from the menu until the real call works | Wait: Part 2 screens only after the backend is finished |
| Q3 | **What counts as "pages" for SEO?** | Home, information pages, size guide **and categories**. Title and description now; later also share image and "hide from Google" (needs the backend) | Only home, information pages and size guide; the category search fields go away too |
| Q4 | **Search texts already saved on products?** | Ignored: every product page uses its name and description | Keep using the ones already saved, but no new ones |
| Q5 | **Discount codes need a code field in the shop.** You said the shop's design must not change | Add one small field on the bag page, in the existing style | No codes; only sale prices and flash sales |
| Q6 | **Refunds** | Staff record them; Owner or Admin approves every refund; an exchange makes a new linked order at ৳0 when prices are equal | Order managers may approve too |
| Q7 | **Editing page texts** | An editor with headings, lists, bold and links (Tiptap, loaded only in the admin) | Plain text boxes, no new package |
| Q8 | **Phone numbers that refuse parcels** | Warning on the order after 2 refused parcels; Owner or Admin can block a number, and its orders are refused with a "please call us" text (you approve the wording) | Warning only, no blocking |
