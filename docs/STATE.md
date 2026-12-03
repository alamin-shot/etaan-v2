# STATE

Approved with Plan Part 2 (D-085). Client state: Zustand (D-016). Status: none built yet.

## 1. Zustand stores (§10, D-016–D-020)

Each store: `src/store/<domain>/{create-<domain>-store.ts, <domain>-selectors.ts, <domain>-outside.ts?}`; types in
`src/app/_types/store/<domain>.ts`; context hooks in `src/app/_hooks/store/use-<domain>-store.ts` (D-019).
`devtools` only when `NODE_ENV=development` (§10.7b).

| Store | Kind (reason) | State | Actions | Selectors | persist |
|---|---|---|---|---|---|
| `session` | module-level (no user data, read by refresh bucket, D-020) | `status: active\|refreshing\|expired`, `refreshStartedAt` | `startRefresh`, `endRefresh`, `expire` (+ outside fns) | `selectStatus`, `selectIsRefreshing` | no |
| `ui` | module-level (no user data) | `toasts[]`, `cartDrawerOpen`, `mobileNavOpen`, `filterSheetOpen`, `megaMenuOpenId` | `pushToast`, `dismissToast`, `open/close*` | per field | no |
| `auth` | per-request (user profile, §10.7) | `status: unknown\|anonymous\|authenticated`, `user` (id, name, email?, phone?, roles, verified flags) | `hydrate(user)`, `setUser`, `clear` | `selectUser`, `selectIsAuthenticated`, `selectStatus` | no (never) |
| `cart` | per-request (user data) | `cart` (server snapshot), `status: idle\|loading\|error`, `pendingLineIds[]` | `setCart`, `setPending`, `setError` | `selectLineCount`, `selectLines`, `selectPricing` | no (server is truth) |
| `wishlist` | per-request (user data) | `productIds[]`, `status` | `setItems`, `toggleOptimistic`, `rollback` | `selectHas(id)`, `selectCount` | no |
| `checkout` | per-request (user data) | `checkoutId`, `expiresAt`, `paymentStatus` (§18.8), `idempotencyKey` | `setSession`, `setPaymentStatus`, `newIdempotencyKey` | per field | no — drafts are server-side only (D-075) |

Providers (`src/store/provider/`, thin, children only, D-019): `AuthStoreProvider`, `CartStoreProvider`,
`WishlistStoreProvider`, `CheckoutStoreProvider` (checkout layout only). Root layout composes them; `SessionWatcher` is a child
of the auth provider (D-026).

**Auth on first load (Cache Components-safe):** root layout renders `<Suspense fallback={null}><AuthHydrator/></Suspense>`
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
2. `src/app/_hooks/common/use-rehydrate-persisted.ts` calls `rehydrate()` in an effect after mount and exposes `isHydrated`.
3. Until hydrated, draft-driven UI renders the same neutral state as the server (empty form defaults) → identical HTML on
   both sides, even when the component is part of a prerendered static shell (Cache Components).
4. Forced expiry keeps drafts; user logout clears them (D-020, §12.8, §13.6).


## 3. URL-params map (§13; parsers in `src/lib/params/<feature>/`, types in `_types`)

| Route | Param | Parser / validation | Default | Change via |
|---|---|---|---|---|
| `/c/[...slug]`, `/search` | `sort` | enum `relevance\|newest\|price_asc\|price_desc` | `relevance` (search) / `newest` (category) — proposed | replace |
| same | `page` | int ≥ 1 | 1 | push (real navigation) |
| same | `size`, `colour` | comma list of known codes | none | replace, page → 1 |
| same | `price` | `min-max` ints (BDT) | none | replace (debounced), page → 1 |
| same | `inStock` | `1` | off | replace, page → 1 |
| `/search` | `q` | trimmed string 2–100 | — (empty → no results state) | push on submit |
| `/p/[slug]` | `colour`, `size` | must exist on product | first in-stock colour; no size | replace |
| `/checkout/*` | step = path segment; `cid` (checkout id) | uuid | — (missing → create session) | push |
| `/order/[orderId]/*` | `orderId` path | id format | — | — |
| `/account/orders`, `/account/returns` | `page` | int ≥ 1 | 1 | push |
| auth pages | `returnTo` | same-origin relative path only | `/[locale]` | — |
| `/reset-password`, `/verify-email` | `token` | string | — | — |

Canonical always strips params (D-043). Filters reset `page` to 1 (§13.4).

## Persisted drafts
None. Checkout drafts are server-side, keyed to the cart session cookie and linked to the user on login (D-075, D-082). `persist` is reserved for future non-personal drafts.

## Audit changes (D-136–D-140) — APPROVED

- `ui` store adds:
  - `quickAdd: { productSlug } | null` (one shared picker, D-138);
  - `searchModalOpen` (mobile, D-140).

  It is still module-level and holds no user data.
- URL params, listing and search:
  - `fit`, `productType`, `season` (comma lists of known codes; replace; page → 1);
  - `sort` adds `best_selling` and `name_asc`;
  - `page` is now set by **Load more** with `router.replace` (no history spam), and stays crawlable as `<a href="?page=n">` (D-136).
- robots: filter and sort params are disallowed, and `page` is never disallowed (D-142).

## Admin (Part 7)
Planned only; see `docs/plan/07-admin-dashboard.md` §13–§16 (D-147–D-169). Written in detail at milestone 7.
