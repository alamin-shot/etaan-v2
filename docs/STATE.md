# STATE

Approved with Plan Part 2 (D-085). Client state: Zustand (D-016). Status: `ui` store built (M1 theme, M2 menu). URL params: none new in M2 (the menu never changes the URL).

## 1. Zustand stores (§10, D-016–D-020)

Each store: `src/store/<domain>/{create-<domain>-store.ts, <domain>-selectors.ts, <domain>-outside.ts?}`; types in
`src/types/store/<domain>.ts`; context hooks in `src/hooks/store/use-<domain>-store.ts` (D-019).
`devtools` only when `NODE_ENV=development` (§10.7b).

| Store | Kind (reason) | State | Actions | Selectors | persist |
|---|---|---|---|---|---|
| `session` **(built, M5 batch 3)** | module-level (no user data, read by refresh bucket, D-020); outside-React access via `session-outside.ts`; `expired` is final for the page | `status: active\|refreshing\|expired`, `refreshStartedAt` | `startRefresh`, `endRefresh`, `expire` (+ outside fns) | `selectStatus`, `selectIsRefreshing` | no |
| `ui` | module-level (no user data) | **Built: `theme: light\|dark`** (M1, synced from `<html>` after mount, D-182); **`menuOpen`, `menuAudience: men\|women\|juniors`** (M2, D-208: the ☰ menu replaces `megaMenuOpenId` and `mobileNavOpen`); later: `toasts[]`, `cartDrawerOpen`, `filterSheetOpen` | `setTheme`, `openMenu`, `closeMenu`, `setMenuAudience` (built); `pushToast`, `dismissToast`, `open/close*` | `selectTheme`, `selectSetTheme`, `selectMenuOpen`, `selectMenuAudience`, `selectMenuActions` (use with `useShallow`) | no |
| `auth` **(built, M5 batch 4: `create-auth-store`, `AuthStoreProvider` in the shop layout, `use-auth-store`)** | per-request (user profile, §10.7) | `status: unknown\|anonymous\|authenticated`, `user` (id, name, email?, phone?, roles, verified flags) | `hydrate(user)`, `setUser`, `clear` | `selectUser`, `selectIsAuthenticated`, `selectStatus` | no (never) |
| `cart` | per-request (user data) | **Built (L5, D-280):** `cart` (server snapshot), `count` (header; from `/cart/count` until the cart loads), `drawerOpen`, `pendingLineIds[]`, `quickAdd` (product of the open size sheet) | `setCart`, `setCount`, `openDrawer`, `closeDrawer`, `setPending`, `openQuickAdd`, `closeQuickAdd` | `selectCart`, `selectCartCount`, `selectDrawerOpen`, `selectPendingLineIds`, `selectQuickAdd`, `selectOpenQuickAdd`, `selectCartActions` (with `useShallow`) | no (server is truth) |
| `wishlist` | per-request (user data) | `productIds[]`, `status` | `setItems`, `toggleOptimistic`, `rollback` | `selectHas(id)`, `selectCount` | no |
| `checkout` | per-request (user data) | **Built (L8, D-283):** `checkoutId`, `status: idle\|placing\|unsure\|placed`, `key` (idempotency key of the current try). Never the address, phone or amounts | `beginPlacing` (null while busy), `setPlaced`, `setUnsure`, `setIdle(keepKey?)` | `selectPlaceStatus(checkoutId)`, `selectCheckoutActions` | no — drafts are server-side only (D-075) |

Providers (`src/store/provider/`, thin, children only, D-019): `AuthStoreProvider`, `CartStoreProvider`,
`WishlistStoreProvider`, `CheckoutStoreProvider` (checkout layout only). Root layout composes them; `SessionWatcher` is a child
of the auth provider (D-026).

**Replaced by D-227 (M5-Q1 B):** pages stay fully static; a small client leaf reads the non-httpOnly `sx` cookie and only then calls `GET /auth/me` (`callShop`); protected pages check on the server. Old text, for history: **Auth on first load (Cache Components-safe):** root layout renders `<Suspense fallback={null}><AuthHydrator/></Suspense>`
inside the auth provider. `AuthHydrator` is a server component that reads cookies (dynamic hole), calls `get-me`, and renders
a tiny client leaf that seeds the store via `useHydrateAuth`. The shell stays static; header account slot has fixed size
(no CLS). Same pattern seeds `cart` count and `wishlist` ids.

### `persist` vs hydration (deferred check — verified)

Source: Zustand "Persisting store data" (https://zustand.docs.pmnd.rs/reference/integrations/persisting-store-data):
- In Next.js, reading browser storage during render makes server and client HTML differ → hydration errors (section "Usage in Next.js").
- `skipHydration: true` stops automatic hydration; the app calls `store.persist.rehydrate()` itself; `persist.hasHydrated()`
  tells whether it finished; `version` + `migrate` handle schema changes; `partialize` picks stored fields;
  `createJSONStorage(() => sessionStorage)` selects storage.

Plan (applies only to future NON-personal drafts; checkout drafts are server-side, D-075):
1. Draft store slice uses `persist` with `skipHydration: true`, `version: 1`, `migrate`, `partialize` (draft fields only), `sessionStorage`.
2. `src/hooks/common/use-rehydrate-persisted.ts` calls `rehydrate()` in an effect after mount and exposes `isHydrated`.
3. Until hydrated, draft-driven UI renders the same neutral state as the server (empty form defaults) → identical HTML on
   both sides, even when the component is part of a prerendered static shell (Cache Components).
4. Forced expiry keeps drafts; user logout clears them (D-020, §12.8, §13.6).


## 3. URL-params map (§13; parsers in `src/lib/params/<feature>/`, types in `src/types`)

| Route | Param | Parser / validation | Default | Change via |
|---|---|---|---|---|
| `/c/[...slug]`, `/search` | `sort` | enum `relevance\|newest\|price_asc\|price_desc` | `relevance` (search) / `newest` (category) — proposed | replace |
| same | `page` | int ≥ 1 | 1 | push (real navigation) |
| same | `size`, `colour` | comma list of known codes | none | replace, page → 1 |
| same | `price` | `min-max` ints (BDT) | none | replace (debounced), page → 1 |
| same | `inStock` | `1` | off | replace, page → 1 |
| `/search` | `q` | trimmed string 2–100 | — (empty → no results state) | push on submit |
| `/p/[slug]` | `colour`, `size` | must exist on product | first in-stock colour; no size | replace |
| `/checkout/{address\|payment\|review}` | step = path segment; `cid` (checkout id), read on the server inside `<Suspense>` | `checkoutIdSchema` | — (missing or not yours → `/cart`; an unfinished earlier step → that step; already ordered → the order page) | push |
| `/order/[orderId]/success` | `orderId` path, read on the server inside `<Suspense>` | `orderIdSchema` | — (not yours or unknown → "We can't show this order here") | — |
| `/account/orders` (L9; `/account/returns` later) | `page`, read on the server inside `<Suspense>` | int ≥ 1 | 1 | push |
| `/track` (L9) | none: the order number and phone never go in a URL | — | — | — |
| `/admin/seo` (D-310) | `q`, `kind` (page, category), `text` (own, auto) | `seoListQuerySchema` | no filter | replace |
| `/admin/categories` (D-310) | `tab` (path of the top row) | `currentCategoryTab` | first tab | push (link) |
| `/admin/orders` (L10) | `q`, `status`, `payment`, `from`, `to`, `page` | `adminOrderQuerySchema` | no filter, page 1 | replace (filters), push (page) |
| auth pages | `returnTo` | same-origin relative path only | `/` | — |

Canonical always strips params (D-043). Filters reset `page` to 1 (§13.4).

## M4 as built (D-218)
- Store `listing` (`src/store/listing/`): per-request factory + `ListingStoreProvider` around the grid only, keyed by the serialized params (a filter change makes a fresh store). State: initialCount, added cards, lastPage, totalPages, total, status. Not persisted, no user data; devtools in development.
- URL: `view=large|compact` (default omitted), `price=min-max` (taka), `inStock=1`, comma lists for facets, `sort` (default omitted: `newest` on categories, `relevance` on search), `page` (restores pages 1–n, capped at 5).
- Filter/sort/density changes: `router.replace` (no scroll). Load more: `history.replaceState` (no re-render). Both start from the live `location.search`.

- `ui` store: `productDrawer` (`size-guide` \| `details` \| `delivery` \| null), one panel at a time (D-220).
- Store `search` (`src/store/search/`): module-level, client-only: dialog open, suggestions and their status. No user data, not persisted (D-221).
- Product URL: `colour` (default = first colour), `size` (default none); unknown values fall back; other params are kept.

## Persisted drafts
None. Checkout drafts are server-side, keyed to the cart session cookie and linked to the user on login (D-075, D-082). `persist` is reserved for future non-personal drafts.

## Audit changes (D-136–D-140) — APPROVED

- `ui` store adds:
  - `quickAdd: { productSlug } | null` (one shared picker, D-138);
  - ~~`searchModalOpen`~~: became the `search` store (D-221).

  It is still module-level and holds no user data.
- URL params, listing and search:
  - `fit`, `productType`, `season` (comma lists of known codes; replace; page → 1);
  - `sort` adds `best_selling` and `name_asc`;
  - `page` is now set by **Load more** with `router.replace` (no history spam), and stays crawlable as `<a href="?page=n">` (D-136).
- robots: filter and sort params are disallowed, and `page` is never disallowed (D-142).

## Admin (Part 7)
Planned only; see `docs/plan/07-admin-dashboard.md` §13–§16 (D-147–D-169). Written in detail at milestone 7.

- M3: no new stores. Newsletter outcome stays in react-hook-form state (one form only).

## M5 additions (D-230)
- `ui` store: `activePrompt` (the one login prompt shown this page view) and `promptDismissals` (prompt id → dismissed-at, `persist` to localStorage with `skipHydration`, version 1; not personal data). Cleared never by logout (it is a UI preference).

## M5 batch 4 as built
- `ui` store: `toasts[]` (`pushToast(message, action?)` — L5: optional button such as "View bag", `dismissToast`), `activePrompt: { id, open } | null` (`claimPrompt`, `dismissPrompt`, `releasePrompt`), `promptDismissals` persisted to localStorage key `etaan-prompts` (`persist`, `skipHydration`, version 1, `partialize`, Zod-checked `migrate`/`merge`); slice file `store/ui/ui-feedback-slice.ts`, outside fns `store/ui/ui-outside.ts`.
- `auth` store: `status: unknown|anonymous|authenticated`, `user`; actions `setUser`, `setAnonymous`. Never tokens.
## M5 batch 5 + passwordless rework (D-239, D-240)
- No new store. The sign-in code step (phone or email + resend seconds) lives in hook memory only: a phone number or email never goes into the URL or storage. **D-289:** `code-sent` store (module-level, sessionStorage `etaan-code-sent`, version 1, `skipHydration`): `waits` = marker (purpose + 16-bit hash) → when a new code may be asked for. The SMS/email choice is a form value. Form values stay in react-hook-form (§7.6); nothing persisted.
- URL params: `/login?returnTo=<path+query>&reason=expired` (returnTo checked by `safeReturnTo` and read when used; `reason` read by a small server hole; other reasons ignored). `/register?…` → 308 `/login?…` (query kept).
- Cookie `demo_mbx` (httpOnly, mocks outside production only): the demo mailbox id of this browser (D-229).
## M5 batch 7 — Google / Facebook (D-243)
- No new store. URL params: `/login?error=oauth|oauth-unverified|oauth-no-email&provider=google|facebook&returnTo=` (read by `parse-oauth-notice` in the notice hole; unknown values ignored).
- Cookie `oauth_tx` (httpOnly, Lax, path `/login/oauth`, 10 min): `{ provider, state, verifier, returnTo }`; cleared on every callback.
## M5 batch 8 (D-246, D-247)
- No new store. `/account` reads the user on the server (`requireUser`); after a change the client sets `auth.user` and calls `router.refresh()`.
- Open/closed and "saved/added" flags of the inline forms are local state inside `useNameEdit` / `useAddContact` (one component's UI only, §10.5).
- Protection: proxy `authGate` (`at` → pass; `sx` only → `GET /session/renew?returnTo=`; none → `/login?returnTo=`); signed in on `/login` → `/account`.
## Batch 8 fixes (D-248, D-249)
- Cross-tab: one BroadcastChannel object per tab (send + listen). Private paths (`isPrivatePath`: /account…) leave for login on another tab's logout; PrivateArea hides content at once.
- `<html data-session>` (set by the theme script when `sx` exists) keeps the /login form invisible until the first auth check ends.

## Admin A1 (D-250)
- `adminSession` (per-request provider `AdminSessionProvider`): staff profile, permissions, status. SSR-safe factory.
- `adminUi` (module-level, persisted `admin-ui`, no user data): sidebar collapsed, palette open (not persisted).
- Since D-269 the admin shares the shop's origin, so localStorage/sessionStorage are shared: admin keys (`admin-ui`, `admin-theme`) never hold user data or tokens. Staff cookies are Path=/admin, so shop pages never see them.
- URL: overview `?range=today|7d|30d|custom&from=&to=`; login `?returnTo=&reason=expired|idle`.

## A2 batch 2 (D-259)
- `adminUi` gains `selection: string[]` (ticked rows of the current list; not persisted; cleared when the list's page/filter/sort key changes) + `toggleSelected`, `setSelection`.
- Admin list URL params: `q`, `sort` (`name` / `-name`), `page`, plus each list's own filters (batch 3+).

## A2 batch 3 (D-260)
- `adminUi` gains `density: "comfortable" | "compact"` + `setDensity`; persisted with `navCollapsed` (`admin-ui`, version 2; version 1 data gets "comfortable").
- `/products` URL: `q`, `status`, `category`, `type`, `season`, `fit`, `stock` (in_stock|low|out), `sort` (name|-name|price|-price|updated|-updated; default -updated left out of links), `page`. Bad values are dropped one by one.
- Bulk dialog, chosen category and the result message: state inside `useProductBulk` (one leaf, not shared).

## A2 batch 4 (D-262)
- Editor: no store. react-hook-form holds the product; the version and notices live in `useProductSave`. URL: `/products/new`, `/products/<id>?tab=basics|variants|photos|history` (replaceState). No drafts persisted (the leave dialog guards unsaved changes).

## L1 photos (D-266)
- Product editor form (react-hook-form) holds `photos: [{ mediaId, colour, alt, url, width, height }]`; saved as `{ mediaId, colour, alt }`. Upload progress is local hook state (not persisted, not in a store). No new store, no new URL params (`?tab=photos` uses the existing editor tab param).

## L2 stock (D-267)
- Editor form adds `lowStockThreshold` (text, sent as a number) and `stock: [{ colour, size, qty }]` (text cells). The loaded stock (form default values) is the `from` of each change. No store, no new URL params.

## L3 categories (D-268)
- Category editor form (react-hook-form): parentId, sizeSet (new only; on edit they hold the saved values), name, slug, description, seoTitle, seoDescription, shown (= !hidden). No store; the category path is in the URL (`/categories/{path}`).

## Admin theme (plan 20 A, D-273)
- `adminUi` gains `themeChoice: "light" | "dark" | "system"` (starts "dark") + `setThemeChoice`. Not part of the persisted `admin-ui` value: it has its own localStorage key `admin-theme`, read by the admin's no-flash script. The staff member's saved choice (`me.theme`) wins on load. The shop's `theme` key and `ui.theme` are never touched by the admin.
- `adminUi` gains `notice` + `setNotice` (D-301): the result of the last products change; not persisted, cleared on leaving the list.

## Orders (L9–L11, D-284, D-285)
- No new store. The admin orders list keeps ticked rows in the `adminUi` store (`useBulkSelection`, cleared when the list's URL changes). Which step dialog is open and whether the address is being edited are visual states of one component.
- An order is always the server's: after every staff change the page is read again (`router.refresh()`).

## Consent (L12, D-287)
- `consent` (`src/store/consent/`): `choice` (loading | unset | granted | denied) and `settingsOpen`. Module-level: no user data, always "loading" on the server. The first-party cookie `consent` (12 months, readable by scripts) is the memory; the store only shares it.
- `sessionStorage` `purchase:<order id>`: the purchase event was sent in this tab.
