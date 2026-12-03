# HOOKS

Approved with Plan Part 2 (D-085). Status: none built yet.

## Super hooks (§10A, D-002, D-003)

Location `src/app/_hooks/<domain>/`. Return types in `src/app/_types/hooks/`.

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
| `useMegaMenu` · `useMobileNav` | `ui` selectors, `use-focus-trap` | open state + handlers | header leaves |
| `useCountdown` | `use-server-time` | `remaining, isOver` | `Countdown` |
| `useConsent` · `useAnalytics` | consent state, analytics service (D-046) | `consent, accept(), reject()`, `track()` | `ConsentBanner`, `AnalyticsLoader` |
| Auth forms: `useLoginForm`, `useRegisterForm`, `useOtp`, `usePasswordReset`, `useEmailVerification` | RHF + Zod + services | form API, cooldowns | auth page leaves (Part 3 details) |

Generic hooks (`_hooks/common/`): `use-debounced-value`, `use-focus-trap`, `use-media-query`, `use-server-time`,
`use-delayed-flag`, `use-rehydrate-persisted`, `use-abortable`, `use-click-outside`, `use-escape-key`.

