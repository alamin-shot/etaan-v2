# A2 — Catalogue admin: products, categories, inventory (PLAN, waiting for approval)

Status: **APPROVED (D-257).** Batch 1 built (D-258). Batch 2 built (D-259). Builds on Part 7 (`07-admin-dashboard.md` §4, §5 rows 2–4, §9, §16.10) and A1 (plan 16).
User scope (2026-12-17): products, categories, inventory. Media library, collections, navigation editor, content, size guides: later (see Q1, Q3).

## 1. What staff can do

**Products** (`/products`):
- **List** (server-paginated, 50 per page): thumbnail, name, SKU count, price, stock state, status, updated.
  - Filters in the URL: `q`, `status` (draft / active / archived), `category`, `type`, `season`, `fit`, `stock` (in / low / out), `sort`, `page`.
  - "Showing 1–50 of 312".
- **Bulk actions** (only the ones the role may use): publish, archive, change category, export selected (CSV, Q2).
- **New / Edit** (`/products/new`, `/products/[id]`), in tabs:
  - **Basics:** name, slug, description, category (+ extra categories), type, fit, season, status.
  - **Variants:** colours × sizes grid, price per product (MoneyInput, poisha), compare-at price.
  - **SEO:** title, description (with length counters).
  - **History:** an AuditTimeline for this product.
- **Duplicate** → a new draft "<name> (copy)".
- **Unsaved changes guard** when leaving.

**Categories** (`/categories`):
- **Tree:** audience → group → category.
  - Drag to reorder within a parent.
  - Move up / down buttons for keyboard users (D-166).
- **Edit:** name, slug, SEO title/description, size-guide link.
- **New:** child of a group.
- **Delete:** rule in Q5.

**Inventory** (`/inventory`):
- **Stock table per SKU** (product, colour, size): on hand, low-stock threshold, state.
  - Filters: `category`, `stock` (low / out), `q`.
- **Adjust:** ± quantity, a reason (received / damaged / count / return) and an optional note. One SKU, or the same change for the selected SKUs.
- **History per SKU** (`/inventory/[sku]`): who, when, change, reason, the result.
- **Thresholds:** edit the low-stock threshold per SKU (default 5).
- Reserved stock and back-in-stock requests: Q6.

Every write:
- is checked on the server with `requirePermission` and the role matrix;
- goes into the audit log (before → after);
- refreshes the shop cache by tag (§4).

## 2. Mock data change (needed so admin edits show on the mock shop)

Today the catalogue mock is **static** (`MOCK_PRODUCTS`, `MOCK_CATEGORIES` in code) and stock is computed (`stockQty`). Plan 07 §14 says the admin and the shop share one mock store.

**Proposal:** a **seed + overlay** catalogue in the mock store.
- The static data stays as the seed.
- Admin writes save per-item records (`catalog/product/{id}`, `catalog/category/{id}`, `catalog/stock/{sku}`, `catalog/order`) in the mock store: the file store locally, Upstash on the preview.
- One function `readCatalog(store)` merges the seed with the overlay. Every shop catalogue handler and every admin handler reads through it.
- Stock is seeded once from today's `stockQty` values, then stored.
- A demo "Reset catalogue" stays out of A2 (deleting `.mock-store/` resets locally).
- Deleting `src/mocks/` still breaks nothing (§11.7).

## 3. Endpoints (`/api/admin/...` → resolver → mock / backend; contracts in API-CONTRACTS.md)

| Method + path | Permission | Notes |
|---|---|---|
| `GET products?q&status&category&type&season&fit&stock&sort&page` | products.view | paginated |
| `POST products` | products.create | Zod; slug unique (409) |
| `GET/PATCH products/{id}` | view / edit | PATCH with `version` (Q7: stale-edit check) |
| `DELETE products/{id}` | products.delete | Q4 |
| `POST products/{id}/duplicate` | products.create | |
| `POST products/bulk` `{ ids, action }` | per action | max 100 ids |
| `GET products/export?…` | products.export | CSV (Q2) |
| `GET/PUT categories/tree` | categories.view / edit | order + parent |
| `POST categories`, `PATCH/DELETE categories/{id}` | create / edit / delete | |
| `GET inventory?…`, `POST inventory/adjust` | inventory.view / edit | adjust: `{ items: [{ sku, delta }], reason, note? }`, idempotency key |
| `GET inventory/{sku}/history`, `PUT inventory/thresholds` | view / edit | |

Limits: writes rate-limited per staff member (60/min) and globally. Origin checks are the same as A1.

## 4. Shop cache refresh (D-153, plan 07 §9)
- Admin route handlers call `revalidateTag(tag, { expire: 0 })` for price, stock and status, and every create (D-219, `is-immediate-tag.ts`).
- They call `revalidateTag(tag, 'max')` for text and SEO.
- Tags follow the plan 07 §9 table: `product:{id}`, `product-slug:{slug}`, `listing`, `category:{path}`, `facets:{path}`, `product-index`, `category-index`, `price:`, `stock:`, `nav`, `sitemap`, `llms`.
- E2E proof: edit a price in the admin → the mock shop product page shows it.

## 5. Routes, rendering, budgets
- All admin pages are dynamic and per staff (PPR shell + Suspense), noindex, no-store; the same as A1.
- **Lists:** the server renders the table and the filters come from `searchParams`. Client leaves only for the filter bar, selection and the bulk bar.
- **Editors:** a client form leaf (react-hook-form + Zod, the shared form fields).
- **Budgets:** server response ≤ 500 ms p75 on mocks; INP ≤ 200 ms; Lighthouse A11y / BP / Perf ≥ 90 on desktop.

## 6. Components
- **Reused:** Button, Input, Select, Textarea, Checkbox, Switch, Badge, Modal, Tabs, Dropdown, Pagination, Tooltip, Toast, Loader, Skeleton, Form + fields, PasswordField, AuditTimeline, StatCard.
- **New** (plan 07 §4):
  - DataTable and BulkActionBar (`shared/admin`);
  - FilterBar (URL-synced);
  - TreeView with keyboard moves;
  - MoneyInput (`ui`): poisha in, ৳ shown;
  - ConfirmDialog (`shared`): danger, optional "type to confirm";
  - StatusBadge (a Badge variant);
  - KeyValueList;
  - PermissionGate (UI hint only; the server decides).

## 7. State, hooks, URL
- **No new store** for lists: list state lives in the URL.
- `adminUi` gains `tableDensity` (persisted, no user data).
- **Editor drafts:** react-hook-form only. No persisted drafts in A2.
- **Hooks:**
  - `common`: `useListParams`, `useBulkSelection`, `useUnsavedChangesGuard`, `useConfirm`, `usePermission`;
  - products: `useAdminProductList`, `useProductEditor`;
  - categories: `useCategoryTree`;
  - inventory: `useInventory`, `useStockAdjust`, `useStockHistory`.
- **URL:** `/products?…` and `/inventory?…` as in §1; the editor tab is `?tab=basics|variants|seo|history`.
- ⌘K and the sidebar gain Products, Categories and Inventory, each shown only with its view permission.

## 8. Packages (proposals, §16; 7-day rule checked 2026-12-17)

| Package | Version | Why | Where |
|---|---|---|---|
| `@tanstack/react-table` | 9.3.1 (2026-10-12) | headless table state (D-163); our own UI | client leaf |
| `@atlaskit/pragmatic-drag-and-drop` | **4.0.0** (4.0.1 is from 2026-12-11, too new) | category reorder (D-166) | client leaf, lazy |
| `@atlaskit/pragmatic-drag-and-drop-hitbox` | 3.0.0 | drop edges in the tree | client leaf, lazy |
| `papaparse` + `@types/papaparse` | **5.7.1** (5.7.2 too new) / 5.5.2 | only if CSV import is in A2 (Q2) | server only |

The §14.7 review (maintainers, install scripts) runs again before install.

## 9. Batches (each one stops for review)
1. **Batch 1:** the catalogue overlay in the mock store, with shop handlers moved onto it (tests prove the shop is unchanged) + cache-tag helpers.
2. **Batch 2:** DataTable, FilterBar, BulkActionBar, ConfirmDialog, MoneyInput, StatusBadge + the common hooks.
3. **Batch 3:** Products list + bulk + export.
4. **Batch 4:** Product editor (new, edit, duplicate, delete).
5. **Batch 5:** Categories tree + edit.
6. **Batch 6:** Inventory (table, adjust, history, thresholds) + e2e + Lighthouse.

## 10. Questions (answer before code)
1. **Product images:** in A2, keep the mock's generated images (no upload) and add images with the media library later? Or bring the media library (upload → confirm, D-168) into A2?
2. **CSV:** export only in A2, or also import (upload → preview → confirm, needs `papaparse`)?
3. **Collections, navigation editor, audience landing blocks** (plan 07 module 3): later (with content), or in A2?
4. **Product delete:** only drafts that were never published can be deleted, and others are archived? Or allow hard delete for any product?
5. **Category delete:** blocked while it has products or child categories (move them first)?
6. **Reserved stock and back-in-stock requests** (D-170): cart holds and the "notify me" form are not built yet, so there is no data. Leave both views out until they exist, or build the screens on seeded mock data now?
7. **Two staff editing the same product:** refuse a save made from an old version ("This product was changed by someone else. Reload to see the changes.")? Or the last save wins?
8. **Slug change on a published product:** keep the old URL working with a 301 redirect to the new one (needs a redirect list in the backend contract), or let the old URL return 404?

## Appendix A — new admin text (batch 2, waiting for approval)
In `src/messages/en/admin.json`. `{…}` are filled in by code.

| Key | English |
|---|---|
| list.showing | Showing {from}–{to} of {total} |
| list.noResults | Nothing matches these filters. |
| list.clearFilters | Clear filters |
| list.search | Search |
| list.all | All |
| list.selectAll | Select all on this page (screen readers) |
| list.selectRow | Select {name} (screen readers) |
| list.selected | {count} selected |
| list.clearSelection | Clear selection |
| list.sortBy | Sort by {column} (screen readers) |
| list.bulkActions | Bulk actions (screen readers: name of the bar) |
| list.pagination / previous / next / page / pageStatus | Pagination · Previous · Next · Page {n} · Page {n} of {total} |
| confirm.cancel | Cancel |
| confirm.typeToConfirm | Type {word} to confirm |
| productStatus.draft / active / archived | Draft · Active · Archived |

## Appendix B — new admin text (batch 3, waiting for approval)
In `src/messages/en/admin.json`. `{…}` are filled in by code.

| Key | English |
|---|---|
| productsTitle | Products (browser tab) |
| products.heading | Products |
| products.export / exportSelected | Export CSV · Export selected |
| products.columns.* | Photo · Name · Status · Category · Price · Stock · Updated |
| products.filters.* | Search name or slug · Status · Category · Type · Season · Fit · Stock |
| products.stock.in_stock / low / out | In stock · Low stock · Out of stock |
| products.skus | {count} SKUs |
| products.density.label / comfortable / compact | Row height · Comfortable · Compact |
| products.bulk.publish / archive / setCategory | Publish · Archive · Change category |
| products.confirm.publishTitle | Publish {count} products? |
| products.confirm.publishMessage | They will show in the shop straight away. |
| products.confirm.archiveTitle | Archive {count} products? |
| products.confirm.archiveMessage | They will be hidden from the shop. You can publish them again later. |
| products.confirm.categoryTitle | Change category of {count} products |
| products.confirm.categoryLabel / apply / saving | New category · Apply · Saving… |
| products.done | {count} products updated. |
| products.unchanged | Nothing changed: these products were already like that. |
| products.failed | Could not save the change. Please try again. |
