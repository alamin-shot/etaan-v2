# PLAN — PART 7: ADMIN DASHBOARD (proposal, NOT approved, NO code)

> **D-269 (2026-12-19): the admin moved to `<domain>/admin`.** Wherever this plan says `admin.<domain>`, `admin.localhost` or "admin host", read `/admin` on the shop's domain; staff cookies are `__Secure-adm_*` with Path=/admin and SameSite=Strict; the staff API is `/admin/api/*`. Details: `docs/plan/19-admin-path-move.md`.
> **D-238 (2026-12-16): English-only store.** Routes live in `src/app/(shop)/` with no language prefix; Bangla is removed. This plan is updated to match; the original bilingual reasoning is kept in DECISIONS (D-031, D-066, D-071, marked superseded).

- **Status:** waiting for approval. Nothing is installed or created.
- **Built on:**
  - architecture and data flow: D-001, D-002, D-007, D-008, D-011, D-016–D-020, D-074;
  - auth and security: D-086–D-096 (Part 3), D-115–D-124 (Part 6);
  - money rules: D-097–D-105 (Part 4).
- **Tags used in this document:**
  - **[V]** = verified, with the source named;
  - **[U]** = unverified (D-124: stays marked until its milestone).

---

## 0. STOP: conflicts found in the proposed defaults

**Rule:** "log them unless they conflict, then STOP and tell me."

| Proposed default | Logged now? | Why |
|---|---|---|
| D-148 staff accounts, 2FA, BotID, short sessions | **Yes** (lifetimes = §6 proposal, still to approve) | No conflict. BotID on staff login fits §14.6: it is a login. |
| D-149 RBAC, 7 roles, server-side checks | **Yes** | Matches §12.13. |
| D-150 audit log | **Yes** | — |
| D-151 same data flow, `src/mocks/admin/`, contracts | **Yes** | Matches §11 and D-001. |
| D-154 admin performance | **Yes** (budgets = §10, still to approve) | — |
| **D-147** `/admin` in the same project, no language prefix | **NO, held** | **C-1:** D-066 (then) put a language prefix on *every* URL (superseded by D-238: no prefixes now). **C-2:** a strong security reason to use a separate origin (see §2). |
| **D-152** business settings admin-editable | **NO, held** | **C-3:** some of the listed numbers are **security limits our own BFF enforces** (OTP caps D-120, rate limits D-090, lockouts D-122, login delays D-121). Making them editable in a web form means a stolen staff account can switch protections off. See §8. |
| **D-153** `updateTag`/`revalidateTag` within seconds | **NO, held** | **C-4:** `updateTag` **only works inside Server Actions** **[V]** (next@16.4.6 `dist/docs/.../functions/updateTag.md`: "can only be called from within Server Actions. It cannot be used in Route Handlers"). D-151 sends every admin write through `/admin/api/*` route handlers, so `updateTag` is impossible there. The fix is in §9. |

**Small citation slips in the prompt** (I used the correct ids; nothing to decide):

| Prompt cited | Correct id | Topic |
|---|---|---|
| D-135 | **D-137** | fit, product type, season facets |
| D-133 | **D-135** | audience landing pages |
| D-138 | **D-139** | navigation tiles and home sections |
| D-140 | **D-119** | flash-sale per-customer limit |
| D-055 (as "delivery fees") | **D-048** | D-055 is "numbers live in `src/config/business/`" |
| D-081 (as "zones") | **D-083** | D-081 is the address dropdowns |

**Docs disagree (§22.4):** `docs/plan/05` milestone 0 still says "`create-next-app` 16.5". D-127 says the scaffold is hand-written, and D-133 pins next **16.4.6**. I have not edited Part 5 (not asked). Question G-8 asks for permission to fix it.

---

## 1. What the admin covers (scope)

Full create/read/update/delete for everything the storefront shows, plus the owner's tools for running the shop. **17 modules** (§5; 16 SEO & GEO center and 17 Traffic & analytics in §18, D-231). Owner = super admin (§18):
- overview;
- products;
- categories, collections and navigation;
- inventory;
- orders;
- returns;
- customers;
- promotions;
- content (CMS);
- media;
- newsletter;
- settings;
- staff and roles;
- audit and security;
- reports.

**Not in scope:**
- payment-provider dashboards (the backend owns providers, D-097);
- email templates (the backend sends email, D-104);
- a public API for other apps.

---

## 2. Where the admin lives (D-147 options): your choice, question G-1

### The strong reason (security)

Today the storefront runs **third-party scripts** (GA4, Meta Pixel; D-046) and a CSP with `'unsafe-inline'` (D-086).

If the admin shares the storefront's **origin** (same domain):
- any script that runs on a storefront page (a compromised third-party script, or one XSS bug) can send `fetch('/admin/api/...')` requests;
- the browser **automatically attaches the staff cookies** to those requests;
- `httpOnly` stops the script from **reading** the cookies, but not from **using** them;
- cookie `Path` is **not** a security boundary inside one origin.

So in option A, one storefront bug could become "delete products" or "export customers".

### Options

| Option | What it is | Security | Effort |
|---|---|---|---|
| **A** | Same project, same domain, `/admin` | Weakest: shares the origin with GA4/Pixel and `'unsafe-inline'` | Lowest |
| **B (recommended)** | **Same project, its own subdomain** (`admin.<domain>`). `next.config` `rewrites`/`headers` with `has: [{ type: 'host' }]` **[V]** (16.4.6 docs: headers.md, rewrites.md); `proxy.ts` sends any `/admin` request that arrives on the shop host to a 404 | **Separate origin:** host-only cookies, its own strict CSP (no third parties, no `'unsafe-inline'` for scripts **[U]**: Cache Components + nonce makes pages dynamic (D-134); the admin is dynamic anyway, so a nonce CSP fits), no GA4/Pixel | Low: one repo, one deploy, one `ui/` library |
| C | A separate Next.js app (monorepo) | Same as B | High: second build, shared packages, two CI pipelines |

**In every option:**
- the admin is English only;
- it is `noindex` (meta + `X-Robots-Tag` header);
- it is not in the sitemap;
- responses carry `Cache-Control: private, no-store`;
- no analytics scripts run on it.

**robots.txt:**
- With option B, admin-host requests for `robots.txt` return `Disallow: /`.
- With option A, I suggest we do **not** list `/admin` in the public robots.txt, because that advertises the path. `noindex` already keeps it out of search results.

**Language:**
- English only, no prefix on either host (D-238).
- A: D-066 must be amended to "every storefront URL".

---

## 3. Design directions: choose one (question G-2)

All three use our design tokens and custom `ui/` components (D-008). The wireframes show the overview dashboard and the product edit page, at desktop (1440) and tablet (1024 / 768).

### Direction 1: "LEDGER" (a calm, dense operations console)

- Fixed left sidebar (240 px, collapses to a 64 px icon rail).
- Dense tables (40 px rows), grayscale with **one** accent colour, reserved for primary actions and status.
- Tabular numbers. Best for daily order work.

```
DESKTOP OVERVIEW                                          DESKTOP PRODUCT EDIT
┌────────┬───────────────────────────────────────────┐   ┌────────┬──────────────────────────────┬──────────────┐
│ LOGO   │ Overview        [Today▾][1–7 Dec ▾] 🔔 👤 │   │ ☰ nav  │ ← Products / Ribbed Tank Top │ [Save draft] │
│ ▣ Over │ ┌Sales──┐┌Orders┐┌AOV───┐┌Return┐┌COD due┐│   │        │ ┌ Basics ─────────────────┐  │ [Publish ■]  │
│ ▢ Prod │ │৳ 4.2L ││ 312  ││৳1,350││ 2.1% ││৳ 86k  ││   │        │ │ Title        Slug       │  │ Status ▾     │
│ ▢ Cat  │ │▲12%   ││▲4%   ││▼1%   ││      ││ 41 ord││   │        │ │ Type ▾ Fit ▾ Season ▾   │  │ Visibility   │
│ ▢ Inv  │ └───────┘└──────┘└──────┘└──────┘└───────┘│   │        │ ├ Media (drag to order) ──┤  │ Audit: 3 chg │
│ ▢ Ord 8│ ┌ Revenue (line, vs prev period) ───────┐ │   │        │ │ [img][img][img][+ add]  │  │ ──────────── │
│ ▢ Ret 3│ │ ~~~~~/\~~~~/\/~~~~                    │ │   │        │ ├ Variants  size × colour ┤  │ Preview ↗    │
│ ▢ Cust │ └───────────────────────────────────────┘ │   │        │ │ SKU │S│M│L│XL│ price│stk│  │              │
│ ▢ Promo│ ┌Top products────────┐┌Low stock─────────┐│   │        │ ├ SEO                     ┤  │              │
│ ▢ Cont │ │ 1. … 82 sold       ││ SKU  left  [adj] ││   │        │ └─────────────────────────┘  │              │
│ ⚙ Sett │ └────────────────────┘└──────────────────┘│   │        │   sticky footer on change: unsaved ● Save   │
└────────┴───────────────────────────────────────────┘   └────────┴──────────────────────────────┴──────────────┘
TABLET 1024: sidebar → icon rail; KPI cards wrap 3+2; right panel moves under the form.
TABLET 768: rail hidden behind ☰ (drawer); one column; Save/Publish in a sticky bottom bar.
```

### Direction 2: "COMMAND" (keyboard-first, spacious)

- No sidebar: a top bar with module tabs, plus a **⌘K command palette** for everything ("go to order 1042", "new coupon").
- Lists use a **split view** (list on the left, detail on the right) instead of separate pages.
- More white space; for power users.

```
DESKTOP OVERVIEW                                          DESKTOP PRODUCT EDIT (split view)
┌──────────────────────────────────────────────────────┐ ┌──────────────────────────────────────────────────────┐
│ LOGO  Overview Orders Catalog Customers More▾  ⌘K 👤 │ │ LOGO  Overview Orders Catalog …                 ⌘K 👤 │
├──────────────────────────────────────────────────────┤ ├───────────────────┬──────────────────────────────────┤
│  Good morning — today vs yesterday   [range ▾]       │ │ 🔍 filter products │ Ribbed Tank Top      [Publish ■] │
│  ┌──────────── big revenue chart ──────────────────┐ │ │ ▸ Ribbed Tank  ●  │ ① Basics ② Media ③ Variants      │
│  │                                                 │ │ │   Crew Neck       │ ④ SEO ⑤ Inventory  (stepper tabs) │
│  └─────────────────────────────────────────────────┘ │ │   Henley          │ ┌──────────────────────────────┐ │
│  Sales  Orders  AOV  Returns  COD due  (inline row)  │ │   …               │ │ active tab content           │ │
│  ┌ Needs attention ─────────────────────────────────┐│ │                   │ └──────────────────────────────┘ │
│  │ 8 orders to pack · 3 returns · 5 low stock  →    ││ │ ↑↓ to move, ⏎ open│ unsaved ● (⌘S)                   │
└──────────────────────────────────────────────────────┘ └───────────────────┴──────────────────────────────────┘
TABLET 1024: the split view becomes list → detail pages; the palette stays.
TABLET 768: top tabs scroll sideways; ⌘K behind a 🔍 button.
```

### Direction 3: "STUDIO" (content-first, with a live preview)

- A narrow icon rail plus a **contextual second panel** (each module's sub-navigation).
- Editors show a **live storefront preview** (an iframe of our own page in preview mode) next to the form.
- Card-based, warmer; best for catalog and content work, weaker for dense order lists.

```
DESKTOP OVERVIEW                                          DESKTOP PRODUCT EDIT
┌──┬──────────┬──────────────────────────────────────┐   ┌──┬──────────────────────────┬───────────────────────┐
│◉ │ Overview │ ┌card┐┌card┐┌card┐  KPI cards (big)   │   │◉ │ Tank Top   [Save][Publish]│  LIVE PREVIEW         │
│▣ │ Today    │ ┌──────── chart ─────────┐┌ to-do ┐  │   │▣ │ ▾ Basics                 │  ┌─────────────────┐  │
│▢ │ Week     │ └────────────────────────┘└───────┘  │   │▢ │ ▾ Media  [img][img][+]   │  │ product page    │  │
│▢ │ Month    │ ┌ top products cards (4 across) ───┐  │   │▢ │ ▸ Variants               │  │                 │  │
│⚙ │ Custom   │ └──────────────────────────────────┘  │   │⚙ │ ▸ SEO                    │  └─────────────────┘  │
└──┴──────────┴──────────────────────────────────────┘   └──┴──────────────────────────┴───────────────────────┘
TABLET 1024: preview behind a "Preview" toggle button.
TABLET 768: second panel becomes a dropdown at the top.
```

**My recommendation:** **LEDGER** for daily operations (orders and stock make up most admin time). I'd borrow the ⌘K palette from COMMAND as an extra (question G-3).

**Phones (≤ 640 px), proposed:**
- read-only order list and order detail;
- the overview cards;
- every other page shows "Use a tablet or computer to edit".

**Dark mode for the admin:** question G-4.

---

## 4. Components: reused vs new

**Reused from storefront `ui/` and `shared/`:**
- Button, Input, Select, Textarea, Checkbox, Radio, Switch, Badge, Modal, Drawer, Tabs, Tooltip, Dropdown, Pagination, DatePicker/Calendar, Card;
- Loader (all variants), Skeletons, Toast;
- `shared/form` (Form, TextField, SelectField, …), EmptyState, SectionHeader.

**New components.** Shared admin pieces go in `components/shared/admin/`, admin-only page parts go in `components/pages/admin-*`, and ones that are truly primitive go in `ui/`.

| Component | Where | Variants / key props | Why new |
|---|---|---|---|
| AdminShell | layout/admin | `variant: ledger`; slots: nav, topbar, children | Admin page frame |
| Sidebar | layout/admin | `collapsed`, `items` (with permission codes), `badgeCounts` | Navigation |
| Topbar | layout/admin | breadcrumbs, range picker slot, user menu | — |
| Breadcrumbs | ui | `items[]`, `separator` | Used 2+ times (also by the storefront later) |
| DataTable | shared/admin | `columns`, `rows`, `sort`, `selection`, `density: compact \| comfortable`, `stickyHeader`, `emptyState`, `loading` | Every list |
| BulkActionBar | shared/admin | `count`, `actions[]` (permission-gated) | Bulk edit |
| FilterBar | shared/admin | `filters[]` (text, select, date range, status), synced to URL (§13) | Lists |
| StatCard | shared/admin | `value`, `delta`, `trend: up \| down \| flat`, `format: money \| count \| percent` | Overview |
| LineChart / BarChart / Sparkline | shared/admin/charts | `series[]`, `xFormat`, `yFormat`, `compare` | Overview, reports (§11) |
| DateRangePicker | ui | `presets[]`, `value`, `compareTo` | Extends DatePicker (a new variant, not a copy) |
| FileUploader | shared/admin | `accept`, `maxSize`, `multiple`, `progress`, `onRetry` | Media |
| SortableList | shared/admin | `items`, `renderItem`, keyboard move up/down | Image order, home sections |
| TreeView | shared/admin | `nodes`, `draggable`, `expanded`, keyboard arrows | Category tree |
| RichTextEditor | shared/admin | `value: RichDoc`, `toolbar: basic \| full` | Policy/FAQ pages (§11) |
| StatusBadge | ui (Badge variant) | maps order/return/product status → tone | Not a new component, a Badge variant |
| StateTransitionMenu | shared/admin | `current`, `allowed[]` (from the state-machine file), `confirm` | Orders/returns (Part 4 §4) |
| PermissionGate | shared/admin | `need: 'orders.edit'`, `fallback` | **UI hint only.** The server is the real check (§6) |
| ConfirmDialog | shared | `tone: danger`, `requireText` (type a word to confirm) | Deletes, refunds |
| AuditTimeline | shared/admin | `entries[]` (who/what/when, before → after) | Detail pages |
| MoneyInput | ui | integer poisha in, ৳ display (§18.3) | Prices |
| KeyValueList | shared | `items[]` | Detail pages |
| IdleWarning | shared/admin | `secondsLeft` | Idle logout (§6) |
| PrintLayout | shared/admin | `kind: invoice \| packing-slip` | Print pages |

---

## 5. Modules: pages, screens, filters, bulk actions, permissions, endpoints, hooks

**Permission codes:** `<module>.<action>`. Actions: V view, C create, E edit, D delete, X export, A approve.

Every list:
- is **server-paginated**, with sort, filter and page in the URL (`?q=&status=&sort=&page=`, §13);
- uses `router.replace` for filter changes;
- has a "Showing 1–50 of 1,284" count.

| # | Module | Screens | Filters | Bulk actions | Endpoints (`/admin/api/...`) | Super hook(s) |
|---|---|---|---|---|---|---|
| 1 | **Overview** | dashboard | date range + compare | — | `GET stats/overview?from&to&compare` | `useAdminOverview` |
| 2 | **Products** | list, new, edit (basics, media, variants size×colour + per-SKU price/stock, SEO, fit, type, season, model info, size-guide link, status draft/active/archived), duplicate, CSV import (upload → preview → confirm), export | status, category, type, season, fit, stock (in/low/out), price range, updated | publish, archive, change category, add/remove tags, price ± %, export selected | `GET/POST products`, `GET/PATCH/DELETE products/{id}`, `POST products/{id}/duplicate`, `POST products/bulk`, `POST products/import` (dry-run, then commit), `GET products/export` | `useAdminProductList`, `useProductEditor`, `useProductImport` |
| 3 | **Categories, collections, navigation** | category tree (drag to reorder/nest), category edit (name, slug, image, SEO, size guide), collections (manual or rule-based), navigation editor (menus, promo tiles, sale group, D-139), audience landing blocks `/c/men` etc. (D-135) | — | — | `GET/PUT categories/tree`, `…categories/{id}`, `…collections`, `GET/PUT navigation`, `GET/PUT landing/{audience}` | `useCategoryTree`, `useCollectionEditor`, `useNavigationEditor` |
| 4 | **Inventory** | stock table per SKU, adjust (± qty + reason: received / damaged / count / return), history per SKU, reserved stock view (D-050, D-099, D-118), low-stock threshold | category, low/out, reserved > 0 | adjust selected (same reason) | `GET inventory`, `POST inventory/adjust`, `GET inventory/{sku}/history`, `GET inventory/reservations`, `PUT inventory/thresholds` | `useInventory`, `useStockHistory` |
| 5 | **Orders** | list, detail (items, payments, timeline, customer, address, notes), transition via the **Part 4 state machine** (only allowed moves), cancel (reason), courier + tracking number, COD settlement (mark collected/settled, batch), print invoice / packing slip | status, payment status, method (COD/online), date, zone, amount range, has-return | mark packed, mark shipped (with courier), print slips, export | `GET orders`, `GET orders/{id}`, `POST orders/{id}/transition`, `POST orders/{id}/notes`, `PUT orders/{id}/shipment`, `GET/POST cod-settlements`, `GET orders/{id}/invoice` | `useAdminOrderList`, `useAdminOrder`, `useCodSettlement` |
| 6 | **Returns, exchanges, refunds** | list, detail, approve/reject (reason), receive + **restock** toggle per item, refund **preview** using the D-064 order (points → balance → original method), store credit issue (D-060), exchange creates a linked order | status, type, date | — | `GET returns`, `GET returns/{id}`, `POST returns/{id}/decision`, `POST returns/{id}/receive`, `POST returns/{id}/refund` (idempotency key, §18.8), `POST store-credit` | `useReturnList`, `useReturnCase` |
| 7 | **Customers** | list, detail (orders, addresses, points, store credit, wishlist count, linked sign-in methods), block/unblock (reason), notes, **manual points adjustment (reason, audited)**, export (**Owner only**) | status, joined, orders count, spend, has-balance | block, export (Owner) | `GET customers`, `GET customers/{id}`, `POST customers/{id}/block`, `POST customers/{id}/notes`, `POST customers/{id}/points`, `GET customers/export` | `useCustomerList`, `useCustomerProfile` |
| 8 | **Promotions** | coupons (rules: % / fixed / free shipping; min spend; dates; usage limits total + per customer; exclusions: sale items, categories, products), flash sales (schedule, items, sale prices, per-customer limit D-119, countdown preview), free-shipping threshold (→ Settings), gift cards (issue, view balance + history, disable), loyalty settings (→ Settings) | status (scheduled/active/ended), type | activate, end, delete drafts | `…coupons`, `…flash-sales`, `GET/POST gift-cards`, `GET gift-cards/{code}`, `POST gift-cards/{id}/disable` | `useCouponEditor`, `useFlashSaleEditor`, `useGiftCardAdmin` |
| 9 | **Content (CMS)** | home sections editor (fixed types D-139: add, reorder, toggle, schedule), announcement bar, banners, policy/FAQ pages (rich text, anchors D-142), size guides (tables per category + diagram image) | page type, status | — | `GET/PUT content/home`, `…content/announcement`, `…content/banners`, `…content/pages`, `…content/size-guides` | `useHomeSectionsEditor`, `useContentPageEditor`, `useSizeGuideEditor` |
| 10 | **Media library** | grid, upload (multi, progress), alt text, replace, **usage** ("used by 3 products"), delete (blocked while in use) | type, unused, uploaded by, date | delete unused | `GET media`, `POST media/upload-url` (then upload), `PATCH media/{id}`, `DELETE media/{id}`, `GET media/{id}/usage` | `useMediaLibrary`, `useUploader` |
| 11 | **Newsletter** | subscriber list, unsubscribe, export (gated) | date, status, source | export | `GET newsletter/subscribers`, `DELETE …/{id}`, `GET …/export` | `useSubscribers` |
| 12 | **Settings** | business (§8), delivery zones and fees (district → zone D-083, fees D-048), payment-method toggles (COD/SSLCommerz/bKash/Nagad on/off; **no keys** here, D-097), store info (name, contact, address), SEO defaults (titles, OG image), analytics IDs (GA4, Pixel; public ids only) | — | — | `GET/PUT settings/{section}` | `useSettingsSection` |
| 13 | **Staff and roles** (Owner) | staff list, invite (email + role), accept-invite → set password → enrol 2FA, change role, reset 2FA, deactivate, roles (view the matrix; custom roles? question G-6) | role, status | deactivate | `…staff`, `POST staff/invite`, `POST staff/{id}/reset-2fa`, `POST staff/{id}/deactivate`, `GET roles` | `useStaffAdmin` |
| 14 | **Audit log and security** | searchable log (who, action, entity, before → after diff, IP, time), failed staff logins, rate-limit/bot alert summary (Part 6 alerts) | actor, module, action, entity id, date | export (Owner) | `GET audit-log`, `GET security/staff-logins`, `GET security/alerts` | `useAuditLog`, `useSecuritySummary` |
| 15 | **Reports** | sales by day/category/product, returns rate, COD vs online, export CSV | range, category, channel | export | `GET reports/{kind}?from&to&groupBy` | `useReport` |

**Shared admin hooks** (`src/hooks/admin/common/`):
- `useAdminSession` (staff, permissions, idle timer);
- `usePermission(code)` (UI hint);
- `useListParams` (URL params per list);
- `useBulkSelection`;
- `useUnsavedChangesGuard`;
- `useIdleLogout`;
- `useConfirm`.

---

## 6. Security plan

**Staff auth: separate from customers (D-148)**
- Separate backend realm, separate BFF routes `/admin/api/auth/*`, separate cookies.
- **Option B cookies** are host-only, so the shop cannot see them:

  | Cookie | Attributes | Holds |
  |---|---|---|
  | `__Secure-adm_at` | httpOnly, Secure, SameSite=Strict, Path=/ | access token |
  | `__Secure-adm_rt` | the same | refresh token |

  Path scoping is not possible with the `__Host-` prefix, which is acceptable on a dedicated host **[U]**: verify the browser rules for the `__Host-` prefix at A1.
- **Login flow:**
  1. email + password, **BotID Deep** (D-117 list extended);
  2. TOTP code, 30-second window;
  3. on success, tokens are set.
- A first login from an invite **forces** 2FA enrolment before any other page.
- **Recovery codes:** 10 single-use codes shown once. Losing all of them means the Owner resets that person's 2FA. **Owner lockout** is question G-7.
- **Who checks the TOTP code?** Proposed: **the backend** (it stores the secrets). In mock mode, a fixed `MOCK_TOTP_CODE`, like D-078; then **no TOTP package is needed** (question P-5).
- **Session lifetimes (proposal):**

  | Item | Proposed |
  |---|---|
  | Access token | 10 min |
  | Refresh token | 8 h absolute, no "remember me" |
  | Idle logout | after **15 min** without input; warning at 13 min with a "Stay signed in" button |
  | Multi-tab | idle state shared across tabs via BroadcastChannel |

- **Step-up re-auth** (re-enter the TOTP if the last one is older than 5 min) for:
  - staff/role changes;
  - payment toggles;
  - customer export;
  - refunds above ৳10,000 (question G-5);
  - turning a coupon into one with "unlimited uses".
- The customer refresh bucket (Part 3) is **reused** for staff, with its own lock name (`adm-refresh`).

**Permissions (D-149), checked in four layers:**
1. `proxy.ts`: cheap check only (admin host + `adm_at` present, otherwise 302 to `/login`).
2. Admin layout DAL `requireStaff()` inside `<Suspense>` (the Part 3 pattern).
3. **Every** page: `requirePermission('orders.view')`.
4. **Every** `/admin/api` handler: `assertPermission()` **before** calling the backend.

The **backend enforces the same matrix** (defence in depth; our check is not trusted alone). `PermissionGate` in the UI only hides buttons.

**CSRF (§12.13):**
- every state-changing `/admin/api` handler checks `Origin` equals the admin host;
- `SameSite=Strict` cookies;
- JSON-only bodies (`Content-Type: application/json`, except uploads, which go straight to storage, §5.10).

**Rate limits (Upstash, D-047):**

| Endpoint | Limits |
|---|---|
| staff login | 5 / 15 min per account; 20 / h per IP; global 200 / h |
| TOTP verify | 5 tries per login attempt, then restart (like D-090) |
| exports | 5 / h per staff member |
| bulk actions | 30 / min per staff member |

The D-121 progressive delay is reused for staff login. Optional IP allowlist via the Vercel Firewall: question G-7.

**Audit log (D-150):**
- **written by the backend** on every create, edit, delete and status change (who, what, entity, before → after, IP, user agent, time);
- secrets, tokens, passwords, OTP/TOTP codes and full card data are **never** logged;
- for customers, only the fields that changed are logged;
- append-only, with no delete endpoint;
- in mock mode, the mock layer writes it to `.mock-store/audit.json`.

**Other protections:**
- **CSV safety:** exported cells starting with `= + - @ \t \r` get a `'` prefix (stops spreadsheet formula injection). Imports are parsed **on the server** and validated with Zod row by row. Dry-run first, then commit.
- **Uploads:**
  - images only (jpeg/png/webp/avif), max 10 MB **[U]**;
  - checked by file signature, not by file name;
  - uploaded through **signed upload URLs** straight to storage, because Vercel functions have a request-body limit (about 4.5 MB **[U]**, Vercel docs);
  - storage provider: question P-6.
- **Rich text** is stored as **JSON** (never HTML) and rendered by our own React mapping, so there is **no `dangerouslySetInnerHTML`** and no sanitiser is needed (§14.4).
- **No secrets in the admin:** payment keys, webhook secrets and SMS keys stay in backend env (D-097); settings pages show only toggles and public ids.

**What can go wrong, in simple words:**

| Risk | What happens | Our guard |
|---|---|---|
| Stolen staff password | Attacker logs in | 2FA, BotID, rate limits, login alerts |
| Staff laptop left open | Someone uses the session | Idle logout 15 min; step-up for dangerous actions |
| Storefront script bug (XSS) | Uses admin cookies | **Option B separate origin** |
| Insider exports all customers | Data leak | Owner-only export, step-up, audit log, rate limit |
| Two staff edit the same product | Last save silently wins | `version` field on every entity; save with an old version → 409 "changed by X, reload" |
| Wrong price published | Customers see it in seconds | Price change > 50% asks for a confirm; audit log shows before → after |
| Bulk action mistake | Many products changed | Preview count + type-to-confirm above 20 items; audit log |
| Refund clicked twice | Double refund | Idempotency key, button disabled, server state machine |
| CSV with formulas | Spreadsheet runs a formula | Export prefixing; server import validation |

**What you must test:**
- login with a wrong code 6 times;
- idle logout and the warning;
- a Viewer opening an edit URL directly → 403;
- a Viewer calling an API directly (curl) → 403;
- a Catalog Manager trying a refund → 403;
- two tabs editing → 409;
- a price change showing on the shop within seconds;
- an export file opened in Excel with `=1+1` in a name;
- uploading a `.exe` renamed to `.jpg`;
- the shop domain + `/admin` → 404 (option B).

---

## 7. Permission matrix (role × module × action)

Codes: V view, C create, E edit, D delete, X export, A approve. **—** = no access.

| Module | Owner | Admin | Catalog Mgr | Order Mgr | Support | Content Ed | Viewer |
|---|---|---|---|---|---|---|---|
| Overview | V | V | V | V | V | V | V |
| Products | VCEDX | VCEDX | VCEDX | V | V | V | V |
| Categories / nav | VCED | VCED | VCED | — | — | VE (nav, landing) | V |
| Inventory | VEX | VEX | VE | VE | V | — | V |
| Orders | VEXA | VEXA | V | VEA | VE (notes only) | — | V |
| Returns / refunds | VEA | VEA | — | VEA | VE (create case) | — | V |
| Customers | VEX | VE | — | V | VE (notes, block) | — | — |
| Promotions | VCEDA | VCEDA | V | — | — | — | V |
| Content | VCED | VCED | V | — | — | VCED | V |
| Media | VCED | VCED | VCED | — | — | VCED | V |
| Newsletter | VX | V | — | — | — | V | — |
| Settings | VE | VE (not payment, not security) | — | — | — | — | — |
| Staff and roles | VCED | — | — | — | — | — | — |
| Audit / security | VX | V | — | — | — | — | — |
| Reports | VX | VX | V | VX | — | — | V |

**Notes:**
- "Owner-only" per D-149: staff management, roles, payment/security settings, customer export. These rows match.
- Refunds above the step-up limit need **A** (approve) **plus** re-auth.
- Gift-card **issue** = Promotions C. Manual points = Customers E, audited.
- Support's "notes only" on orders: a dedicated permission `orders.notes`.

---

## 8. Business settings become editable (D-152, held): proposed split (question G-9)

| Group | Examples | Proposed home | Why |
|---|---|---|---|
| **Commerce settings: admin-editable, backend-owned** | delivery fees (D-048), district → zone (D-083), free-shipping threshold (D-048/D-059), COD max (D-049/D-112), stock hold minutes (D-050/D-099/D-118), loyalty rules (D-052/D-057/D-058), gift-card denominations and validity (D-054), return window (D-053), flash-sale default per-customer limit (D-119) | Backend; edited at `/settings/business` and `/settings/delivery` | Owners change these as business decisions |
| **Security limits: code config, change by deploy** | OTP global caps (D-120), rate-limit table (D-090), login delays (D-121), lockouts (D-122), BotID levels (D-117) | stay in `src/config/security/` and `src/config/business/otp-limits.ts` | Enforced by **our** BFF before the backend; editable in a web form = one stolen account can switch them off. The admin shows them **read-only** |

**Change plan, if approved:**
1. `src/config/business/` keeps the D-048…D-054 values **only as mock defaults** (seed data for `src/mocks/settings/`).
2. Prices and fees are always computed by the backend (mock: the mock pricing engine) from **current settings**, read through `src/services/settings/` (server-only, `'use cache'` + `cacheTag('settings:<section>')`).
3. Storefront displays (the free-shipping message, delivery fee hints) read settings through the same service, never config directly.

**Files affected.** Business config files are not created yet. The planned names come from D-055 "one file per topic"; the only name in the plan so far is `otp-limits.ts`.

| File | Change |
|---|---|
| `src/config/business/{delivery-fees.ts, delivery-zones.ts, free-shipping.ts, cod.ts, reservation.ts, loyalty.ts, gift-cards.ts, returns.ts, flash-sale.ts}` | Become "mock defaults" only (import allowed only from `src/mocks/`) |
| `src/config/business/otp-limits.ts` | **Unchanged**, security group |
| `src/mocks/settings/{data.ts, handlers.ts}` | **New**: seeded from the files above, persisted in `.mock-store/settings.json` |
| `src/services/settings/{get-settings.ts, update-settings.ts}` | **New** |
| `src/types/api/settings.ts` | **New**: contracts |
| `src/types/admin/settings.ts` | **New** |
| Mock pricing engine + delivery-fee + COD-check functions (Part 4 file list) | Read settings via the resolver, not config |
| Storefront free-shipping message, checkout delivery-fee hint, COD eligibility leaf | Read from the settings service |
| ESLint `no-restricted-imports` rule | Blocks `@/config/business/*` outside `src/mocks/` (except `otp-limits.ts`) |

---

## 9. Storefront cache invalidation (D-153, held): tag map

**Mechanism (verified, see §0 C-4).** Admin writes go through route handlers (D-151), so `updateTag` cannot be used. Proposal:

| Change | Call | Effect |
|---|---|---|
| **Money, stock, availability** (price, flash-sale state, stock, product status, COD/delivery settings) | `revalidateTag(tag, { expire: 0 })` **[V]** | The next visitor waits for fresh data; nobody sees a stale price |
| **Content** (text, images, nav, home, banners, pages, size guides, SEO) | `revalidateTag(tag, 'max')` **[V]** | Recommended stale-while-revalidate: the **first** visitor after the change still sees the old version once, while it refreshes in the background |
| Alternative | Server Actions + `updateTag` | Needs §7.5 approval and breaks the D-151 symmetry. **Not recommended** |
| **Changes made outside our admin** (the backend's own tools or imports) | `POST /api/revalidate` | Called by the backend; signed (HMAC with a shared server-only secret), timestamp ±5 min, Origin-free, rate-limited; body = `{ tags: [...] }` |

**Tag map** (cached functions tag themselves with `cacheTag(...)`, D-011):

| Storefront data | Tags | Invalidated by admin action |
|---|---|---|
| Product detail | `product:{id}` · `product-slug:{slug}` | product edit/publish/archive, variant price/stock, media alt, size-guide link |
| Listing / category pages | `category:{id}` · `listing` | product create/publish/archive/category change, category edit/reorder, flash sale start/end |
| **Which items exist** (real 404 check, sitemap; D-219) | `product-index` · `category-index` | product/category create, publish, archive, delete, slug change |
| Facet counts | `facets:{categoryId}` | product publish/archive/attribute change |
| Price + stock (60 s cache, D-068) | `price:{productId}` · `stock:{productId}` | price edit, flash sale, stock adjust, order placed/cancelled (backend → `/api/revalidate`) |
| Navigation / menu | `nav` | navigation editor, category rename/reorder |
| Home page | `home` · `home:{audience}` | home sections editor, banners |
| Audience landing | `landing:{audience}` | landing editor |
| Announcement bar | `announcement` | announcement editor |
| Content pages / FAQ | `page:{slug}` | page editor |
| Size guides | `size-guide:{id}` · `size-guide-page` | size-guide editor |
| Settings shown on the shop | `settings:{section}` | settings save |
| Sitemap / llms.txt | `sitemap` · `llms` | product/category/page publish, archive, slug change |

**Creating something (D-219).** "Not found" answers are cached like successes, so a create MUST invalidate the new item's own tag, or the old 404 hides it. Send these with `immediate: true`:

| Created | Tags |
|---|---|
| Product | `product-index` · `product-slug:{slug}` · `listing` · `category:{path}` and `facets:{path}` of its categories · `sitemap` · `llms` |
| Category | `category-index` · `category:{path}` · `listing` · `nav` · `sitemap` · `llms` |
| Content page | `page:{slug}` · `sitemap` · `llms` |
| Size guide | `size-guide:{id}` · `size-guide-page` |

`/api/revalidate` always treats `product-index`, `category-index`, `product-slug:`, `category:`, `page:` and `size-guide:` as immediate, like price and stock. Admin route handlers must use the same rule (`lib/cache/is-immediate-tag.ts`).

**Search index:** whoever owns search (backend) is told by the backend itself. Not our job.

---

## 10. Route map, rendering and budgets (D-154)

- **Host:** `admin.<domain>` (option B); routes below are listed without a prefix.
- **Rendering:** every admin route is **dynamic per request** (private data):
  - the shell (sidebar, topbar) is a Server Component;
  - data is read inside `<Suspense>` holes with the shared Loader / skeletons;
  - **no `'use cache'` on admin data** (it is private and must always be fresh).

| Route | Rendering | Client leaves |
|---|---|---|
| `/login`, `/login/2fa`, `/invite/[token]`, `/setup-2fa` | dynamic | the form (react-hook-form) |
| `/` overview | dynamic, KPI cards server-rendered, chart lazy | DateRangePicker, chart (lazy) |
| `/products`, `/orders`, `/customers`, `/returns`, `/inventory`, `/media`, `/newsletter`, `/audit-log` | dynamic, reads `searchParams` on the server (§13.3, SSR route) | FilterBar, DataTable selection, BulkActionBar |
| `/products/new`, `/products/[id]` | dynamic | editor form, SortableList |
| `/products/import` | dynamic | FileUploader, preview table |
| `/categories`, `/navigation`, `/landing/[audience]` | dynamic | TreeView (lazy), editors |
| `/orders/[id]`, `/returns/[id]`, `/customers/[id]` | dynamic | StateTransitionMenu, notes form |
| `/orders/[id]/invoice`, `/packing-slip` | dynamic, print CSS | none |
| `/promotions/*`, `/content/*`, `/settings/*`, `/staff`, `/security`, `/reports/*` | dynamic | forms, RichTextEditor (lazy), charts (lazy) |
| `/403`, `not-found`, `error` | static / client wrapper (§4.6) | error wrapper only |

**Proposed budgets:**

| Item | Budget |
|---|---|
| Client JS per route (gzip) | ≤ 120 KB shared shell + ≤ 80 KB route; editor routes ≤ 160 KB (rich text and drag-and-drop are lazy) |
| Lighthouse | Accessibility ≥ 90, Best Practices ≥ 90, Performance ≥ 90 on the overview and lists (desktop) |
| Interaction | INP ≤ 200 ms |
| Lists | server response ≤ 500 ms p75 (mock) |
| Fonts | the same `next/font` (D-073) |
| Images | thumbnails through `next/image` with fixed sizes (no CLS) |

---

## 11. Packages (proposals per §16: NOT installed)

Checked with `npm view` on 2026-12-03. "7-day OK" = the newest version published at least 7 days ago (D-131). Bundle sizes are **[U]** until measured at the admin milestone with `next experimental-analyze` (D-116). Install scripts are **[U]**: §14.7 review before install.

| Need | Options | Latest / **7-day pick** | Licence, notes | My pick |
|---|---|---|---|---|
| **Data table** | (a) **hand-built** DataTable (sort/filter/page are server-side via URL anyway) | — | no dependency | **(a)**, unless you want column resizing, visibility and virtualisation, then (b) |
| | (b) `@tanstack/react-table` (headless) | 9.3.1 (2026-10-12) / **9.3.1** | MIT, peer react ≥ 18; v9 is a new major, API **[U]** vs v8 docs | |
| **Charts** | (a) **`d3-scale` + `d3-shape`** (pure maths, no UI) + **our own SVG** components | 4.0.3 / **4.0.3** · 3.2.1 / **3.2.1** (both 2026-11-03) | ISC, no peers, tree-shakeable, server-safe; **fits D-008** (non-visual helpers) | **(a)** |
| | (b) `@visx/*` (React SVG primitives, unstyled) | 4.0.0 (2026-06-11) / **4.0.0** | MIT; more code shipped than (a) | |
| | (c) `recharts` (a styled chart library) | 3.11.3 (2026-11-29) / **3.11.1** | MIT; ships its own look, so it **conflicts with D-008 "custom UI only"** | no |
| | (d) fully hand-built (our own scale/tick maths) | — | no dependency, more code to maintain | |
| **Drag and drop** | (a) **`@atlaskit/pragmatic-drag-and-drop`** (headless, framework-agnostic) | 4.0.0 (2026-09-24) / **4.0.0** | Apache-2.0, no peers; **we must add keyboard move up/down buttons** (accessibility) | **(a)** |
| | (b) `@dnd-kit/core` + `sortable` | 6.3.1 / 10.0.0 (**last publish Dec 2024**) | MIT; nearly 2 years without a release: maintenance **concern** | no |
| | (c) `@dnd-kit/react` | 0.5.3 (2026-10-31) | **0.x, pre-1.0**: §16.1 "no beta" risk | no |
| | (d) hand-built: up/down buttons only + native HTML drag | — | no dependency; clunkier for trees | fallback |
| **CSV** | (a) **`papaparse`** (server-side import parsing) + hand-written export | 5.7.1 (2026-11-11) / **5.7.1**; `@types/papaparse` 5.5.2 | MIT | **(a)** |
| | (b) hand-written parser | — | quoted commas and newlines make this error-prone | no |
| **Rich text** (policy/FAQ pages) | (a) **Tiptap** (`@tiptap/react`, `@tiptap/pm`, `@tiptap/starter-kit`), headless; store **JSON**, render with our own components | 3.35.1 (2026-11-27) / **3.35.0** | MIT; peers react 17–19; admin-only, lazy-loaded; size **[U]** (ProseMirror is large) | **(a)**, if rich text is needed |
| | (b) structured blocks only (heading / paragraph / list / link fields) with our own form | — | no dependency; enough for policy pages? | ask (P-3) |
| | (c) Markdown textarea + a Markdown renderer | — | needs a parser + sanitiser | no |
| **Sanitiser** | `sanitize-html` 2.18.2 · `dompurify` 3.5.1 (**2026-12-02**, so the 7-day pick is 3.5.0) | — | **Not needed** with JSON storage (a). Listed only for completeness | none |
| **TOTP** | `otpauth` 9.6.0 / **9.6.0** (2026-11-02) · `otplib` 13.6.0 / **13.6.0** | — | MIT | **none**, if the backend checks 2FA and the mock uses `MOCK_TOTP_CODE` (P-5) |

**No new package for:**
- dates (`Intl.DateTimeFormat` + our DatePicker);
- money (integer maths, `Intl.NumberFormat`);
- printing (CSS `@media print`);
- idle timer (a small hook).

---

## 12. Folder tree additions

```
src/
├── app/
│   ├── admin/                           # own root layout; admin host rewritten here by proxy.ts (D-147)
│   │   ├── layout.tsx                   # AdminShell, no analytics, noindex metadata
│   │   ├── login/ … invite/[token]/ … setup-2fa/
│   │   ├── page.tsx                     # overview
│   │   ├── products/ (page, new/, [id]/, import/) · categories/ · navigation/ · landing/[audience]/
│   │   ├── inventory/ · orders/ ([id]/, [id]/invoice/, [id]/packing-slip/) · cod-settlements/
│   │   ├── returns/ · customers/ · promotions/{coupons,flash-sales,gift-cards}/
│   │   ├── content/{home,announcement,banners,pages,size-guides}/ · media/ · newsletter/
│   │   ├── settings/[section]/ · staff/ · audit-log/ · security/ · reports/[kind]/ · 403/
│   │   └── loading.tsx · error.tsx · not-found.tsx
│   ├── api/admin/…                      # one handler file per endpoint group (§5), all call assertPermission
│   ├── api/admin/auth/{login,verify-2fa,refresh,logout}/route.ts
│   └── api/revalidate/route.ts          # HMAC-signed, backend → tag invalidation (§9)
├── hooks/admin/{common,overview,products,categories,inventory,orders,returns,customers,
│            promotions,content,media,newsletter,settings,staff,audit,reports}/
├── types/admin/… · types/api/admin/…
├── components/
│   ├── layout/admin/ (AdminShell, Sidebar, Topbar)
│   ├── shared/admin/ (DataTable, FilterBar, BulkActionBar, StatCard, charts/, FileUploader,
│   │                  SortableList, TreeView, RichTextEditor, RichTextRenderer,
│   │                  StateTransitionMenu, PermissionGate, AuditTimeline, IdleWarning, PrintLayout)
│   └── pages/admin-<module>/…           # one folder per admin page (§1A)
├── store/admin/{session,ui,selection,product-draft}/  # see §13
├── services/admin/<module>/…            # axios → /admin/api
├── lib/admin/{assert-permission.ts, require-staff.ts, csv-escape.ts, audit-diff.ts}
├── config/admin/{permissions.ts, roles.ts, nav.ts, session.ts}
├── constants/admin/{permission-codes.ts, actions.ts}
├── validations/admin/<module>/…
└── mocks/admin/{staff,roles,audit,settings,reports,media}/{data,handlers,helpers}.ts
```

---

## 13. Admin stores (Zustand, §10)

| Store | Holds | SSR choice | Persist |
|---|---|---|---|
| `admin/session` | staff profile, role, permission codes, idle state | **per-request store + provider** (user data, §10.7) | no |
| `admin/ui` | sidebar collapsed, toasts, open dialogs | module-level (no user data) | sidebar preference only (localStorage, versioned) |
| `admin/selection` | selected row ids per list | module-level (ids only) | no |
| `admin/product-draft` | unsaved product editor changes | module-level | **sessionStorage** (non-sensitive catalog data, §13.6), cleared on save/logout |

- View state (filters, sort, page, tab, date range) stays in the URL (§13), never in a store.
- Tokens are never in a store (§10.8).

---

## 14. Admin API contracts and mock data (D-151)

- Every endpoint in §5 gets an entry under **"Admin"** in `docs/API-CONTRACTS.md` at its milestone, with: method, path, permission code, request, response, errors (401/403/404/409 version conflict/422), idempotency (refunds, transitions, bulk), mock status.
- The standard list response is `{ items, page, pageSize, total }`, the same shape as the storefront.
- **Mock data** (`src/mocks/admin/`):
  - 7 staff (one per role), each with a 2FA flag;
  - audit entries generated from mock writes;
  - the settings seed (§8);
  - reports computed from mock orders;
  - media files stored in `.mock-store/media/` (gitignored, D-015).
- **The admin and the storefront share the same mock store**, so an admin edit shows on the mock shop. This proves the cache tags work.

---

## 15. Build order: where the admin goes (question G-10)

**Proposal:** interleave the admin with the storefront, so each admin module ships right after the storefront part it manages.

| Milestone | Contents | Placed after |
|---|---|---|
| **A1** | Admin host + shell + staff auth + 2FA + RBAC + audit log + overview skeleton | M5 (auth), reusing the bucket and DAL |
| **A2** | Products, categories/nav, inventory, media, content, size guides + cache tags | M6 |
| **A3** | Orders, returns/refunds, customers, promotions, COD settlement | M8 (account), so every order state exists |
| **A4** | Reports, newsletter, settings (D-152 switch), security summary | before M10 hardening |
| **A5** | SEO & GEO center (Module 16) + Traffic & analytics (Module 17), §18 (D-231) | after M10 (analytics data), before M11 |

The alternative is all admin work after M10: simpler, but the shop launches with no way to edit content.

---

## Open questions: Part 7 (several batches, as asked)

**Batch G: general (8)**
1. **G-1 Location:** option **B** (same project, `admin.<domain>`, recommended), A (`/admin` on the shop domain, and D-066 amended to "storefront URLs"), or C (a separate app)?
2. **G-2 Design direction:** LEDGER, COMMAND or STUDIO?
3. **G-3:** add the ⌘K command palette to the chosen direction?
4. **G-4:** dark mode for the admin: yes (tokens for both), or light only?
5. **G-5:** refunds above **৳10,000** need a step-up re-auth: OK, or another amount?
6. **G-6:** fixed 7 roles only, or allow the Owner to create custom roles from permission checkboxes?
7. **G-7:** if the Owner loses 2FA **and** the recovery codes: recovery only through the backend/hosting provider (manual, safe), or a second Owner required? Also: restrict the admin to an IP allowlist (Vercel Firewall)?
8. **G-8:** may I fix the Part 5 milestone 0 text (`create-next-app 16.5` → hand-written scaffold, next 16.4.6, per D-127/D-133)?

**Batch S: settings and cache (4)**
1. **G-9:** approve the §8 split (commerce = editable; security limits = deploy-only, read-only in the admin)?
2. **G-10:** milestones interleaved (A1–A4 as in §15), or all admin after M10?
3. **G-11:** cache invalidation: `{ expire: 0 }` for money/stock/status, `'max'` for content, plus the signed `/api/revalidate` for backend-side changes. Approve, or do you want Server Actions + `updateTag` (needs §7.5 approval)?
4. **G-12:** session lifetimes (access 10 min, refresh 8 h absolute, idle 15 min with a warning at 13 min, step-up after 5 min): approve or change?

**Batch P: packages (6)**
1. **P-1 Tables:** hand-built (recommended) or TanStack Table 9.3.1?
2. **P-2 Charts:** d3-scale 4.0.3 + d3-shape 3.2.1 + our SVG (recommended), visx 4.0.0, or fully hand-built?
3. **P-3 Rich text:** Tiptap 3.35.0 with JSON storage (recommended), structured blocks only, or none?
4. **P-4 Drag and drop:** pragmatic-drag-and-drop 4.0.0 + keyboard buttons (recommended), or buttons-only (no package)?
5. **P-5 2FA check:** backend-only, with mock `MOCK_TOTP_CODE` (no TOTP package; recommended), or our server checks TOTP (`otpauth` 9.6.0)?
6. **P-6 Media storage** (real): backend decision. Which provider (Vercel Blob, S3/R2, Cloudinary, the backend's own)? Until then: local mock files.

**Batch A: storefront differences from round 2** (in `teach-back.md` §17.12): **A-1 to A-7**:
- A-1: active-filter chips;
- A-2: back-to-top link;
- A-3: hero pause button;
- A-4: notify-me on sold-out sizes;
- A-5: remember the density choice;
- A-6: size guide → product page sync;
- A-7: keep D-140 accordions, or use drawers like the reference.

---

## 16. Approved answers (Prompt 11, 2026-12-03)

All of batches G, S and P are answered. Decisions: D-147, D-152, D-153 (rewritten), D-155–D-169. §0 conflicts are resolved; §15 is replaced by D-161 (admin = milestone 7, before payments).

### 16.1 Host routing (D-147), verified in next 16.4.6 docs
- Admin pages live under a real segment `src/app/admin/...` with **its own root layout** (multiple root layouts are supported; the storefront root layout is `app/(shop)/layout.tsx`, D-238).
- `proxy.ts` checks the host:
  - admin host → rewrite `/:path*` to `/admin/:path*`; allow only admin pages, `/admin/api/*`, `/api/revalidate` and static assets; everything else 404. So storefront pages (with GA4) never load on the admin origin.
  - shop host → `/admin/*` and `/admin/api/*` return 404.
  - admin-host `/robots.txt` → rewritten to an admin route that returns `Disallow: /`; `X-Robots-Tag: noindex, nofollow` on every admin response; admin is not in the sitemap.
- Stricter admin CSP (headers with `has: [{ type: 'host' }]`, verified): no third-party origins at all, `frame-ancestors 'none'`.
- Cookies: `__Secure-adm_at` / `__Secure-adm_rt`, httpOnly, Secure, SameSite=Strict, host-only (no `Domain`), so they never reach the shop host. **[U]** Whether the browser accepts `__Host-`/Secure cookies on `http://admin.localhost` is checked at A1; fallback: env-driven names in dev (as Part 3 `cookies.ts`).
- English only, no language prefix (D-238).

### 16.2 Local development (verified)
- `http://admin.localhost:3000`: the dev server already allows `localhost` and its subdomains, so no `allowedDevOrigins` entry is needed. Modern browsers resolve `*.localhost` to 127.0.0.1 without a hosts-file edit.
- Host names come from env: `SHOP_HOST`, `ADMIN_HOST` (server-only, validated in `src/config/env.ts`).

### 16.3 Vercel domain setup (verified, Vercel docs)
1. Project → Settings → Domains → add `admin.<domain>` (or `vercel domains add`).
2. At the DNS provider: a **CNAME** for `admin` pointing to the project-unique target Vercel shows.
3. A `_vercel` TXT record only if Vercel asks (domain used by another account).
4. Preview deployments: admin tested on a preview subdomain set in env per environment.

### 16.4 Dark mode without flash (D-156)
- Theme saved per staff user (backend) and mirrored in `localStorage` (D-185).
- Same inline theme script as the storefront (D-185): `localStorage` + `data-theme` on `<html>` before paint; the proxy param approach is dropped.
- Both themes' tokens checked for contrast (Accessibility ≥ 90).

### 16.5 Command palette (D-155)
- ⌘K / Ctrl+K opens a modal combobox: search orders, products, customers and admin pages; arrow keys, Enter, Esc; results filtered by role (D-149). Calls `GET /admin/api/search?q=` (debounced, rate-limited). Custom-built (D-008).

### 16.6 Refunds, roles, 2FA (D-157, D-158, D-159, D-167)
- Refund above the commerce setting (default ৳10,000) → status `awaiting_second_approval`; a different Owner/Admin must approve; both steps audit-logged.
- 7 fixed roles only.
- 10 one-time recovery codes shown once at 2FA setup (backend stores hashes). Owner can reset a staff member's 2FA (audit-logged). Owner recovery = manual backend process.
- IP allowlist: optional, off by default.
- Mock 2FA: `MOCK_TOTP_CODE` server-only env.

### 16.7 Staff sessions (D-162)
- Access token 15 min (silent refresh, bucket as §12); absolute max 8 h; idle logout at 30 min with a warning dialog at 28 min ("Stay signed in" button); no "Remember me". Idle timer synced across tabs (BroadcastChannel).

### 16.8 Settings split (D-152)
- Editable: commerce settings only (list in D-152). Security limits: read-only view, deploy-only change.

### 16.9 Cache refresh (D-153)
- Admin route handlers call `revalidateTag(tag, { expire: 0 })` for price/stock/status and `revalidateTag(tag, 'max')` for content. Backend changes → `POST /api/revalidate` with an HMAC signature (server-only secret `REVALIDATE_SECRET`), timestamp checked (5 min window), rate-limited.

### 16.10 Packages (7-day picks on 2026-12-03; re-check before install)
| Package | Version | Use |
|---|---|---|
| `@tanstack/react-table` | 9.3.1 | tables (D-163) |
| `d3-scale` / `d3-shape` | 4.0.3 / 3.2.1 | charts (D-164) |
| `@types/d3-scale` / `@types/d3-shape` | 4.0.9 / 3.2.0 | dev types |
| `@atlaskit/pragmatic-drag-and-drop` | 4.0.0 | reorder (D-166) |
| `@atlaskit/pragmatic-drag-and-drop-hitbox` | 3.0.0 | drop edges |
| `@atlaskit/pragmatic-drag-and-drop-react-accessibility` | 3.2.5 | optional; keyboard buttons are ours anyway |
| `@tiptap/react`, `@tiptap/pm`, `@tiptap/core`, `@tiptap/extension-document`, `-paragraph`, `-text`, `-heading`, `-bold`, `-italic`, `-link`, `-list` | 3.35.0 | rich text (D-165) |

**Tiptap note:** individual extensions instead of `@tiptap/starter-kit`, because starter-kit adds code, strike, underline, blockquote, code block and horizontal rule, which the restricted schema forbids. Storefront renderer: our own server component mapping the JSON nodes to elements; unknown nodes dropped; links checked (http/https/relative only).

### 16.11 Media (D-168)
- Contract: `POST /admin/api/media/upload-target` → upload → `POST /admin/api/media/confirm`. Mock writes to `.mock-store/media/` (gitignored). Provider chosen later.

### 16.12 Still open
- `__Host-` cookies on `admin.localhost` and the theme-param approach: checked at A1.
- Where the IP allowlist lives (admin setting vs env) when someone turns it on.

## 17. Prompt 12 additions (2026-12-03)
- **D-170:** Inventory gets a **"Back-in-stock requests"** view: per SKU the number of people waiting and the oldest request, sortable, to help restocking (built in A2). Contract in `API-CONTRACTS.md`.
- **D-171:** the IP allowlist is the server-only env `ADMIN_IP_ALLOWLIST` (empty = off), checked in `proxy.ts` for the admin host; never shown as editable in the admin. Closes §16.12 item 2.

## 18. Super admin, Module 16 (SEO & GEO center) and Module 17 (Traffic & analytics) (D-231, Prompt 12 Part C)

**Super admin.** The admin manages the whole website. **Owner = super admin**: every permission in every module,
including the two below. The 7 staff roles stay (D-149). Security limits stay deploy-only (D-152). Modules: 15 → 17.

**Every SEO/GEO screen explains itself** (the owner is new to SEO): each field has a one-line "what it does", "why it
matters" and "a good value looks like…" with an example; length counters; a green/amber/red status with the reason in
words; a "how to fix" link from every warning to the right editor.

### 18.1 Module 16: SEO & GEO center

| Screen | What it shows / does | Endpoints (`/admin/api/seo/...`) | Super hook |
|---|---|---|---|
| Page SEO editor (product, category, collection, content page, home; English only, D-238) | meta title (counter, ~30–60 chars green), meta description (~70–160), live Google result preview, canonical (default = itself), index/noindex toggle (warning text), OG image + title with share preview, image alt-text check | `GET/PUT pages/{type}/{id}` | `useSeoPageEditor` |
| SEO health | score per page + site checklist: missing/duplicate titles and descriptions, missing alt text, broken internal links, noindex pages, sitemap errors; each with "how to fix" + link | `GET health?type&status&page`, `GET health/summary` | `useSeoHealth` |
| Redirects | list, create/edit (old path → new path, permanent), chain/loop detection on save, CSV import (upload → preview → confirm) and export; "404 hits" from Module 17 suggest new redirects | `GET/POST redirects`, `PATCH/DELETE redirects/{id}`, `POST redirects/import`, `GET redirects/export` | `useRedirects` |
| Sitemap & robots | last generated, URL count per file, errors; robots rules (read-only list from code + editable AI-crawler toggles, D-044) with plain-language meaning of each crawler | `GET sitemap/status`, `GET/PUT robots/ai-crawlers` | `useSitemapStatus`, `useRobotsSettings` |
| Structured data | per page type: the JSON-LD we output (from the same builders as the shop), validation against required fields, errors flagged | `GET structured-data?type` | `useStructuredDataReport` |
| GEO (AI search) | `llms.txt` editor (D-045) with preview; AI-readiness checklist per important page (clear answers, FAQ present, price/size/delivery facts in server HTML); FAQ manager | `GET/PUT llms`, `GET geo/readiness?page`, FAQ via Content endpoints | `useLlmsTxt`, `useGeoReadiness`, `useFaqManager` |
| PageSpeed | run PageSpeed Insights (mobile + desktop) on any shop URL with server-only `PAGESPEED_API_KEY` (D-143); scores + Core Web Vitals; history per page; each failing audit explained in plain words | `POST pagespeed/run {url}`, `GET pagespeed/history?url` | `usePageSpeed` |
| Search Console (placeholder) | clicks, impressions, queries, average position; mock data until the backend delivers Google Search Console data | `GET search-console?from&to&dimension` | `useSearchConsole` |

**Redirects: how they are applied (verified).** Next.js 16 docs, guide "Redirecting → Managing redirects at scale":
for redirects that change without a redeploy, `proxy.ts` reads a redirect map from a key-value store (the docs use
Vercel Global Config or Redis, with an optional Bloom filter for very large lists). Our plan: the backend owns the list;
`proxy.ts` looks a path up **only when it would otherwise be a 404** (unknown route or missing product/category, the
existing D-181/D-219 checks), so normal pages pay nothing. Lookups go through a cached route (tag `redirects`,
invalidated on every redirect save). Status: 308 permanent redirect (D-232). A redirect applies only to a path that would
otherwise be a 404, so it never hides a page that still exists (D-232). Chains are collapsed and loops refused on save. Test: old URL → new URL in one hop;
a loop is rejected; an existing page is never shadowed.

### 18.2 Module 17: Traffic & analytics (mock now, backend later)
The backend provides the data (from GA4 and our RUM, D-108). Until then the mock returns the same shapes; switching is
only `MOCK_BACKEND=false`. All screens: date range + "compare to previous period" in the URL (`?from&to&compare`),
CSV export per table, our own lazy-loaded SVG charts (D-164), TanStack Table (D-163).

| Screen | Contents | Endpoint (`/admin/api/analytics/...`) | Super hook |
|---|---|---|---|
| Overview | visitors, sessions, page views, bounce rate, average session time + trend | `GET overview` | `useTrafficOverview` |
| Real-time | visitors now, top active pages (polls every 30 s while visible) | `GET realtime` | `useRealtimeVisitors` |
| Sources | direct, search, social (Facebook, Instagram…), referral, ads, AI search (ChatGPT, Perplexity…), campaigns (UTM) | `GET sources?groupBy` | `useTrafficSources` |
| Pages | top, landing, exit pages; 404 hits with "create redirect" | `GET pages?kind=top\|landing\|exit\|404` | `useTopPages` |
| Audience | devices, browsers, locations (BD divisions/districts first), new vs returning | `GET audience?dimension` | `useAudience` |
| E-commerce funnel | product view → add to bag → checkout → payment → order with drop-off; search terms incl. zero results; top products by views vs sales | `GET funnel`, `GET search-terms`, `GET products/views-vs-sales` | `useFunnel`, `useSearchTerms`, `useProductPerformance` |
| Core Web Vitals (real users) | LCP, INP, CLS p75 per page (D-108, D-224) | `GET web-vitals?page` | `useWebVitalsReport` |
| Exports | CSV of any table | `GET {screen}/export?…` | `useCsvExport` |

**Privacy:** aggregate numbers only; no user ids, IPs or emails in any view or export; only visits that consented to
analytics (D-046); rows with fewer than 10 visitors are grouped as "Other" (D-232).

### 18.3 Permissions (add to §7)

| Module | Owner | Admin | Catalog Mgr | Order Mgr | Support | Content Ed | Viewer |
|---|---|---|---|---|---|---|---|
| SEO: page editor, FAQ, `llms.txt` | VE | VE | VE (products, categories) | — | — | VE | V |
| SEO: redirects | VCEDX | VCEDX | V | — | — | VCED | V |
| SEO: health, structured data, sitemap status, PageSpeed (run = E) | VE | VE | VE | — | — | VE | V |
| SEO: robots / AI-crawler toggles, site-wide noindex | VE | V (Owner-only edit, D-232) | — | — | — | — | — |
| Traffic & analytics | VX | VX | V | V | — | V | V |

### 18.4 Contracts, mocks, stores, cache tags
- Contracts: `docs/API-CONTRACTS.md` → "Admin → SEO" and "Admin → Analytics" (standard list shape and errors, §14).
- Mocks: `src/mocks/admin/seo/` (pages with sample problems so every health rule fires, redirects, sitemap status,
  PageSpeed history samples) and `src/mocks/admin/analytics/` (generated, deterministic per date range, with BD
  locations and AI-search sources). PageSpeed "run" in mock returns a stored sample; with a real key it calls the API.
- Stores: `admin/seo-draft` (unsaved SEO editor changes, sessionStorage, like `admin/product-draft`). No analytics store:
  filters and range live in the URL; data comes through the super hooks.
- Cache tags (§9): `redirects` (immediate), `robots` (immediate), `llms` (exists), `seo:{type}:{id}` folded into the
  existing product/category/page tags (SEO fields are part of those records), `sitemap` (exists).
- Storefront effects: SEO fields feed `generateMetadata` and JSON-LD; AI-crawler toggles feed `robots.ts`; redirects
  feed `proxy.ts`. All public pages stay static.

### 18.5 Build placement and backend needs
- Per-page SEO fields ship with their editors in **A2** (products, categories, content already have "SEO").
- New **A5: SEO & GEO center + Traffic & analytics**, after M10 (analytics, consent and RUM, which produce the data)
  and before M11 hardening.
- Needs the backend: traffic and real-time data, Search Console data, broken-link crawling, PageSpeed history storage,
  the redirect list and AI-crawler settings storage. All mocked until then.

### 18.6 Customer dashboard (M9) check
M9 covers: orders + tracking, returns/exchanges, addresses, loyalty points, store credit / gift-card balance, profile,
and linked sign-in methods. **Added by D-231:** wishlist link-through (the wishlist page itself is M6), security →
active sessions with "sign out other devices" (needs backend endpoints), and back-in-stock alerts list (D-170,
`GET /api/stock-alerts/me`).

## Launch status (D-263)
DONE: 1 Overview, 14 audit log base, staff sign-in/2FA/roles (A1); 2 Products list/editor (A2). LAUNCH: 2 Products photos + stock per SKU (L1–L2), 3 Categories minimum (L3), 5 Orders (L10–L11), SEO for home/content/categories + sitemap/robots status (L4). POSTPONED: 2 CSV import, 3 collections/navigation/landing blocks, 4 Inventory module, 6 Returns/refunds, 7 Customers, 8 Promotions, 9 Content editor (except page SEO), 10 Media library screen, 11 Newsletter, 12 Settings editor, 13 Staff screens, 14 security alerts screen, 15 Reports, 16 SEO & GEO center, 17 Traffic & analytics.
