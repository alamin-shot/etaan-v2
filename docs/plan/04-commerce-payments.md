# PLAN — PART 4: COMMERCE & PAYMENTS (§17.2 PAYMENT PLAN)

Status: **APPROVED (D-105).** Answers D-097–D-104 below override the draft text where they differ. No code and no installs. Builds on D-001–D-096 (business rules D-029, D-035, D-036, D-048–D-054, D-057–D-060, D-063, D-064, D-084).
Sources are linked inline. Anything not checked against an official source is marked **(unverified)**.

## 0. Words you will see (plain language, §17.3)

- **Hosted checkout / payment session:** we ask the provider to open a payment page for one amount. The customer pays on the *provider's* page, so card numbers and wallet PINs never touch our site.
- **IPN / webhook:** a message the provider's server sends to *our* server saying "this payment succeeded or failed". It is the only trustworthy signal, because the customer's browser can be closed, slow or faked.
- **Validation / verification call:** our server asks the provider "is payment X really paid, and for how much?". We always do this before marking an order paid.
- **Idempotency key:** a unique id sent with "create payment" or "refund". If the same request arrives twice (double click, retry, refresh), the server does the work only once.
- **3-D Secure / OTP challenge:** the bank's extra check (for example a code sent by SMS) on the provider's page. We only see the final result.
- **Chargeback / dispute:** the customer asks their bank to reverse a card payment. The money is held until resolved, and we must answer with evidence (order, delivery proof).

## 1. Verified provider facts

| Provider | Flow | Our server must | Source |
|---|---|---|---|
| SSLCommerz | 1. Server POST `gwprocess/v4/api.php` with `store_id`, `store_passwd`, `total_amount`, `tran_id`, `success_url`/`fail_url`/`cancel_url`, `ipn_url` → `GatewayPageURL`. 2. Customer pays on SSLCommerz. 3. IPN POST to our `ipn_url` (`status` VALID/FAILED/CANCELLED/EXPIRED/UNATTEMPTED, `val_id`, `verify_sign`). 4. Order Validation API (GET `validator/api/validationserverAPI.php?val_id&store_id&store_passwd`) → `status` VALID or VALIDATED (already validated), `tran_id`, `amount`, `currency`, `risk_level`. | Check `tran_id`, `amount` and `currency` against our order. Treat `VALIDATED` as a duplicate. Hold orders with `risk_level=1` for review. | https://developer.sslcommerz.com/doc/v4/ (sandbox `sandbox.sslcommerz.com`, live `securepay.sslcommerz.com`, verified). v4 init path **(unverified: the v3.5 doc shows `gwprocess/v3/api.php`; confirm v4 at integration)**. Refund API **(unverified)**. |
| bKash | Tokenized Checkout: grant token → **Create Payment** (`/tokenized/checkout/create`, `mode 0011`, `amount`, `currency BDT`, `intent sale`, `merchantInvoiceNumber`, `callbackURL`) → redirect to `bkashURL` → callback `?paymentID&status=success\|failure\|cancel` → **Execute Payment** (money is taken here) → if execute times out, **Query Payment**. | Execute on the server only. Compare amount and invoice. Query on timeout. | Official docs at https://developer.bka.sh/docs/create-payment-2 are linked but not read. Flow taken from third-party SDK READMEs (github.com/msilabs/bkash, Irfan-Chowdhury/bkash-tokenized-checkout) → **(unverified: read official docs at integration)**. Domains, refund API and webhook support **(unverified)**. |
| Nagad | Two steps, **initialize → complete**, payloads RSA-encrypted and signed with Nagad keys. Callback to our URL, then a server **verify** call. | Keep the private key server-only. Verify on the server. | Only third-party sources (github.com/saizul/nagad-payment-ts and a Scribd copy of "Nagad Online Payment API Integration Guide v3.3") → **(unverified: obtain the official merchant guide from Nagad)**. Domains **(unverified)**. |
| COD | No provider. Order goes to `cod_pending` → delivered → `paid` when the courier settles. | OTP-verified phone and max ৳20,000 (D-049). | Our own rules. |

**CSP `form-action` (D-086):**
- Verified: `https://sandbox.sslcommerz.com` (dev/preview) and `https://securepay.sslcommerz.com` (prod).
- bKash and Nagad hosts **(unverified)** stay out of the CSP until confirmed.
- The redirect is a server `302` / `location.assign`, not a form post, so `form-action` may not even apply. To be checked in the browser during integration **(unverified)**.

## 2. Pricing engine (server only, §18.2–18.3, D-051/D-057–D-059)

`src/lib/pricing/` holds pure functions, one per file, all integer poisha. The **backend** owns the real calculation. Our mock mirrors it, and the BFF never trusts client numbers.

**Rounding (D-202):** every amount the engine outputs (line totals, discounts, points, delivery, grand total) is rounded **once, on the server**, to whole Taka (a multiple of 100 poisha), after all discounts. Rounding mode: **always down** (D-204): the customer is never charged more than the exact amount; refunds are rounded down too, so a refund never exceeds what was paid (and never more than the amount captured for that order). Helper: `src/lib/pricing/round-down-to-taka.ts` (tested); the mock engine (M3) and refund code (A3/M8) must use it. The client and `PriceTag` never round; `PriceTag` warns in development if it receives paisa. The mock engine follows the same rule.

```
items (flash price if active) → subtotal
  → coupon (one; skip sale lines if excludesSale)        → afterCoupon
  → free-shipping check on afterCoupon ≥ ৳3,000 (D-059)
  → loyalty points ≤ 20% of afterCoupon, min 100 pts (D-052/D-058)
  → delivery fee by zone from district (D-048/D-081/D-083)
  → gift card / store credit (payment method, last)       → amountDue
  → split: amountDue > 0 ⇒ online or COD; = 0 ⇒ "paid by balance"
points earned = paid product amount after points ÷ 100, floor (D-057)
```

- Files: `compute-subtotal.ts`, `apply-coupon.ts`, `apply-points.ts`, `delivery-fee.ts`, `apply-balance.ts`, `compute-breakdown.ts`, `points-earned.ts`.
- Tests: table-driven unit tests per rule (Part 5 tooling).

## 3. Checkout flow (D-035, D-050, D-075, D-082)

1. **Cart → "Checkout".** POST `/checkout/sessions` reserves stock for 15 min and returns `checkoutId`. The URL becomes `/checkout/address?cid=…`.
2. **Address.** Guests also give an email. COD needs a phone, OTP-verified later. The server derives the zone.
3. **Delivery.** Fee and ETA, read-only, from the server.
4. **Payment.**
   - Choose SSLCommerz, bKash, Nagad or COD.
   - Apply points or gift card.
   - COD is hidden if the order is over ৳20,000 or a gift card covers everything.
   - COD starts the phone OTP.
5. **Review → "Place order".**
   - The client sends only `cid` + `Idempotency-Key` (generated when the review step mounts and kept in the checkout store).
   - The server re-prices. If anything changed, it returns `PRICE_CHANGED` and the review re-renders with the new numbers.
   - The server creates the order (`pending`) and then:
     - **online:** creates the provider session and returns the redirect URL;
     - **COD:** sets `cod_pending` and returns `/order/{id}/success`;
     - **fully paid by balance:** sets `paid` immediately.
6. **Provider page.** The customer pays there.
7. **Return URL.** `/api/payments/{provider}/return` runs server-side:
   - verify/execute/validate with the provider;
   - update the order;
   - 302 to `/order/{id}/success` (or `/failed`).
8. **IPN / webhook** (SSLCommerz, and bKash/Nagad if they offer one) follows the **same** verification path. Whichever arrives first wins; the other becomes a no-op.
9. **Success page.** It is safe to reload.
   - It reads order status from the server.
   - It shows "confirming payment…" with polling (every 3 s, max 60 s) while the order is `processing`.
   - After that it shows "we'll email you". It never marks anything paid itself.
10. **Reservation expiry.**
    - Before place-order: the session expires → `RESERVATION_EXPIRED` → "Your items were released, review your cart".
    - After a payment redirect: the reservation is extended to cover the provider timeout **(value to confirm, Q3)**.

**Gift-card purchase (D-084).** It uses the same steps 5–9 with a one-step form: denomination, buyer email, optional recipient and message. Online methods only. No reservation and no shipping. The code is issued **only** on `paid`.

## 4. Order state machine (§18.9) — `src/lib/orders/order-transitions.ts`

```
pending ──place online──▶ processing ──verified VALID──▶ paid ──▶ fulfilled ──▶ delivered
   │                         │  └─FAILED/CANCELLED/EXPIRED─▶ failed / canceled
   │                         └─timeout (no result 30 min, query provider)─▶ failed | paid
   ├──place COD──▶ cod_pending ──▶ fulfilled ──▶ delivered ──courier settles──▶ paid
   │                    └─customer/admin cancel─▶ canceled
   └──cancel/expire─▶ canceled
paid|delivered ──refund full─▶ refunded ; ──refund part─▶ partially_refunded (repeatable until full)
paid|delivered ──dispute─▶ disputed ──won─▶ (previous) ; ──lost─▶ refunded
```

- Every change goes through `transition(order, event)`, which rejects invalid moves with `INVALID_TRANSITION` and writes an audit entry.
- Payment record states are separate from order states: `initiated → pending → succeeded | failed | canceled | expired`, plus `refund_pending → refunded`.

## 5. Webhook / IPN plan (§18.7)

- **Route.** `src/app/api/payments/[provider]/webhook/route.ts`, with `runtime = 'nodejs'`.
- **Request handling:**
  - Reads the **raw body** (`await req.text()`) before parsing.
  - Excluded from auth checks in `proxy.ts` and from origin/CSRF checks.
- **Checks, in order:**
  1. Signature or verify-key check (SSLCommerz `verify_sign`, per provider).
  2. **Always** the server-side validation/query call.
  3. Amount, currency and `tran_id` must match our order.
- **Idempotency.** Processed event ids are stored (`provider + val_id/paymentID`), so duplicates return 200 and do nothing. Out-of-order events are resolved by the state machine: a late `FAILED` after `paid` is logged and ignored.
- **Response.** Returns 2xx quickly. Unknown event types are stored as `unhandled` in the audit log, never silently dropped.
- **Audit log** (`payment_events`): provider, event, order id, amount, status, timestamp, raw-payload **hash**. No card numbers; `card_no` is masked by SSLCommerz but we still drop it.
- **Mock (§18.15).** `src/mocks/handlers/payments/` holds a fake provider with the **same function signatures**: `createSession`, `verify`, `refund`.
  - A dev-only page `/api/mock-pay/{sessionId}` offers buttons: success, fail, cancel, timeout, duplicate IPN, and IPN-before-return.
  - It never runs on Vercel (D-062).
- **Provider adapters.** `src/lib/payments/providers/{sslcommerz,bkash,nagad,cod,fake}/` each implement `PaymentProvider` (types in `src/types/payments/`).
  - The resolver picks fake or real by env, so a provider is swapped through config only.
  - In the real setup this logic lives in the **backend**. Our BFF only proxies return and webhook URLs if the backend asks (Q1).

## 6. Refunds, returns, disputes (D-053, D-060, D-063, D-064)

- Refunds start from the backend or admin. The order state becomes `refund_pending` → `refunded` / `partially_refunded`.
- **Refund split order (D-064):**
  1. points (restored with expiry rules, D-063);
  2. gift card / store credit back to the balance;
  3. original method (SSLCommerz/bKash/Nagad refund API **(unverified)**).
  For COD, the remainder goes to the customer's bKash/Nagad number or to store credit.
- Every refund carries an idempotency key and has an audit entry.
- **Customer-facing:**
  - the order timeline shows refund status;
  - receipts and emails at paid, refunded and canceled (backend; templates are out of the frontend scope);
  - disputes appear only as a `disputed` status with a support link.

## 7. Double-charge protection (§18.8, §12.12)

- **Pay button:** disabled while `paymentStatus ∈ {placing, redirecting}` (checkout store).
- **Idempotency key:** one per checkout attempt. It is reused by bucket replay and retries. A fresh key is made only after a definite failure.
- **Server:** the same key returns the **same** order and redirect URL. A second `processing` payment for the same order is refused.
- **Back button / refresh:**
  - on review after a redirect, the server sees the order is not `pending` and sends the user to the order page;
  - the success page is read-only.

## 8. Friendly outcomes (§18.10)

| Case | What the customer sees |
|---|---|
| declined / insufficient funds | "Payment didn't go through. You haven't been charged. Try again or pick another method." (order stays, retry with a new key) |
| canceled on provider | "Payment canceled. Your cart is saved." |
| 3-DS / OTP | handled on provider page |
| delayed / timeout | "We're confirming your payment, this can take a few minutes. We'll email you." |
| tab closed mid-payment | IPN completes the order; customer gets an email; `/account/orders` shows it |
| paid but page never returned | same as above (webhook is the truth) |
| reservation expired before pay | "Some items were released. Please review your cart." |

## 9. Files (≤100 lines each; types in `src/types/payments/`, `src/types/orders/`, `src/types/pricing/`)

- **Route handlers:**
  - `src/app/api/checkout/[id]/place-order/route.ts` (dedicated: RL, origin, Zod, idempotency)
  - `src/app/api/payments/[provider]/return/route.ts`
  - `src/app/api/payments/[provider]/webhook/route.ts`
  - `src/app/api/gift-cards/orders/route.ts`
- **`src/lib/payments/`:**
  - `resolve-provider.ts`
  - `providers/*/{create-session,verify,refund}.ts`
  - `verify-amount.ts`
  - `record-event.ts`
  - `is-duplicate-event.ts`
- **`src/lib/orders/`:** `order-transitions.ts`, `transition.ts`
- **`src/lib/pricing/*`:** see §2.
- **`src/config/payments/`:** `methods.ts` (enabled methods and limits), `provider-urls.ts` (sandbox/live by env)
- **`src/constants/order-status.ts`, `src/constants/payment-status.ts`** (`as const`)
- **`src/validations/checkout/*`, `src/validations/gift-cards/order.ts`**
- **Pages and components:**
  - `components/pages/checkout/{address,delivery,payment,review}/…`
  - `components/pages/order-success/`, `components/pages/order-failed/`, `components/pages/gift-cards/`
- **Hooks:** `useCheckout`, `usePlaceOrder`, `useOrderStatusPoll`, `useGiftCardPurchase`
- **Mocks:** `src/mocks/handlers/payments/`, `src/mocks/helpers/fake-provider.ts`
- **New env (server-only), test and live separated by name:**
  - `SSLCOMMERZ_STORE_ID`, `SSLCOMMERZ_STORE_PASSWORD`, `SSLCOMMERZ_SANDBOX=true|false`
  - `BKASH_APP_KEY`, `BKASH_APP_SECRET`, `BKASH_USERNAME`, `BKASH_PASSWORD`, `BKASH_SANDBOX`
  - `NAGAD_MERCHANT_ID`, `NAGAD_MERCHANT_PRIVATE_KEY`, `NAGAD_PG_PUBLIC_KEY`, `NAGAD_SANDBOX`

  `env.ts` fails in production if any `*_SANDBOX=true` **(names are proposed, to confirm against official docs)**.

## 10. What can go wrong (plain language)

1. **Customer pays but the order isn't marked paid** (tab closed). Covered by IPN plus a timeout query job.
2. **Duplicate IPN marks paid twice or awards points twice.** Covered by the event-id store and state machine.
3. **Someone fakes a "success" redirect.** We ignore the redirect content and always call the provider's validation API.
4. **Amount tampering.** The server compares the provider amount with our order total in poisha.
5. **Double click → two orders.** Covered by the idempotency key and disabled button.
6. **Stock sold out while paying.** The reservation holds it. If paid after expiry and stock is gone, the order becomes `paid` + `needs_attention` → refund (Q4).
7. **Provider down.** Show "method temporarily unavailable" and offer other methods.
8. **Keys leaked.** All keys are server-only, never `NEXT_PUBLIC_`. Rotate if exposed.
9. **Sandbox keys in production.** `env.ts` blocks the build.

## 11. Test checklist (§18.16)

- SSLCommerz sandbox test cards **(get the current list from the sandbox panel: unverified)**: success, fail and cancel.
- bKash and Nagad sandbox wallets: success, insufficient balance and cancel.
- Local IPN: expose localhost with a tunnel **(tool to propose in Part 5)**. Send the same IPN twice and expect one change.
- IPN before return, and return before IPN: both end `paid` once.
- Double-click "Place order", and refresh during redirect: one order, one payment.
- Token expires during place-order: the bucket replays with the **same** key, so no second charge.
- Tampered amount in callback: rejected and logged.
- COD: over ৳20,000 hidden; without OTP refused.
- Gift-card purchase: code issued only after `paid`.
- Partial refund: split order points → balance → method (D-064).
- Mock: every fake-provider button produces the right state.

**Human review before real money (§18.17):** before going live, a person must review security, refund policy, terms, privacy policy and the merchant agreements with each provider.

## Approved answers (override the draft above)

| # | Effect on this plan |
|---|---|
| D-097 | **Backend owns payments.** Remove from the frontend plan: `src/lib/payments/providers/{sslcommerz,bkash,nagad}/`, `resolve-provider.ts`, and all provider env vars (§9). Our `/api/payments/[provider]/return` and `/webhook` become pass-through route handlers (raw body + headers forwarded unchanged to `BACKEND_API_URL`, Node runtime, no auth/CSRF). Until the backend exists the **mock** fake provider simulates create-session, return, IPN, query and refund behind the resolver with identical contracts (§18.15). §1 provider facts stay as reference for the backend team. |
| D-098 | bKash/Nagad stay **unverified** and out of the CSP until sandbox accounts exist (before payment milestone). |
| D-099 | Hold extended **once** by +10 min at redirect to the provider (total ≤ 25 min). Step 10 updated. |
| D-100 | Paid after stock gone → automatic full refund (state `paid → refund_pending → refunded`), order page shows a friendly apology. |
| D-101 | Failed online payment → order page shows "Try again" (new idempotency key, same order) while the hold lasts, plus "Switch to Cash on Delivery" if COD rules pass (OTP, ≤ ৳20,000). Hold expired → back to cart. New transition: `failed → processing` (retry) and `failed → cod_pending` (switch). |
| D-102 | Balance/points + COD remainder allowed; COD limit applies to the amount due on delivery (confirmed D-112). |
| D-103 | 30-min timeout query runs in the backend (mock: on read). |
| D-104 | No email templates in frontend scope. |

## Open questions (Part 4) — ANSWERED by D-097–D-104 (kept for history)

1. **Who runs payments when the backend exists?** Does the backend own provider calls, IPN and refunds, with our BFF only proxying (recommended)? Or does the Next.js server talk to the providers directly?
2. **Provider accounts.** Do you have (or will you get) merchant sandbox accounts for SSLCommerz, bKash and Nagad? Official bKash and Nagad docs need them to verify domains, refund APIs and webhooks.
3. **Reservation during payment.** Extend the 15-min hold once the customer reaches the provider page? By how long (e.g. +15 min)?
4. **Paid after stock ran out** (rare): auto-refund, or keep the order and contact the customer?
5. **Failed online payment.** Keep the order as `failed` and let the customer retry from the order page, or return them to checkout with the cart intact?
6. **COD + points or gift card.** If the gift card doesn't cover everything, can the remainder be COD? (D-049 allows COD; D-084 forbids it only for gift-card *purchases*.)
7. **Payment timeout query.** If no result after 30 min, query the provider and close the order: is 30 min OK?
8. **Emails.** Who sends order and refund emails: the backend (recommended), or should the frontend plan include templates?

## Guest-first (D-230, Prompt 12)
- No login wall anywhere in cart → checkout → payment; checkout shows "No account needed. You can check out as a guest." COD phone OTP (D-049) verifies the phone for that order only.
- Cart drawer and checkout: one quiet `cart-points` line (M6/M8). Order success: the main `order-success` login prompt with the order's phone pre-filled; after sign-in `POST /orders/claim` links the order (Q-B1). Tracking page: guests track with order number + phone; soft `track-order` prompt. Details and copy: `docs/plan/14-m5-auth.md` §12.

## Launch status (D-263)
LAUNCH: pricing engine without coupon/points/gift card (item prices → delivery fee, D-048/D-051/D-204), checkout steps (§3, L7–L8), order state machine (§4, L8/L11), pass-through return/webhook routes + fake provider (§5, L8), double-charge protection (§7), friendly outcomes (§8), test checklist (§11). COD on from day one; SSLCommerz/bKash/Nagad switched off until merchant accounts are live. POSTPONED: coupons, loyalty points, gift cards (buy + pay), returns/exchanges, disputes screen; refunds per plan 18 Q3.
