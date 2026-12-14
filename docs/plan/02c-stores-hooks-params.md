# PLAN — PART 2c: STORES · SUPER HOOKS · URL PARAMS

## 1. Zustand stores (§10, D-016–D-020)

Each store: `src/store/<domain>/{create-<domain>-store.ts, <domain>-selectors.ts, <domain>-outside.ts?}`; types in
`src/types/store/<domain>.ts`; context hooks in `src/hooks/store/use-<domain>-store.ts` (D-019).
`devtools` only when `NODE_ENV=development` (§10.7b).

| Store | Kind (reason) | State | Actions | Selectors | persist |
|---|---|---|---|---|---|
| `session` | module-level (no user data, read by refresh bucket, D-020) | `status: active\|refreshing\|expired`, `refreshStartedAt` | `startRefresh`, `endRefresh`, `expire` (+ outside fns) | `selectStatus`, `selectIsRefreshing` | no |
| `ui` | module-level (no user data) | `toasts[]`, `cartDrawerOpen`, `filterSheetOpen`, `menuOpen`, `menuAudience` (D-208: replaces `mobileNavOpen`, `megaMenuOpenId`) | `pushToast`, `dismissToast`, `open/close*` | per field | no |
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
2. `src/hooks/common/use-rehydrate-persisted.ts` calls `rehydrate()` in an effect after mount and exposes `isHydrated`.
3. Until hydrated, draft-driven UI renders the same neutral state as the server (empty form defaults) → identical HTML on
   both sides, even when the component is part of a prerendered static shell (Cache Components).
4. Forced expiry keeps drafts; user logout clears them (D-020, §12.8, §13.6).

## 2. Super hooks (§10A, D-002, D-003) → `docs/HOOKS.md` on approval

Location `src/hooks/<domain>/`. Return types in `src/types/hooks/`.

| Super hook | Composes (one file each) | Returns (summary) | Called by (client leaf) |
|---|---|---|---|
| `useAuth` | `use-auth-store` selectors, `use-login`, `use-logout`, `use-register` | `user, status, isAuthenticated, login(), logout(), register()` | `AccountButton`, auth forms |
| `useHydrateAuth` | `use-auth-store` | `void` (seeds store) | `AuthHydratorClient` |
| `useSessionWatcher` | `use-session-status`, `use-logout`, `use-toast` | `void` (toast + logout + full navigation, D-020) | `SessionWatcher` |
| `useRefreshOverlay` | `use-session-status`, `use-delayed-flag` (~400 ms) | `visible` | `RefreshOverlay` |
| `useToasts` | `ui` selectors | `toasts, dismiss` | `ToastRegion` |
| `useCart` | `use-cart-store`, `use-cart-mutations`, `use-optimistic-qty`, `use-analytics` | `lines, pricing, count, add(), updateQty(), remove(), applyCoupon(), removeCoupon(), status, errors` | `CartDrawer`, `CartLineActions`, cart page leaves |
| `useCartDrawer` | `ui` selectors | `open, setOpen` | `CartButton`, `CartDrawer` |
| `useWishlist` | `use-wishlist-store`, `use-wishlist-mutations` | `has(id), toggle(id), count, items` | `WishlistToggle`, `ProductCardActions`, wishlist page |
| `useProductListing` | `use-listing-params`, `use-sort`, `use-pagination-params` | `params, setSort(), goToPage(), resultCount` | `ListingToolbar`, `ListingPagination` |
| `useFilters` | `use-listing-params`, `use-debounced-value` | `active, toggle(), setPrice(), clearAll()` (page → 1) | `FilterPanel`, `MobileFilterSheet`, `ActiveFilterChips` |
| `useProductDetail` | `use-variant-params`, `use-availability`, `use-add-to-cart` | `selectedColour, selectedSize, sku, availability, selectColour(), selectSize(), addToCart(), canAdd` | `VariantPicker`, `PurchaseActions` |
| `useGallery` | `use-carousel-index` | `index, next(), prev(), goTo()` | `Gallery` |
| `useSearchBar` | `use-debounced-value`, `use-suggest` (abortable) | `query, setQuery, suggestions, submit()` | `SearchBar` |
| `useSearchResults` | `use-listing-params` | `params, setSort(), goToPage()` | search page leaves |
| `useCheckout` | `use-checkout-store`, `use-checkout-step-param`, `use-reservation-timer`, `use-idempotency-key` | `session, step, goToStep(), expiresIn, placeOrder(), paymentStatus` | checkout step leaves |
| `useCheckoutAddress` / `Delivery` / `Payment` | RHF + Zod schema, `use-district-options` (division → district, D-081), server checkout session | form API + `submit()` | each step form |
| `useGiftCardPurchase` | RHF + Zod, gift-card services (D-080) | form API, denominations | `/gift-cards` leaves |
| `useOrderTracking` | `track-order` service | `track(), result, status` | tracking form |
| `useAccountOrders` · `useReturns` · `useAddresses` · `useLoyalty` · `useProfile` | services + params | lists, mutations, states | account leaves |
| `useLocaleSwitch` | `use-pathname`, `use-search-params` | `otherLocaleHref` | `LocaleSwitcher` |
| `useSiteMenu` (D-208; replaces `useMegaMenu` · `useMobileNav`) | `ui` selectors; focus/Esc from native `<dialog>` | open state, audience, handlers | header + menu leaves |
| `useCountdown` | `use-server-time` | `remaining, isOver` | `Countdown` |
| `useConsent` · `useAnalytics` | consent state, analytics service (D-046) | `consent, accept(), reject()`, `track()` | `ConsentBanner`, `AnalyticsLoader` |
| Auth forms: `useLoginForm`, `useRegisterForm`, `useOtp`, `usePasswordReset`, `useEmailVerification` | RHF + Zod + services | form API, cooldowns | auth page leaves (Part 3 details) |

Generic hooks (`src/hooks/common/`): `use-debounced-value`, `use-focus-trap`, `use-media-query`, `use-server-time`,
`use-delayed-flag`, `use-rehydrate-persisted`, `use-abortable`, `use-click-outside`, `use-escape-key`.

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
| `/checkout/*` | step = path segment; `cid` (checkout id) | uuid | — (missing → create session) | push |
| `/order/[orderId]/*` | `orderId` path | id format | — | — |
| `/account/orders`, `/account/returns` | `page` | int ≥ 1 | 1 | push |
| auth pages | `returnTo` | same-origin relative path only | `/[locale]` | — |
| `/reset-password`, `/verify-email` | `token` | string | — | — |

Canonical always strips params (D-043). Filters reset `page` to 1 (§13.4).

See `docs/STATE.md` and `docs/HOOKS.md` → "Audit changes" (D-136–D-140): these override §1–§3 above.
