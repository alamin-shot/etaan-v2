# PLAN — PART 21: L5 CART A (plan 18 §3, D-280) — BUILT, WAITING FOR REVIEW

Goal: a shopper can add a size to the bag from the product page or a product card, see it in a drawer, and see the bag count in the header. Cart page, quantity edits beyond the drawer, merge at login and stock warnings are **L6**. Lighthouse runs in L12 (D-279).

## 1. Flow
1. **Product page:** choose colour + size (already in the URL) → **Add to bag** (enabled now) → `POST /api/cart/items { skuId, qty: 1 }` → drawer opens with the cart. No size chosen → the size picker shows "Choose a size" (no request).
2. **Product card quick add (D-138):** small "+" on the card → ONE shared, lazy-loaded size sheet (opened through the `ui` store) → add → toast "Added to your bag" with photo + "View bag" (opens the drawer). No focus steal, `aria-live`.
3. **Drawer:** lines (photo, name, colour/size, qty − / +, price, remove), subtotal, **View bag** (`/cart`, built in L6) and **Checkout** (L7). Empty state with "Continue shopping". Loads only on first open (`next/dynamic`).
4. **Header count:** pages stay static. After load, a tiny client part checks the non-httpOnly `cart_has` flag; only then `GET /api/cart/count`. The badge's space is always reserved (no CLS).

## 2. Server (BFF + mock)
- Cookies: `cart_sid` (httpOnly, Secure, SameSite=Lax, 30 days, renewed on each change; set by our handler when the first item is added) + `cart_has=1` (not httpOnly, same lifetime, no data).
- Handlers in `src/app/api/cart/*` (dedicated, not the public catch-all): `GET /api/cart`, `GET /api/cart/count`, `POST /api/cart/items`, `PATCH|DELETE /api/cart/items/{lineId}`. Origin check on writes (§12.13), Zod on every body, rate limit per IP + cart (§14.6; new rule `cartWrite` 60/min).
- Backend contract unchanged (API-CONTRACTS "Cart"): `GET /cart`, `POST /cart/items`, `PATCH/DELETE /cart/items/{lineId}`; the BFF sends the cart session as header `x-cart-session`. New small read `GET /cart/count → { count }` (backend checklist).
- Rules on the server: qty 1–10 per line, never above stock (`OUT_OF_STOCK`, `QTY_LIMIT`), flash-sale items 2 (D-119), prices always from the server; draft/archived products refused (`NOT_FOUND`).
- Mock: `src/mocks/handlers/cart/*` in `.mock-store/` keyed by cart session (D-015); uses the catalogue's prices and stock.

## 3. Client
- Store `cart` (per-request provider, D-019; server is truth): `cart`, `status`, `pendingLineIds`, `drawerOpen`; selectors `selectLineCount`, `selectLines`, `selectSubtotal`.
- Super hooks: `useAddToBag` (product page + quick add), `useCartDrawer` (lines, qty, remove), `useCartCount` (header). Services `src/services/cart/*` (axios, `/api`).
- `"use client"` leaves: `AddToBagButton` (replaces the disabled button), `QuickAddTrigger` (card "+"), `QuickAddSheet` (lazy), `CartDrawer` (lazy) + `CartLine`, `CartCountBadge`, `CartStoreProvider`. Reason for each: they react to taps or read the store.
- Not built here: cart page, merge at login, price-changed note (L6).

## 4. Files (about 45, each ≤ 100 lines)
`src/app/api/cart/{route,count/route,items/route,items/[lineId]/route}.ts`, `src/lib/api-handlers/cart/*`, `src/lib/cart/cart-cookies.ts`, `src/validations/api/cart/*`, `src/types/api/cart.ts`, `src/types/store/cart.ts`, `src/types/hooks/cart.ts`, `src/types/components/features/cart.ts`, `src/store/cart/{create-cart-store,cart-selectors}.ts`, `src/store/provider/{CartStoreProvider,cart-store-context}.ts(x)`, `src/hooks/store/use-cart-store.ts`, `src/hooks/cart/use-{add-to-bag,cart-drawer,cart-count,cart-line}.ts`, `src/services/cart/*.ts`, `src/components/features/cart/{AddToBagButton,QuickAddTrigger,QuickAddSheet,CartDrawer,CartLine,CartEmpty,CartCountBadge}.tsx`, `src/mocks/handlers/cart/*`, `src/mocks/routes-cart.ts`, messages `src/messages/en/cart.json`, tests (unit: mock rules, cookies, store, hooks; e2e: add from PDP → drawer, quick add → toast → drawer, count survives reload, qty 10 limit, sold-out size refused, axe on drawer and sheet).

## 5. What can go wrong (plain words)
- **Wrong price in the bag:** prices are never sent by the browser; the server looks them up every time.
- **Someone adds 500 of a flash-sale item:** limits are checked on the server, not only in the button.
- **Bots filling carts:** rate limits per IP and per cart; carts hold no stock until checkout (L7).
- **Cached pages showing someone's bag:** the count is fetched in the browser after load, never baked into the cached page.

## 6. New texts (for approval at review)
Add to bag · Adding… · Choose a size · Added to your bag · View bag · Your bag · Your bag is empty · Continue shopping · Subtotal · Checkout · Remove {name} · Increase / Decrease quantity of {name} · Only {count} left · You can add up to {max} of this item · That size has just sold out · That didn't work. Try again.
