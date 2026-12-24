# HOOKS

Approved with Plan Part 2 (D-085). Status: none built yet.

## Super hooks (§10A, D-002, D-003)

Location `src/hooks/<domain>/`. Return types in `src/types/hooks/`.

| Super hook | Composes (one file each) | Returns (summary) | Called by (client leaf) |
|---|---|---|---|
| `useAuth` | `use-auth-store` selectors, `use-login`, `use-logout` (no register: passwordless, D-240) | `user, status, isAuthenticated, login(), logout()` | `AccountButton`, auth forms |
| `useHydrateAuth` | **built (M5 batch 4)**: `use-auth-store`, `readSessionStamp`, `getMe` | `void`: no `sx` → anonymous (no request); else `GET /auth/me` (`callShop`) (D-227 Q1 B) | `useAuthSync` → `AuthSync` |
| `useSessionWatcher` | **built (M5 batch 3)**: `useSessionStore(selectSessionStatus)` + `endExpiredSession` (`src/lib/auth/`) | `void`: once per page, `logout({reason:"expired"})` then full navigation to `/login?returnTo=…&reason=expired` (D-020, D-236, D-238). Toast added in batch 4 | `SessionWatcher` (batch 4) |
| `useRefreshOverlay` | **built (M5 batch 4)**: `use-session-store`, `use-delayed-flag` (400 ms) | `visible` | `RefreshOverlay` |
| `useToasts` | `ui` selectors | `toasts, dismiss` | `ToastRegion` |
| `useCart` | `use-cart-store`, `use-cart-mutations`, `use-optimistic-qty`, `use-analytics` | `lines, pricing, count, add(), updateQty(), remove(), applyCoupon(), removeCoupon(), status, errors` | `CartDrawer`, `CartLineActions`, cart page leaves |
| `useCartDrawer` | `ui` selectors | `open, setOpen` | `CartButton`, `CartDrawer` |
| `useWishlist` | `use-wishlist-store`, `use-wishlist-mutations` | `has(id), toggle(id), count, items` | `WishlistToggle`, `ProductCardActions`, wishlist page |
| `useProductListing` | `use-listing-params`, `use-sort`, `use-pagination-params` | `params, setSort(), goToPage(), resultCount` | `ListingToolbar`, `ListingPagination` |
| `useFilters` | `use-listing-params`, `use-debounced-value` | `active, toggle(), setPrice(), clearAll()` (page → 1) | `FilterPanel`, `MobileFilterSheet`, `ActiveFilterChips` |
| `useProductDetail` | `use-variant-params`, `use-availability`, `use-add-to-cart` | `selectedColour, selectedSize, sku, availability, selectColour(), selectSize(), addToCart(), canAdd` | `VariantPicker`, `PurchaseActions` |
| `useGallery` | `use-carousel-index` | `index, next(), prev(), goTo()` | `Gallery` |
| `useSearchBar`, `useSearchResults` | — | replaced in M4 by the search hooks below (D-221) | — |
| `useCheckout` | replaced by the four hooks in "Checkout (L7–L8)" below (D-283) | — | — |
| `useCheckoutAddress` / `Delivery` / `Payment` | replaced by `useAddressForm`, `usePaymentForm` (D-283) | — | — |
| `useGiftCardPurchase` | RHF + Zod, gift-card services (D-080) | form API, denominations | `/gift-cards` leaves |
| `useOrderTracking` | `track-order` service | `track(), result, status` | tracking form |
| `useAccountOrders` · `useReturns` · `useAddresses` · `useLoyalty` · `useProfile` | services + params | lists, mutations, states | account leaves |
| `useSiteMenu` (built M2, D-208; replaces `useMegaMenu` · `useMobileNav`) | `ui` selectors via `useUiStore` + `useShallow` | `open, audience, openMenu, closeMenu, toggleMenu, selectAudience(id)` | `MenuButton`, `MenuPanel`, `HeaderScroll` |
| `useCloseOnLinkClick` (M2) | document click listener while open | — | `MenuPanel` |
| `useHideOnScroll` (M2, `hooks/common`) | scroll + rAF, local visual state | `hidden, reveal()` | `HeaderScroll` |
| `useHydrated` (M2, `hooks/common`) | `useSyncExternalStore` | `boolean` | — (kept for client-only leaves; its user `useLocaleOptions` was removed, D-238) |
| `useFormField` (M2, `hooks/form`) | `useFormContext` | `field` (register), `error` | `shared/form/TextField` |
| `useNewsletterForm(messages)` (M2, connected M3; no locale since D-238) | RHF + `zodResolver(createNewsletterSchema)` + `subscribeToNewsletter` service | `{ form, onSubmit, status: idle|success|rate_limited|failed, submitting }`; success clears the field with `setValue` (not `reset`, which drops the success state); takes a `handoff` (email, focus, pending submit) from the plain form (D-222) | `NewsletterFormLive` |
| `useNewsletterLoader(handoff)` (D-222) | `whenNear` (IntersectionObserver 400px + `focusin`) | `live` flag + the plain form's email/focus/pending submit, so the RHF form takes over without losing input | `NewsletterForm` |
| `useErrorMessages` (M2, `hooks/i18n`) | the English errors dictionary (D-238) | `t` | `error.tsx`, `global-error.tsx` |
| `useCountdown` | `use-server-time` | `remaining, isOver` | `Countdown` |
| `useConsent` · `useAnalytics` | consent state, analytics service (D-046) | `consent, accept(), reject()`, `track()` | `ConsentBanner`, `AnalyticsLoader` |
| Auth forms: built as `useOtpLogin` (D-240; no register, reset or email-verify forms) | RHF + Zod + services | form API, cooldowns | auth page leaves (Part 3 details) |

Generic hooks (`src/hooks/common/`): `use-debounced-value`, `use-focus-trap`, `use-media-query`, `use-server-time`,
`use-delayed-flag`, `use-rehydrate-persisted`, `use-abortable`, `use-click-outside`, `use-escape-key`.

**Built in M1 (2026-12-05):**
- `use-disclosure` → `{ open, onOpen, onClose, onToggle }`; demos, Dropdown, Select.
- `use-dialog-element(open, onClose)` → `<dialog>` ref: showModal, animated close, scroll lock, Esc/backdrop close, focus return (D-190); Modal, Drawer.
- `use-anchored-popover({ open, onClose, anchorRef, placement, matchWidth })` → floating ref: native `popover="manual"` or fallback, positioning, Esc + outside click (D-191, D-199); Popover.
- `use-menu()` → menu-button state, refs, key handlers; Dropdown. `use-listbox(onChoose)` → listbox state, refs, key handlers; Select.
- `use-tooltip()` → `{ id, open, wrapperProps }` (hover/focus, Esc); Tooltip.
- `use-tabs-keyboard(onChange)` → `{ listRef, onKeyDown }` (arrows/Home/End, automatic activation); Tabs.
- `use-range-fill` → CSS vars for the filled track (D-201); Slider, RangeSlider. `use-carousel({ count, loop, onIndexChange })` → index, refs, prev/next, keys (scroll-snap); Carousel.
- `use-calendar(options)` → `{ focused, month, gridRef, onKeyDown, showMonth, pick }` (date-grid keys, min/max); Calendar.
- `use-tab-indicator(value)` → ref for the sliding underline; `use-slide-direction(index)` → `"next" | "prev" | undefined`; `use-auto-height(key)` → container ref keeping `--panel-h` (D-206); Tabs, TabLinks, TabLinksPanel.
- `use-sheet-drag(dialogRef, side, onClose)` → swipe-to-close on the bottom sheet (D-207); Drawer.
- `use-anchored-popover` now closes with an animation (`data-closing`, then hide) in both modes (D-206).
- `src/hooks/theme/use-theme()` → `{ theme, isDark, toggle }`: syncs from `<html data-theme>` after mount, saves to localStorage, follows other tabs (`storage` event) (D-182); ThemeToggle.
- `src/hooks/store/use-ui-store(selector)` → the only way to read the `ui` store (§10.3).
- Planned `use-focus-trap`, `use-click-outside`, `use-escape-key` are **not needed**: native `<dialog>` traps focus, and the popover hook handles outside click and Esc.

## Audit changes (D-136, D-138, D-140) — APPROVED

| Hook | Composes | Returns | Called by |
|---|---|---|---|
| `useQuickAdd` | `ui` store (`quickAdd` target), `use-cart-mutations`, availability service | `open(productSlug)`, `close()`, `target`, `sizes`, `select(size)`, `status` | `QuickAddTrigger` (tiny client leaf per card) + ONE lazy `QuickAddSizePicker` |
| `useLoadMore` | `use-listing-params`, catalog/search client service, `use-abortable` | `items`, `loadMore()`, `hasMore`, `status` (updates `?page=` via replace) | `ListingLoadMore` |
| `useCartRecommendations` | cart service `get-cart-recommendations` | `items`, `status` (fetches only when the drawer is open) | `CartDrawerRecommendations` |
| `useNewsletter` | RHF + Zod + `subscribe` service + BotID | form API, `status` | `NewsletterForm` |

- `useAddToCart` opens the drawer on success (D-138).
- `useFilters` gains `fit`, `productType` and `season`.
- `useProductListing` supports sorts `best_selling` and `name_asc`.

## Built in M4 (D-218)
| Hook | Composes | Returns | Used by |
|---|---|---|---|
| `useListingParams(defaultSort)` | `useSearchParams` → `paramsFromSearch` | `{ params, query? }` | navigation, filters, density |
| `useListingNavigation(defaultSort)` | `useRouter`, `useTransition` | `update` (page → 1), `setView` (keeps page), `clearAll`, `pending` | filters, density |
| `useFilters(defaultSort)` (super) | params + navigation + `Disclosure` | `FiltersApi`: drawer, openFacet, toggle, setSort, setInStock, activeCount | `FilterDrawer` |
| `usePriceRange` | `useDebouncedCallback` (500 ms) | `PriceRangeApi` | `PriceFacet` |
| `useLoadMore(options)` (super) | listing store + `listProducts` service | `LoadMoreApi`: shown, total, status, loadMore | `LoadMore` |
| `useAddedCards` | listing store selector | appended cards | `ListingGrid` |
| `useListingStore(selector)` | context store | selected slice | listing hooks |
| `useSelectedTab` | local visual state | `[tab, setTab]` | `RailTabs` |
| `useDebouncedCallback` (common) | timer ref | debounced function | `usePriceRange` |

### Product page and flash sale (D-219, D-220)
| Hook | Composes | Returns | Used by |
|---|---|---|---|
| `useProductDetail(data)` (super) | `useVariantParams` + `variantState` | selection, selectColour, selectSize, priced, stock, isColourSoldOut, isSizeSoldOut, skuNow() (the SKU at the moment of a press, D-302) | `SelectedPurchase` |
| `useVariantParams(options)` | `useSearchParams`, `history.replaceState` | selection, latest() (from the address right now), selectColour (clears size), selectSize | gallery, `useProductDetail` |
| `useProductDrawer(id)` | `ui` store `productDrawer` | open, onOpen, onClose; closes on leaving the page | `DrawerTrigger`, `InfoDrawer` |
| `useCountdown(endsAt)` | `fetchServerTime`, 1 s timer | ms left by server time, null until known | `FlashSaleCountdown` |

### Size guide, lightbox and search (D-221)
| Hook | Composes | Returns | Used by |
|---|---|---|---|
| `useSelectedSize` | local visual state | the chosen size and its setter | `SizeMeasurements` |
| `useOpenLightbox` | local visual state | which photo is open, open/close | `ProductGalleryView` |
| `useLightboxTrack` | scroll position, keyboard, `lib/dom/photo-*` | track ref, current photo, zoom, next/previous | `Lightbox` |
| `useSearchLauncher` | `search` store | open state and handler; loads the dialog on first use | `SearchLauncher` |
| `useSearchDialog` (super) | `useSearchForm`, `useSuggestions`, `search` store | form, onSubmit, onText, onClear, suggestions, open, onClose | `SearchDialog` |
| `useSearchForm` | react-hook-form + Zod, router | form, submit to `/search?q=` | dialog, `SearchPageForm` |
| `useSuggestions` | debounce + abort, suggest service, `search` store | asks for suggestions; an older answer never replaces a newer one | `useSearchDialog` |
| `useSearchStore(selector)` | module store | selected slice | search hooks |

## Admin (Part 7)
Planned only; see `docs/plan/07-admin-dashboard.md` §13–§16 (D-147–D-169). Written in detail at milestone 7.

## M5 batch 4 (built)
| Hook | Composes | Returns | Used by |
|---|---|---|---|
| `useAuthSync` | `useHydrateAuth`, `useBroadcastAuth` | `void` | `features/session/AuthSync` |
| `useBroadcastAuth` | `use-auth-store`, `subscribeAuthMessages`, `getMe` | `void`: other tab "logout" → anonymous, "login" → load user | `useAuthSync` |
| `useSessionWatcher(message)` | `use-session-store`, `endExpiredSession`, `pushToastOutside` | `void`: toast → logout {expired} + 3 s → login?returnTo | `SessionWatcher` |
| `useLoginPrompt(id)` | `use-auth-store`, `use-ui-store`, `usePromptClaim`, `useTextFieldFocus`, `useEscapeKey` | `{ visible, dismiss }` (anonymous only, one per view, not while typing, 7-day dismissal) | login prompt leaves (M6/M8) |
| `usePromptClaim(id, allowed)` | `use-ui-store`, `rehydratePromptDismissals`, `isPromptDismissed` | `void` | `useLoginPrompt` |
| `useToasts` | `use-ui-store` | `{ toasts, dismiss }` | `Toaster` |
| `useDelayedFlag`, `useTextFieldFocus`, `useEscapeKey` (common) | — | `boolean` / `boolean` / `void` | overlay, prompts |
## M5 batch 5 + passwordless rework (built, D-239, D-240)
| Hook | Returns | Used by |
|---|---|---|
| `useOtpLogin(t)` (super) | `{ contactForm, codeForm, step, channel, setChannel, onSendCode, onVerify, resend, changeContact }` | login `OtpLoginForm` |
| `useAccountLink()` | `/account`, `/login` or `/login?returnTo=…` | header `AccountLink` |
| sub-hooks | `useContactForm` (channel + phone/email, 422 → field text), `useCodeForm` (focus on open), `useOtpStep(scope)` (target + resend seconds; `sent`, `reopen` = continue with a code sent under 60 s ago, `used`, `clear`; D-289), `useAfterLogin` (store, broadcast "login", full load of safe `returnTo`), `useLazyZodResolver` | the above |
Removed (D-240): `usePhoneLogin`, `usePhoneForm`, `useRegister`, `useRegisterForm`, `useEmailLogin`, `useEmailActionForm`, `useForgotPassword`, `useResendVerification`, `useResetPassword`, `useVerifyEmail`, `usePasswordVisibility`.
## M5 batch 7 (D-243)
No new hooks: the Google / Facebook buttons are plain links rendered on the server.
## M5 batch 8 — /account (D-247)
- `useNameEdit(t, current)` → `{ open, saved, form, edit, cancel, onSave }` — NameRow.
- `useAddContact(t, channel)` → `{ channel, open, added, contactForm, codeForm, step, start, cancel, onSendCode, onVerify, resend }` (composes useContactForm, useOtpStep, useCodeForm) — ContactRow.
- `useAccountUser()` → `(user) => void`: store `setUser` + `router.refresh()` — used by the two above.
- `useLogout()` → `() => Promise<void>`: logout `{reason:"user"}`, store anonymous, broadcast, full load of `/` — LogoutButton.
- `useContactForm(t, channel = "sms")` now takes the first channel and maps 409 `CONTACT_IN_USE` to the field.
## Batch 8 fixes (D-248)
- `useLoginContinue()` → `boolean` (form may show): first check finds a live session → `location.replace(returnTo ?? "/account")` — LoginGate.
- `usePrivateVisible()` → `boolean`: false once anonymous with no `sx` stamp — PrivateArea.
- `useBroadcastAuth` now: another tab's "logout" on a private page → `/login?returnTo=…`.

## Admin A1 (D-250)
- auth: `useStaffLogin` (form, demo fill), `useTwoFactor` (code form) → StaffLoginForm, TwoFactorForm.
- session: `useStaffLogout`, `useAdminBroadcast`, `useActivityClock`, `useIdleLogout` → AdminSessionWatcher, IdleWarning.
- shell: `useAdminNav`, `useAdminUserMenu`, `useAdminBreadcrumb(items, t)` (trail for the top bar) → sidebar, mobile nav, user menu, AdminBreadcrumb.
- theme (D-273): `useAdminTheme()` → `{ choice, choose }` (applies, remembers, saves for the staff member) → AdminThemeSwitch; `useAdminThemeSync()` (saved choice, live "system", other tabs) → AdminSessionWatcher. Replaces `useStaffTheme`.
- palette: `usePaletteShortcut`, `useCommandPalette` → CommandPalette.
- overview: `useOverviewRange` → RangePicker, CustomRangeForm. `useChartCursor(count)` → `{ active, value, show, onLeave, onFocus, onBlur, onChange }`: the day read on the revenue chart (visual state only). ChartCursor. Also `useAdminErrorText`, `common/useIsMac`.

## A2 batch 2 — admin list blocks (D-259)
- `admin/common/useListParams` → `{ pending, sort, value(name), set(name, value), toggleSort(id), clear(names) }`; URL only, router.replace, page reset. Used by FilterBar (and the lists from batch 3).
- `admin/common/useListSearch(initial, commit)` → `{ text, onChange }`, 300 ms debounce. SearchFilter.
- `admin/common/useBulkSelection(resetKey)` → `{ selected, count, toggle, toggleAll(ids), clear }`; admin ui store; empty on a new key.
- `admin/common/usePermission()` → `(code) => boolean`; UI hint only.
- `admin/common/useDataTable(rows, columns, rowId)` → rows with rendered cells (tanstack core). DataTable.
- `common/useConfirmText(open, word?)` → `{ typed, setTyped, allowed }`. ConfirmDialog.
- `common/useMoneyInput(value, onChange)` → `{ text, onChange, onBlur }`. MoneyInput. `form/useFormMoneyField(name)`. MoneyField.

## A2 batch 3 — products list (D-260)
- `admin/products/useProductsTable(t)` (super hook) → `{ list (useListParams), bulk (useProductBulk), density (useTableDensity), actions (useProductRowActions), bulkButtons }`; takes all admin texts. Used by ProductsTable.
- `admin/products/useProductBulk(resetKey, t)` → `{ selection, dialog, open(action), close, categoryId, setCategoryId, pending, setNotice, confirm }`; calls `services/admin/products.bulkProducts`, then `router.refresh()`. The result goes to `adminUi.notice` (D-301).
- `admin/products/useProductsNotice()` → the result of the last products change (`adminUi.notice`); cleared on leaving the list. ProductsNotice.
- `admin/products/useTableDensity()` → `{ density, setDensity }` (admin ui store). DensityToggle, useProductsTable.

## A2 batch 4 — product editor (D-262)
- `useProductEditor(input)` (super hook, `ProductEditor` leaf) → `{ form, onInvalid, tab, save, actions, guard, choices, dirty, saving }`. Composes:
  - `useEditorTab` → `{ tab, setTab, first }` (`first` = the tab the page opened on) (`?tab=`, replaceState).
  - `useProductSave` → `{ onSubmit, notice, stale, reload }`: create → editor URL; update → new version, "Changes saved."; VERSION_CONFLICT → stale + Reload; SLUG_TAKEN → slug error on Basics.
  - `useProductActions` → `{ duplicate, duplicating, askDelete, deleteOpen, confirmDelete, cancelDelete, deleting, error }`.
  - `useEditorChoices` → sizes/colours for the chosen category; resets sizes when the size set changes (not after Discard).
  - `useUnsavedChangesGuard(dirty)` (common) → `{ open, leave, stay }`: link clicks + Back ask in our dialog, close/reload use the browser prompt.
- `useColoursField(options)`, `useSizesField(sizes)`: called by `ColoursField` / `SizesField`.
- `useFormSelectField`, `useFormTextareaField`: shared form fields.

## L1 photos (D-266)
- `admin/products/usePhotosField(choices)` → `{ groups (per chosen colour: photos, uploads), add(colour, files), shift(index, step), makeMain(index), remove, dismiss, error }`; composes useFieldArray("photos") + usePhotoUploads. PhotosTab.
- `admin/products/usePhotoUploads(onAdded)` → `{ uploads, add(colour, files, room), dismiss(key) }`: check → shrink → upload-url → PUT with progress → confirm, one file at a time (local state, visual progress only). usePhotosField.
- `useColoursField` change: removing a colour also removes its photos.

## L2 stock (D-267)
- `admin/products/useStockSave(form, t)` → `{ stale, save(productId, values) → { ok, stock } }`: changed cells as a checked set; STOCK_CHANGED → stale. useProductSave.
- `useProductSave` now takes `can`: stock first (inventory.edit), then the product only if products.edit and more than stock changed; `stale` is now the message to show (or null).
- `useEditorChoices` adds `stockIndex(colour, size)` (−1 = not saved yet).

## L3 categories (D-268)
- `admin/categories/useCategoryEditor({ path, version, initial, t })` → `{ form, onSubmit, notice, stale, reload, saving }`: create or save with the version check; follows a new path. CategoryForm.
- `admin/categories/useCategoryRow(id, t)` → `{ move(direction), moving, askDelete, deleteAsked, deleteOpen, confirmDelete, cancelDelete, deleting, error }`. CategoryRowActions.

## Plan 20 batch D (D-277)
- `common/useMenuKeys` — arrow, Home, End, Enter and Escape handling for a menu. useMenu, useRowMenu.
- `common/useRowMenu` → `RowMenuState<T>`: one shared menu for all rows of a table, opened at the pressed button; focus returns to it. useProductRowActions.
- `admin/products/useProductRowActions` — the ⋯ menu of a product row: edit, duplicate, archive and delete with their confirm dialogs and notices. useProductsTable.

## L4 page SEO (D-278)
- `admin/seo/useSeoFields({ siteName, withBrand, defaults, fallbackFields })` → `{ titleCount, preview { title, description } }`: watches the form's seoTitle/seoDescription; empty falls back to `defaults` or to the form's own fields. SeoFields.
- `admin/seo/usePageSeoEditor({ page, t })` → `{ form, onSubmit, notice, stale, reload, dirty, saving, discard }`: PUT with the version check. PageSeoForm.

## Cart (L5, D-280)
| Hook | Returns | Used by |
|---|---|---|
| `cart/use-add-to-bag` | `{ adding, errorCode, limit, add(skuId) }`; opens the drawer on success (optional); after QTY_LIMIT loads the cart for the line's limit | AddToBagButton, useQuickAdd |
| `cart/use-cart-drawer` | `{ open, onClose, cart, failed }`; loads the cart on first open | CartLayer |
| `cart/use-cart-line` | `{ pending, setQty, remove }`; failure → toast | CartLine |
| `cart/use-cart-count` | `{ count, openDrawer }`; asks `/cart/count` only when the `cart_has` cookie exists | CartBagButton |
| `cart/use-quick-add` | `{ target, sizes, failed, adding, errorCode, limit, onAdd, onClose }`; success → toast with "View bag" | QuickAddLayer |
| `cart/use-quick-add-trigger` | the `openQuickAdd` action | QuickAddTrigger |
| `cart/use-cart-actions` | the cart store actions | the hooks above |
| `store/use-cart-store` | selector reader of the `CartStoreProvider` store | cart hooks |

## Bag page (L6, D-283)
| Hook | Returns | Used by |
|---|---|---|
| `cart/use-load-cart` | `{ failed, retry }`; loads the bag once when it is needed | useCartDrawer, useCartPage |
| `cart/use-cart-page` | `{ cart, failed, retry }` | BagContent |
| `cart/use-cart-owner-change` | nothing; empties the shown bag when the customer signs out or changes, so it is read again | CartLayer |

`auth/use-after-login` now joins the device's bag with the customer's first (4 s at most).

## Checkout (L7–L8, D-283)
| Hook | Returns | Used by |
|---|---|---|
| `checkout/use-start-checkout` | `{ starting, message, start }`; stock problem → reads the bag again | CheckoutButton (drawer, `/cart`) |
| `checkout/use-checkout-navigation` | `{ leaving, goTo(step, id) }` | the hooks of this section |
| `checkout/use-address-form` | `{ form, districts, saving, problem, onSubmit }` | AddressForm |
| `checkout/use-payment-form` | `{ form, codeForm, step, saving, problem, onSubmit, onVerify, resend, changeNumber }`; reuses `use-otp-step` and `use-code-form` | PaymentForm |
| `checkout/use-place-order` | `{ placing, unsure, problem, place }`; one key per try, asks the server after a lost connection | ReviewActions |
| `store/use-checkout-store` | selector reader of the `CheckoutStoreProvider` store | use-place-order |

## Orders (L9–L11, D-284, D-285)
| Hook | Returns | Used by |
|---|---|---|
| `orders/use-track-order` | `{ form, order, problem, pending, onSubmit }` | TrackForm (`/track`) |
| `orders/use-order-sign-in` | the code sign-in for the order's phone; afterwards the order is linked | OrderSignIn (success page) |
| `admin/orders/use-orders-table` | `{ selection, notice, settle }` | OrdersTable |
| `admin/orders/use-order-save` | `{ pending, error, save(work, done?) }`; runs one change, words a refusal, reads the page again | the three hooks below |
| `admin/orders/use-order-actions` | `{ steps, dialog, asked, pending, error, choose, close, move }`; only steps the order allows and the role may take | OrderActions |
| `admin/orders/use-order-contact` | `{ editing, edit, cancel, form, districts, pending, error, onSubmit }`; the checkout's address form | OrderContact |
| `admin/orders/use-note-form` | `{ form, pending, error, onSubmit }` | NoteForm |
| `admin/orders/use-ship-form`, `use-cancel-form` | `{ form, onSubmit }` | ShipDialog, CancelDialog |
| `common/use-print-page` | a function that opens the print dialog | PrintButton |

`auth/use-after-login` now also claims guest orders, side by side with joining the bags (4 s at most).

## Statistics and consent (L12, D-287)
- `hooks/analytics/use-consent` (super hook): `asking`, `scriptAllowed`, `settingsOpen`, `answer`, `openSettings`, `closeSettings`. Used by ConsentArea, CookieSettingsButton.
- `use-consent-settings`: form + submit of the settings dialog. `use-page-views`: one page view per page. `use-track-once`: one event when a part of the page shows (TrackEvent). `use-track-view-cart`: `view_cart` once per visit, used by `use-cart-page`.
- `hooks/store/use-consent-store`: selector access. Cart and checkout hooks send their own events through `services/analytics/track-event`.
- Removed (unused): `hooks/i18n/use-search-query`.

## Plan 24 batch A (D-310)
- No new hook. `useProductEditor`, `useCategoryEditor` and `usePageSeoEditor` return `dirty` and `discard()` for the save bar. `CategoryGroup` uses `useDisclosure` to fold a group.
