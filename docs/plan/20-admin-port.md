# PLAN — PART 20: ADMIN PORT (Prompt 14, D-272) — APPROVED 2026-12-21 (all recommended answers, D-273). Batch A done (D-274); batch B done (D-275); batch C done (D-277); batch D in review

Goal: Etaan's admin looks and works like the owner's old dashboard, **rebuilt inside Etaan's architecture**. We take the design, page structure, flows and good ideas. We never take the architecture, data fetching, state, auth or code. CLAUDE.md and `docs/DECISIONS.md` win every conflict.

**Source used.** `D:\Etaan-reference\old-admin\` does not exist on this PC (D:, Downloads, Desktop and Documents searched). The audit used the public GitHub repo's `main` branch, downloaded as a ZIP to a temporary folder outside Etaan and run there with mock data. Nothing was copied into Etaan except 22 screenshots in `.reference-shots/old-admin/` (gitignored).

---

## (a) Inventory of the old dashboard

| Topic | What it has |
|---|---|
| Stack | Next 16.2.4, React 19.2.4, TypeScript 5.8, Tailwind 4.2. Separate Express 4 + MongoDB server in `server/` |
| State | Redux Toolkit slices: auth, ui, product, order, user |
| Data fetching | RTK Query, called directly inside components; browser calls the backend at `NEXT_PUBLIC_API_URL`; mock switch in every endpoint (`NEXT_PUBLIC_USE_MOCK`) |
| Auth | JWT access + refresh tokens in cookies that browser JavaScript writes and reads (js-cookie); the proxy only checks that a cookie exists |
| Charts | recharts 2.15 (area chart, bar chart) |
| Tables | own table component; sort + paging in Redux, not in the URL |
| Forms | react-hook-form + zod 3 |
| UI kit | Radix (avatar, checkbox, dialog, dropdown, select, tabs, tooltip) styled by hand; lucide icons; react-hot-toast |
| Styling | Tailwind + one 1,264-line `globals.css`; CSS variables; some inline styles |
| Theme | next-themes: light, dark, system; **default dark** |
| Motion | CSS keyframes, a count-up hook, a canvas game on the sign-in page. `gsap`, `three`, `date-fns` and Speed Insights are installed but never imported |

**Folders:** `src/app`, `components/{animation,auth,dashboard,layout,orders,products,settings,ui,users}`, `hooks`, `lib/{axios,constants,mock,utils,validators}`, `store/{api,slices}`, `types`, `providers`; `server/src/{controllers,middleware,models,routes,utils}`.

**Pages (13):** login, register, forgot-password, reset-password, otp-verify; dashboard, products, product detail, orders, order detail, users, user detail, settings.

**Component groups:** shell (sidebar, header, breadcrumb, search, theme switch, bell, account menu); dashboard (4 stat cards, revenue area chart, orders-by-status bars, top products, recent orders; stat rows for orders/products/users); products (list, filters, form in a modal, image upload, card, detail); orders (list, filters, status menu, detail); users; settings (6 tabs); auth forms; UI basics.

### Problems found (reasons we do not reuse the code)

**Security**
1. Tokens are readable by any script on the page, and the refresh token lasts 7 days, does not rotate, and cannot be revoked (sign-out does nothing on the server).
2. The proxy lets any visitor with *any* `access_token` cookie value into the pages (tested in mock mode; the API still checks the token).
3. Default admin password fallback in the code for the seeded admin and for the mock login. **If this server is online anywhere, set `SEED_ADMIN_PASSWORD` and change that account's password.**
4. Public registration for an admin panel; one-time codes are stored as plain text with no per-code attempt limit; no second step at sign-in. "Two-factor enabled", "2 devices" and the session list in Settings are fixed text, not real.
5. Product and order updates save the request body without checking it. An order can jump to any status (e.g. Delivered → Pending), with no history.
6. Search text goes straight into a database pattern (slow-query risk).
7. The Settings page contains made-up API keys shaped like live keys, and creates keys in the browser only.

**Quality and accessibility**
8. Stat-card trends (+12.5 %, −2.4 % …) are typed into the code, "Top products" is the highest price rather than best sellers, revenue counts paid orders only, the bell always shows an unread dot, and the header search does nothing.
9. The first page HTML has no data (everything loads in the browser).
10. Contrast on light: amber text 2.0 : 1, green badge 1.5 : 1, grey hints 2.5 : 1 (4.5 : 1 needed). Dark: grey hints 3.4 : 1.
11. Every stat card runs five or more endless animations with no "reduce motion" support.
12. Sort headers work with the mouse only; icon buttons have no names; deletes use the browser's `confirm()`; images are plain `<img>`; the uploaded photo is stored as text inside the product.
13. `disabled ?? isLoading` in the Button: a button given `disabled={false}` stays clickable while saving.
14. `node_modules` and build output are committed to the repo.

---

## (b) Design capture and token mapping

### How it looks
- **Shell:** 256 px sidebar, 64 px icon rail when collapsed; 56 px header, see-through with blur. Sidebar: brand tile + name + small caps "DASHBOARD", "MAIN MENU" caption, rounded items; the active item has an amber tint, amber text and a 2 px amber bar on its left; count pill on Orders; account block at the bottom.
- **Header:** breadcrumb or page title on the left; search with a ⌘K hint, theme switch, bell and avatar on the right.
- **Cards:** 16 px corners, thin border, soft shadow; header strip (title + grey description + action), body, optional footer strip.
- **Stat cards:** small-caps label, large bold number, trend pill, tinted icon tile, coloured glow per metric.
- **Charts:** amber line with a fading amber fill, dashed grid, axis labels; bars with 6 px rounded tops in status colours.
- **Tables:** inside a rounded frame, small-caps grey headers, 2-line first column, status pills with a dot, row hover, "Showing 1–10 of 12" + pager.
- **Typography:** **Inter, the same font Etaan already uses.** Page title 20 px bold, card title 14 px semibold, body 14 px, hints 12 px, small-caps labels 12 px. The order page alone uses a different style (Cormorant serif, DM Mono, gold, square corners).
- **Spacing:** 24 px page padding and gaps, 16 px between stat cards.
- **Motion:** 150–250 ms transitions, 8 px fade-in on page change, 95 % → 100 % scale on menus.

### Token mapping
Values in **bold** differ from the old dashboard, only where the original fails contrast. All text pairs were calculated: at least 4.5 : 1.

| Token | Admin light | Admin dark | Old name |
|---|---|---|---|
| `--color-canvas` (new: page background) | `#f0f2f5` | `#0f1117` | bg-tertiary |
| `--color-bg` (cards, inputs) | `#ffffff` | `#1f2833` | bg-elevated |
| `--color-bg-subtle` (hover, table head) | `#f8f9fb` | **`#2a3545`** | bg-secondary (same as the card in dark, so hover was invisible) |
| `--color-fg` | `#0f1117` | `#e8eaee` | text-primary |
| `--color-fg-muted` | **`#4a5a72`** | **`#9aa3b4`** | text-secondary; replaces the too-pale text-tertiary |
| `--color-border` | `rgb(31 40 51 / .12)` | `rgb(200 210 220 / .12)` | border-subtle/default |
| `--color-border-strong` (control edges, 3 : 1) | **`#7a879b`** | **`#7f8da5`** | border-strong |
| `--color-primary` / `--color-on-primary` (new) | `#f5a623` / `#0b0c10` | same | amber button (9.6 : 1) |
| `--color-accent` (new: amber text, icons, chart line, focus) | **`#8c5300`** (their amber-700) | `#f5a623` | amber as text |
| `--color-accent-soft` (new: tints) | amber 12 % | amber 15 % | brand-muted |
| `--color-success` | **`#166534`** | `#4ade80` | success |
| `--color-danger` | **`#b91c1c`** | **`#fca5a5`** | danger |
| `--color-warning` | **`#854d0e`** | `#fbbf24` | warning |
| `--color-info` (new) | **`#1d4ed8`** | `#60a5fa` | info |
| `--color-violet` (new, 4th metric + "shipped") | **`#7e22ce`** | `#c084fc` | purple |
| `--color-sidebar`, `--color-header` (new) | `#ffffff`, white 80 % | `#0b0c10`, `#141720` 80 % | sidebar-bg, header |
| `--radius-control` / `--radius-card` (new) | 12 px / 16 px | same | radius lg / xl |
| `--shadow-sm`, `--shadow-lg` | card shadow / menu shadow | border ring + soft shadow | shadow-card |
| `--color-focus` | same as accent | same as accent | amber ring |

Unchanged from Etaan: font, text sizes, durations, easing, layers.

### Applying it to the admin only
1. The admin already has its own root layout. It gets `data-app="admin"` on `<html>`, and a new `src/styles/tokens-admin.css` (light) and `tokens-admin-dark.css`, imported **only** by that layout. They re-assign the variables under `[data-app="admin"]`. Menus and dialogs sit inside `<html>`, so they follow too.
2. The new names also need a value in the shop's tokens, chosen so **nothing changes there**: canvas = background, primary = today's black button (white in dark), both new radii = 0.
3. Shared pieces (Button, Input, Select, Card, Dialog, Menu …) swap fixed classes for the new names (`bg-primary`, `rounded-control`, `rounded-card`). In the shop they give today's exact result.
4. **Proof:** before-and-after screenshots of the shop's main pages and `/dev/ui`, light and dark, phone and desktop, must be pixel-identical, plus the existing contrast test extended to both admin themes.

**What this changes in the log:** D-155 (LEDGER look replaced; ⌘K stays) and D-183 (square corners stay in the shop only). D-156, D-163, D-164 and D-185 stay.

---

## (c) Page mapping

| Old page | Etaan page | Status |
|---|---|---|
| Login | `/admin/login` | **Reskin** (card, brand tile, dark glow; see Q6) |
| OTP verify | `/admin/login/2fa` | **Reskin** (our real 2-step sign-in stays) |
| Register | — | **Not ported**: staff are created by the owner, never by self-registration |
| Forgot / reset password | — | **Postponed** with staff management |
| Dashboard | `/admin` | **Reskin** |
| Products | `/admin/products` | **Reskin** |
| Add/edit product modal | `/admin/products/new`, `/admin/products/[id]` | **Reskin** as full pages (modal not kept, see (f) 5) |
| Product detail (read-only) | `/admin/products/[id]` | **Reskin** (our editor already covers it) |
| Image upload | Photos tab | **Reskin** (drop-zone look) |
| — | Variants tab: stock | **Reskin** |
| — | `/admin/categories`, editor | **Reskin** in the same style |
| Orders, order detail | `/admin/orders`, `/admin/orders/[id]` | **Build at launch** (L10, L11) with this design |
| Users, user detail | customers / staff screens | **Postponed** (outside D-263) |
| Settings: Profile, Password, Notifications, Security | — | **Postponed** |
| Settings: Appearance | account menu | theme (and sidebar) already live there; no page |
| Settings: API keys, Danger zone | — | **Not ported** (fake features) |
| Loading, error, 404 | `/admin` 403, 404, error, loader | **Reskin** (same shared loader and error view) |

---

## (d) Component mapping

| Old | Etaan | How |
|---|---|---|
| DashboardShell, Sidebar, SidebarNav, SidebarFooter | `AdminShell`, `AdminSidebar`, `AdminNavList`, `AdminMobileNav` | Extend; new small `AdminBrand` and `AdminSidebarFooter` |
| Header, breadcrumb | `AdminTopbar` | Extend; new `AdminBreadcrumb` reusing `shared/breadcrumbs`, rendered on the server |
| Search field | `PaletteButton` + `CommandPalette` | Looks like the search field, opens our working ⌘K |
| Theme switch (3 buttons) | `ThemeToggle` | New `segmented` variant (Q4) |
| Account menu, Avatar | `AdminUserMenu` | Extend; new `ui/avatar` (initials), used 3+ times |
| StatsCard | `StatCard` | Extend: icon tile, tone, trend pill |
| RevenueChart | `charts/LineChart` | Extend: amber fill, axis labels, hover values; still server-drawn, table kept |
| OrdersChart | — | New `charts/BarChart` with d3-scale (built in L10) |
| Card + header/body/footer | `ui/card` | New `shared/admin/Panel` (title, description, action, footer) on top of Card |
| Page title rows | headers of each view | New `shared/admin/PageHeader`, because every page repeats it |
| Table, head, body, pagination | `DataTable*`, `ProductsPager` | Reskin; new `TableEmpty` state |
| Badge + status colours | `ui/badge`, `StatusBadge` | New `pill` look with a dot and tones (info, violet, danger) |
| TopProducts, StockBar | `OverviewList` | Extend with rank + bar |
| RecentActivity | `AuditTimeline` | Reskin; "Recent orders" list comes with L10 |
| Filters | `FilterBar`, `SearchFilter`, `BulkActionBar`, `ListSummary` | Reskin |
| Product form, image upload | product editor fields, `UploadTile`, `PhotoTile` | Reskin |
| OrderDetail, OrderStatusBadge | — | New in L10–L11 |
| Modal, Select, Tabs, Tooltip, Checkbox, Input, Button, Textarea | our `ui/` versions | Tokens only; no Radix |
| Spinner, FullPageSpinner | `Loader` | Ours stays the only loader |
| NeonRunner game | — | Not ported (Q6) |

**Icons:** about 12 new shapes in our own icon set (dashboard, box, cart, taka, percent, undo, truck, sidebar open/close, upload, pencil, log-out, folder). **New packages: none.**

---

## (e) Logic worth keeping, rebuilt our way
1. Product summary row (Total, Active, Low stock, Out of stock): real counts from the server, each card linking to the filtered list.
2. Pending-orders count on the Orders link: comes with L10, loaded on the server.
3. Orders by status, and a recent-orders list with "View all": L10.
4. Remaining-stock bar: green / amber / red, using each product's own threshold (D-267).
5. "2 h ago" times with the exact date on hover.
6. Order detail layout: items and totals on the left; customer, payment and address on the right. The status menu shows **only the moves the order state machine allows** (L11).
7. One "Clear" button when any filter is active; "Showing 1–10 of 12".

---

## (f) Conflicts and risks

| # | Conflict | Recommended resolution |
|---|---|---|
| 1 | Amber text fails contrast on light | Same amber for buttons, tints and chart fill; dark amber `#8c5300` for text (Q2) |
| 2 | Endless glow/sparkle/orbit animations slow the page and distract | Keep the look, stop the loops; all motion off with "reduce motion" (Q3) |
| 3 | Count-up numbers show wrong values for 1.4 s and need browser code | Not ported: the real number is in the HTML at once |
| 4 | Fake trends, fake bell, fake 2FA status, dead search | Only real data; no bell until there are real notifications |
| 5 | Product form in a modal | Keep full pages: ours has tabs, photos per colour and a stock grid, a shareable address and "leave without saving?" |
| 6 | Admin and shop now share one address, so they **share the saved theme**: changing the admin to dark also turns the shop dark in that browser (since D-269) | Give the admin its own saved key (fixed in batch A) |
| 7 | Order page has its own fonts, gold and square corners | Keep its layout, use the main style (Q5) |
| 8 | Shared UI pieces change, so the shop could shift | Shop values equal today's; pixel comparison is a gate for batch A |
| 9 | Blurred header and glows cost speed on weak phones | Blur on the header only; Lighthouse check on `/admin` pages |
| 10 | The old design has no designs for bulk actions, stock grid, date ranges, photos per colour | Built in the same style; you review them visually |
| 11 | "$" and 2 decimals | Etaan's Taka format stays |

Security stays as built: `/admin` path, `__Secure-adm_*` cookies, own CSP, 2FA, roles, audit log, rate limits, no third-party scripts.

---

## (g) Batches

Recommended place: **now, before L4.** L4, L10 and L11 add new admin screens; building them in the old look would mean doing them twice. Order: **A → B → C → D → L4 → L5 …**, each stopping for your visual review.

| # | Scope | Main files | Size | Done when |
|---|---|---|---|---|
| **A** | Admin tokens (light + dark); shared pieces moved to the new names; shell: sidebar, header, breadcrumb, ⌘K field, theme switch, account menu, mobile menu; sign-in, 2FA, 403/404/error; own theme key; icons, avatar | `styles/tokens-admin*.css`, `tokens*.css`, `app/admin/layout.tsx`, `components/ui/*` class files, `components/layout/admin/*`, `pages/admin-login/*`, `constants/theme/*`, `config/admin/nav.ts` | L | shop screenshots identical; contrast test passes for both admin themes; keyboard + phone menu work; all tests pass |
| **B** | Overview: stat cards, `Panel`, `PageHeader`, area chart with axes, top products and low stock with bars, activity, date range | `shared/admin/{StatCard,Panel,PageHeader,AuditTimeline}`, `shared/admin/charts/*`, `pages/admin-overview/*` | M | numbers in the server HTML; chart readable by screen reader and keyboard; Performance and Accessibility ≥ 90 |
| **C** | Products: summary row, table, filters, bulk bar, empty state; editor, photos, stock grid | `shared/admin/{data-table,list}/*`, `pages/admin-products/*`, `pages/admin-product-editor/*`, products summary in the staff API + mock + contract docs | L | existing product e2e tests pass unchanged in behaviour; summary counts match the filtered lists |
| **D** | Categories list + editor; dialogs and toasts sweep; catalogue README, final screenshots next to the old ones | `pages/admin-categories/*`, `pages/admin-category-editor/*`, docs | S | e2e pass; side-by-side set in `.reference-shots/` |

Then **L10–L11** (orders) are built directly in this design: orders list, order detail, Orders by status, Recent orders, count on the sidebar.

Every batch runs type check, lint, unit, full e2e, build and accessibility checks. No new `"use client"` files are expected beyond the chart's hover leaf (B) and today's shell leaves.

---

## (h) Questions

1. **Placement:** run A–D now, before L4? *Recommended: yes.* It delays the cart by these four batches; nothing in the shop depends on them.
2. **Amber on light:** bright amber for buttons, tints and charts, dark amber for amber-coloured text? *Recommended: yes.* The alternative breaks the accessibility rule.
3. **Stat-card motion:** a short entrance, a steady coloured glow and a stronger glow on hover, with no endless sparkles, orbiting dots or rotating border? *Recommended: yes.*
4. **Theme:** default dark like the old dashboard, with Light / Dark / System? *Recommended: yes, admin only.* The shop stays light by default. This extends D-156 with "System".
5. **Order detail:** keep its layout but in the main style, without the serif/gold look? *Recommended: yes.* The special fonts add download size and a second style.
6. **Sign-in page:** a calm dark background with an amber glow instead of the running-character game? *Recommended: yes.* The game is about 650 lines of constantly running browser code on the most security-sensitive page.
7. **Overview content:** keep Etaan's 5 real figures (sales, orders, average order, return rate, COD due) in the old card style, and add Orders by status + Recent orders in L10 when real orders exist? *Recommended: yes.* The old "Total users" card waits for the customers module.
8. **Product summary row:** add the four real counts above the products list (small addition to the staff API, so the backend developer must add it too)? *Recommended: yes.*

---

## Appendix — reference screenshots
`.reference-shots/old-admin/`: overview, products, product, orders, order, users, settings, login, overview-mobile (each `-dark` and `-light`), product-form-modal, order-status-menu, chart-tooltip, sidebar-collapsed.
