# PLAN — PART 22: EVERYTHING LEFT BEFORE GOING LIVE (L6 → L13) — APPROVED, ALL RECOMMENDED (D-282)

One plan for all remaining launch work, so every decision can be made in one go. Scope stays as in plan 18 (D-263, D-264). Where this plan suggests changing a logged decision, the question says so. Nothing here is built yet.

**How to answer:** "all recommended", then list exceptions, for example "all recommended except Q6 B, Q15 B". Then fill in §3.

## 1. The path to launch

| Step | What | Depends on |
|---|---|---|
| 0 | Your review and commit of L4 and L5 | you |
| L6 | Bag page, merge at sign-in, L5 fixes | step 0 |
| L7 | Checkout: address and delivery fee | L6 |
| L8 | Payment choice, phone code, review, place order (COD) | L7 |
| L9 | Order success, tracking, my orders | L8 |
| L10 | Admin: orders list and detail | L8 |
| L11 | Admin: move orders along, courier, print | L10 |
| L12 | Hardening: hide unfinished parts, analytics + consent, security, all browsers, Lighthouse | L6–L11 |
| **L12B (new)** | **Connect the real backend** and run every test against it | **the backend exists** |
| L13 | Production, real content, soft launch, open | L12B, §3 |

**The real blocker is the backend.** Production refuses mock data (§11.7), so finishing L6–L12 does not make the shop live by itself. Plan 18 had no step for connecting the backend; L12B adds it. The backend developer can start now from `docs/LAUNCH-BACKEND-CHECKLIST.md`; nothing there has been confirmed as agreed yet.

## 2. Decisions (A is always the recommendation)

### Bag and checkout
| # | Question | A (recommended) | B |
|---|---|---|---|
| Q1 | **Who creates the bag's id?** L5 creates it on our server. D-227 (Q4) had said the backend creates it. The L5 plan should have pointed this out and did not. | Keep it as built: less for the backend to do. Amends D-227. | Backend creates it, as D-227 says. L5 is changed. |
| Q2 | **How many checkout screens?** D-035 has address → delivery → payment → review, and plan 18 adds contact. The delivery screen has nothing to choose, because the district sets the fee. | 3 screens: Address (name, phone, optional email; the fee appears when the district is chosen) → Payment → Review. Amends D-035. | 5 screens. |
| Q3 | **How long is stock held for a guest?** D-118 gives 5 minutes from the start until the phone is verified. That is short for typing an address on a phone. | The 5 minutes restart after each finished screen, 15 at most. If the hold runs out and stock is still there, it is taken again without bothering the customer. Amends D-118. | Strict 5 minutes, then back to the bag. |
| Q4 | **Limits per internet address.** D-118 allows 3 holds per IP, and plan 06 proposes 10 orders per hour per IP. Mobile operators often put many customers behind one IP, so real customers could be blocked. | 30 holds and 60 orders per hour per IP. Strict limits stay per bag, phone (3 COD orders a day) and account, plus the invisible bot check. Amends D-118. | Keep 3 and 10. |
| Q5 | **Phone code for COD** when the customer is signed in and uses their own verified number? | Skip it. Guests and other numbers always get a code. | Code on every COD order. |
| Q6 | **Online payment code now or later?** It is switched off at launch anyway. | Later, as the first batch after launch, with real sandbox accounts. L8 is COD only. Amends plan 18 L8. | Build it now against a fake provider. |
| Q7 | **Accepting the terms** at "Place order"? | One line with links, as at sign-in (D-241). Ask your lawyer to confirm it is enough. | A required checkbox. |
| Q8 | **Are these numbers right for launch?** Dhaka ৳80, 1–2 days · elsewhere ৳150, 3–5 days · free delivery from ৳3,000 · COD up to ৳20,000. | Yes. | Send new numbers. |

### Orders
| # | Question | A (recommended) | B |
|---|---|---|---|
| Q9 | **Who confirms a new order?** | Staff confirm each one by hand, usually after a call; the "confirmed" SMS goes out then. | Confirmed automatically, since the phone is verified. |
| Q10 | **Parcel refused or not delivered.** The approved order steps have no path for this, and COD needs one. | Add "Delivery failed" → send again, or "Returned to shop". Stock goes back when staff confirm the parcel arrived. | Leave it out; staff cancel by hand. |
| Q11 | **Can customers cancel online?** | At launch by phone; the order page shows your number. | A cancel button until staff confirm the order. |
| Q12 | **Wrong address or phone on an order?** | Staff can correct name, phone and address until it ships. Items can't be changed: cancel and order again. A district change that alters the fee is refused with a message. | No editing: cancel and order again. |
| Q13 | **Internal notes on orders** ("called, no answer")? | Yes; Support can add them too. | After launch. |
| Q14 | **How do staff hear about a new order?** | The backend emails the shop, and the admin sidebar shows how many wait. The same mail service sends the SMS-budget alerts (an open question until now). | Staff check the list. |

### Content and launch
| # | Question | A (recommended) | B |
|---|---|---|---|
| Q15 | **How many products at launch?** There is no bulk import yet. | Up to about 100, entered by hand in the admin. | More: build CSV import first (one extra batch). |
| Q16 | **Home page, announcement bar and information pages** have no admin editor yet. | I prepare your texts and pictures as files and the backend loads them. Later changes go through a developer until the editor is built. | Build a small home and pages editor first (one extra batch). |
| Q17 | **Newsletter sign-up in the footer.** Nothing sends newsletters yet, and it is missing from the backend checklist. | Hide it at launch. | Keep it; the backend adds the endpoint and the confirmation email. |
| Q18 | **Tracking for ads.** GA4 with consent is decided (D-264). Meta Pixel was approved earlier (D-046) but not placed in the launch plan. | GA4 only. | GA4 and Meta Pixel. Choose this if you will run Facebook or Instagram ads from day one. |
| Q19 | **Main web address?** | `www.yourdomain`; the bare domain forwards to it. | The bare domain; `www` forwards to it. |
| Q20 | **How do we open?** | Soft launch: a few days of real COD orders from people you know, closed to search engines, then open. | Open to everyone at once. |
| Q21 | **How often do I stop for your review?** | 4 times: after L8, after L11, after L12, and after L12B. You approve new texts there. | After every batch, as now. |

## 3. What only you can provide

| # | Item | Needed for |
|---|---|---|
| P1 | Backend: who builds it, what is ready, expected date, and where it is hosted (we place our servers near it) | L12B |
| P2 | Domain name, and access to its DNS | L13 |
| P3 | Brand name, logo (SVG), icon (square, 512 px or larger), sharing image | L12 |
| P4 | Shop phone, email, address, support hours, social links | L9, L11, content |
| P5 | Policy texts: shipping, returns, privacy, terms (from you or a lawyer; I never write legal wording) | L12 |
| P6 | About, FAQ, home page texts and pictures; checked size-guide measurements | L12 |
| P7 | Product photos, names, prices, stock | L13 |
| P8 | For the invoice: legal business name, BIN or trade licence no. if they must appear, and whether prices include VAT (ask an accountant) | L11 |
| P9 | GA4 measurement ID (and Pixel ID if Q18 B) | L12 |
| P10 | SMS provider account (used by the backend) and its daily budget | L12B |
| P11 | Accounts in your name: Vercel Pro, Upstash | L13 |
| P12 | Who does the human review of security and legal basics before real orders (§18.17) | L13 |
| P13 | Target launch date | order of work |

P1, P5 and P10 depend on other people, so start those first.

## 4. The batches

Rules for all: money, fees, limits and stock are decided on the server; every write checks origin, Zod and rate limits; types, hooks, stores and file sizes follow CLAUDE.md; unit, e2e and axe tests every batch; no Lighthouse until L12 (D-279). **No new packages.** L12 downloads Playwright's Firefox and WebKit browsers (development only).

### 4.1 Routes
| Route | Rendering | Indexed | Browser parts ("use client") |
|---|---|---|---|
| `/cart` | static frame; bag loads in the browser | no | BagPage (reads the cart store) |
| `/checkout/[step]` | per request | no | AddressForm, PaymentForm, CodeForm, ReviewActions, HoldTimer |
| `/order/[id]/success` | per request | no | sign-in prompt |
| `/track` | static frame | no | TrackForm |
| `/account/orders`, `/account/orders/[id]` | per request | no | none |
| `/admin/orders`, `/admin/orders/[id]` | per request | no | filters, OrderActions, NoteForm, ContactEditForm |
| `/admin/orders/[id]/invoice`, `/packing-slip` | per request, print CSS | no | PrintButton |

URL params: `/checkout/{address|payment|review}?cid=…`; `/account/orders?page=`; `/admin/orders?status=&payment=&from=&to=&q=&page=`. The phone number never goes in a URL.
Stores: `cart` (exists); `checkout` (per-request provider: place-order status and idempotency key only). Addresses and phones stay on the server (D-075).

### 4.2 L6 — Bag page
- `/cart`: lines, quantity, remove, subtotal, "delivery is calculated at checkout", Checkout button, empty state.
- Sold-out lines stay visible, are left out of the subtotal and block checkout until removed. Quantity above stock is lowered with a note. A changed price shows old and new. Nothing disappears silently: today L5's mock drops a product that was unpublished; it becomes a "no longer available" line.
- Merge at sign-in (D-076), called once from `use-after-login`; quantities capped by stock and by the 10 / 2 limits, with a notice of what was reduced. After sign-out the bag on that device is empty; the account keeps its bag.
- Cart calls also carry the signed-in customer's token (L5 sends only the bag id).
- L5 fixes: photo in the quick-add toast (D-138 asks for it, L5 left it out); "1 item" instead of "1 items".
- Backend: `POST /cart/merge`, `warnings[]`, `priceChanged`.

### 4.3 L7 — Address
- Checkout starts a session and holds stock (Q3, Q4); bot check on start.
- Fields: name, phone (Bangladesh mobile), optional email, division → district, area, street, optional delivery note (200 characters).
- Name and phone are filled in for signed-in customers. Saved addresses come after launch.
- Order summary beside the form on desktop, folded on phones. "No account needed. You can check out as a guest."
- A refresh on any screen restores it from the server. A screen can't be opened before the earlier ones are done.
- New: `src/constants/geo/` (8 divisions, 64 districts), `src/config/business/` (mock defaults), `src/lib/pricing/` (subtotal, delivery fee, total).

### 4.4 L8 — Payment and placing the order
- **Risk in plain words:** a double tap, a refresh or a lost connection must never create two orders. Each attempt carries one unique key (idempotency key); the same key always returns the same order.
- COD with a phone code (Q5) and the ৳20,000 limit. Methods come from the server's on/off list, so online payment appears later without a redesign (Q6).
- Review: items, address, fee, total, terms line (Q7), Place order.
- Outcomes, each with a friendly screen: price changed, sold out, hold expired, too many tries, connection lost (the page asks the server whether the order exists before allowing a retry).
- Placing an order uses up the held stock and empties the bag.
- Order number: `ET-` plus 8 random digits in the mock, so nobody can count your orders. The backend makes the real ones; the prefix can follow your brand.

### 4.5 L9 — Customer order pages
- Success page: safe to reload, readable only by the customer (httpOnly order cookie, 30 days) or the signed-in owner; approved sign-in prompt (D-230, D-232); `POST /orders/claim`.
- `/track`: order number + phone; the same answer for a wrong number and a wrong phone; 10 tries per 10 minutes per IP and 5 per order number.
- `/account/orders`: list and detail with timeline, courier and tracking link. The shop's phone is on every order page.

### 4.6 Order steps (used by L8–L11)
Delivery and payment are tracked separately, because a COD parcel can be delivered before the money reaches you. This replaces the single line in plan 04 §4.

```
Delivery:  placed → confirmed → packed → shipped → delivered
           placed | confirmed | packed → cancelled (reason needed)
           shipped → delivery failed → shipped again | returned to shop      (Q10)
COD money: due → collected (when delivered) → settled (courier paid you)
           cancelled | returned → nothing due
```
One file holds the allowed moves; anything else is refused with `INVALID_TRANSITION` and written to the audit log. Stock returns on cancel, and on "returned" once staff confirm the parcel is back.

### 4.7 L10 — Admin orders list and detail
- List: number, date, customer, items, total, delivery status, money status; filters in the URL; search by order number or phone; the count of orders to confirm in the sidebar.
- Detail: items, customer, address, money, timeline, notes, audit.
- The overview's order numbers come from the same mock orders, so the two always agree.

### 4.8 L11 — Admin order actions
- Buttons show only the allowed next steps. Each change checks the version, so two staff can't overwrite each other.
- Courier: Pathao, Steadfast, RedX, Paperfly, Other; tracking number; optional link (https only).
- "Settled" can be marked for several orders at once from the list.
- Invoice and packing slip as A4 print pages; the packing slip has no prices except the amount to collect.
- Permissions follow D-264: Order managers confirm, pack, ship, deliver and print; settling, and cancelling after confirmation, are Owner and Admin only. This needs two new codes, `orders.settle` and `orders.cancel`, because Order managers already hold `orders.approve`.

### 4.9 L12 — Hardening
- `src/config/features.ts`: one switch each for unfinished parts, so nothing links to a page that doesn't exist.
- Brand, icons, sharing images; content pages with your texts.
- Consent banner (Accept, Reject, Settings) and GA4 through one analytics service; the shop works the same if refused.
- Bot check on checkout start and place order; all rate limits reviewed.
- **CI (missing today):** D-111 wants lint, types, unit and e2e tests on GitHub before merging, but only the Lighthouse workflow exists, and it still sets the removed `ADMIN_HOST`. Adds the test workflow, `npm audit`, the install-script check and Dependabot (§14.7).
- Main shop flows and an admin smoke test in Chrome, Firefox and Safari's engine, desktop and phone sizes.
- Lighthouse on every route, mobile and desktop; fixes until §3.7 is met.
- Security review, accessibility pass, unused code removed (`knip`), sample data checked out of the production build.

### 4.10 L12B — Connect the real backend
- A preview deployment with `MOCK_BACKEND=false` against the backend's test environment.
- Contract check of every endpoint: each answer must match our schemas. Differences go to the backend developer, or into one converter per area (D-074).
- The full e2e order flow against it: sign in with a real SMS, buy, confirm, ship, deliver, settle.
- Failure tests: backend slow, down, or token expired in the middle of checkout; no double order.
- Signed cache refresh (`/api/revalidate`), photo upload and the photo host, order SMS and email.

### 4.11 L13 — Go live
1. Production on Vercel Pro: domain (Q19), server region near the backend (P1), settings from `.env.example`, spend alerts, firewall rules with bot protection.
2. Real products and content in place; Owner account with 2FA; sample staff absent.
3. Backups with a tested restore (backend); alerts for errors and the SMS budget.
4. Human review (P12): security, privacy, terms, returns.
5. First real COD order, followed to "settled".
6. Soft launch (Q20), then open: search engines allowed, sitemap sent to Google, PageSpeed on the real domain.
7. If something goes wrong: roll back to the previous deployment in Vercel, or switch off "Place order" with one setting while browsing keeps working (built in L12).

You do every git push, DNS change and account sign-up; I give exact steps.

## 5. Smaller choices I will follow unless you object
Delivery note is optional · guests need a phone, email optional · order messages in English · one order goes to one address · bag not shared between devices unless signed in · invoices numbered by order number · print pages open in a new tab · times shown in Dhaka time.

## 6. After launch, in this order
Online payment with refunds (SSLCommerz, bKash, Nagad) → 2FA code again for dangerous admin actions (D-271) → returns → home and content editor → CSV import → saved addresses → wishlist → coupons → points → gift cards → Google and Facebook sign-in → reports.

## 7. What can go wrong
1. **The backend is late.** Everything else can be finished, but the shop can't open. Start P1 now.
2. **The backend answers differently from our contracts.** L12B finds it; the sooner the developer confirms the checklist, the smaller L12B is.
3. **Fake COD orders.** Phone code, limits per phone, bot check, and a staff call (Q9).
4. **Two orders from one tap.** One key per attempt, tested with double click, refresh and lost connection.
5. **Policies not ready.** The shop should not take orders without them; they are also usually needed for merchant accounts.

## Appendix A — New texts of L6–L8 (for approval at checkpoint 1)
**Status:** approved (D-286).

**Bag:** 1 item in your bag · Summary · Delivery is calculated at checkout. · Sold out · No longer available · You wanted {requested}. You can buy {applied} right now. · Price changed from {from} to {to} · Remove the items you can't buy to continue. · We couldn't load your bag. · Try again · Starting checkout… · Someone else is buying some of these items right now. Check your bag, or try again in a few minutes. · Too many tries. Please wait a few minutes and try again.

**Checkout:** Checkout · Checkout steps · Address · Payment · Review · Order summary · We're holding your items for {time}. · Your items are no longer held. We'll check them again when you continue. · Full name · Mobile number · Email (optional) · Division · Choose a division · District · Choose a district · Area · House, road and street · Delivery note (optional) · Anything the delivery person should know, for example a landmark. · Continue to payment · Saving… · Enter your name. Use letters only. · Enter a Bangladesh mobile number, like 01712345678. · Enter a valid email address, or leave it empty. · Choose a division. · Choose a district. · Enter your area. · Enter your house, road and street. · This is too long. · How would you like to pay? · Cash on delivery · Pay in cash when your parcel arrives. · We may send a code to {phone} to confirm your number. · Cash on delivery is available for orders up to {max}. Remove an item from your bag to continue. · Continue to review · Change · Change address · Change payment · Place order · Placing your order… · Check again · By placing this order, you agree to our {terms} and {privacy}. · Go to your bag · Some prices changed. Check the new total, then place your order. · Some items are no longer available. Check your bag. · Your items were no longer held and some have sold out. Check your bag. · You've reached today's order limit for this number. Please try again tomorrow. · Confirm your phone number first. Go back to payment. · Too many tries. Please wait a few minutes and try again. · We couldn't reach the shop. Check your connection, then press the button again. You can't order twice by mistake. · The connection dropped and your order was not placed. Please try again. · Something went wrong. Please try again.

**Order page and summaries:** Qty {qty} · Subtotal · Delivery · Added after your address · Free · Total · Deliver to · {min}–{max} days, {zone} · Payment · Cash on delivery · Items · Order placed · Thank you. Your order is placed. · Order number · Pay {total} in cash when your parcel arrives. · Continue shopping · We can't show this order here · Open it on the device you ordered with, or sign in to the account you used.

**Demo mailbox:** Order code

## Appendix B — New texts of L9–L11 (for approval at checkpoint 2)
**Status:** approved (D-286).

**Customer order pages:** Confirmed · Packed · On its way · Delivered · Delivery failed · Returned to the shop · Cancelled · Order progress · Courier · Tracking number · See the parcel on the courier's site · Another courier · Paid in cash. · Nothing to pay. · Questions or changes? Call us: · Track your order · Enter your order number and the mobile number you ordered with. · Like ET-12345678. It is on your order page. · Track order · Looking for your order… · Enter your order number, like ET-12345678. · We can't find an order with this number and phone. Check both and try again. · Track another order · Sign in · My orders · You have no orders yet. · Placed {date} · {count} items · View order {number} · All my orders · Pages · Previous · Next · Page {n} · Page {n} of {total}

**Footer and account:** Track your order · My orders

**Admin, orders list:** Orders · Confirm, pack and ship customer orders · Placed · Confirmed · Packed · Shipped · Delivered · Delivery failed · Returned · Cancelled · To collect · Collected · Settled · Nothing due · To confirm · Ready to ship · On the way · Order number or phone · Delivery · Payment · From · To · Any date · Order · Customer · Items · Total · Mark as settled · Mark the selected orders as settled? · Do this when the courier has paid you the cash. Orders whose cash is not collected yet stay as they are. · Orders marked as settled: {count}. · None of these orders had collected cash, so nothing changed. · That didn't work. Please try again.

**Admin, one order:** Orders · Guest · Has an account · Items · Customer · Progress · History · Notes · Cash on delivery · Reason: {reason} · Invoice · Packing slip · Next step · No more steps for this order. · Your role can't change this order. · Confirm order · Mark as packed · Ship order · Send again · Mark as delivered · Delivery failed · Returned to the shop · Cancel order · Saving… · The customer has the parcel and paid the courier in cash. · The courier could not deliver. Next you can send it again or mark it as returned. · The parcel is back in the shop. Its items go back into stock. · Ship order {number} · Courier · Choose a courier · Another courier · Tracking number · Tracking link (optional) · The courier's page for this parcel, starting with https:// · Cancel order {number}? · The items go back into stock. This can't be undone. · Reason · Only staff see this. · Correct details · Save details · Cancel · Add a note · Only staff see notes. · Add note · No notes yet. · {name}, {date} · Someone else changed this order. You now see the latest version. Please check it and try again. · This step is not possible now. · This district has another delivery fee. Cancel this order and make a new one. · The parcel is already on its way, so the details can't change. · Your role can't do this. · That didn't work. Please try again. · Choose a courier. · Enter the tracking number. · Enter a link that starts with https:// · Enter a reason. · Write a note first. · This text is too long.

**Admin, print pages:** Print · Back to the order · Invoice · Packing slip · Order date · Deliver to · Item · Colour / size · Qty · Price · Total · Cash to collect: {total} · Paid in cash.

**Admin, overview and menu:** Orders by status · Recent orders · View all orders · {count} to confirm

## Appendix C — New texts of L12 (for approval at checkpoint 3)
**Status:** L12 built (D-287), waiting for review. The cookie texts also need the lawyer's look (P12), together with the privacy policy.

**Cookie banner and settings:** Cookies · We'd like to use Google Analytics to count visits and see what to improve. No ads. If you choose Reject, the shop works just the same. · Privacy policy · Accept · Reject · Settings · Cookie settings · Necessary: always on · They keep your bag, your sign-in and the checkout working. · Statistics · Google Analytics counts visits and shows us which pages are slow or hard to use. · Save · Close

**Orders switched off:** We're not taking new orders right now. Your bag is saved, so please try again later.
