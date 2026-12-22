# PLAN — PART 18: LAUNCH MVP (Prompt 13, D-263) — WAITING FOR APPROVAL

Goal: take real orders as soon as possible. We cut **scope only**: CLAUDE.md, security, accessibility and the Lighthouse/CWV targets (§3.7) stay exactly as they are. Everything not listed as LAUNCH is **POSTPONED (after launch)**, not cancelled.

Status words used in every plan file: **DONE** · **LAUNCH** (build before launch) · **POSTPONED** (after launch).

> **Remaining work (2026-12-22):** L6–L13 are detailed in `docs/plan/22-launch-remaining.md`, approved (D-282). L6–L8 built, waiting for review (D-283).

## 1. Where we stand (2026-12-18)
- **DONE:** foundation, design system, layout, data layer, catalogue pages (M0–M4); customer sign-in (passwordless, M5); admin foundation (A1); admin products list, bulk, export, editor (A2 batches 1–4, batch 4 waiting for your review).
- **Not built yet:** cart, checkout, payments, order pages, admin orders, image upload, stock editing, categories admin, page SEO admin.
- **Blocking launch outside this codebase:** the real backend (production refuses `MOCK_BACKEND=true`), see `docs/LAUNCH-BACKEND-CHECKLIST.md`.

## 2. Launch scope
| Area | LAUNCH | POSTPONED (after launch) |
|---|---|---|
| Admin products | create/edit/archive/delete/duplicate (DONE), photos per colour (upload, reorder, main, alt, delete, browser compression), stock per SKU + low-stock threshold, SEO (DONE) | CSV import, Inventory module (adjust history, reserved view, back-in-stock view), media library screen |
| Admin categories | minimum editor (§4 Q2) | collections, navigation editor, landing blocks, drag-and-drop tree |
| Storefront | cart (add on product page + quick add, drawer, page, qty, remove, stock checks), checkout contact → address → delivery → payment → review → place order, order success + login prompt, tracking (guest + signed-in) | wishlist, coupons, gift cards (buy + pay), loyalty points, flash-sale stacking rules beyond "sale price is the price", returns, back-in-stock form |
| Payments | COD with phone OTP + ৳20,000 limit; SSLCommerz, bKash, Nagad built against the contract, **switched off** until merchant accounts are live | refunds through the provider (see Q3), disputes screen |
| Admin orders | list (status, date, payment method; search order no. / phone), detail, state-machine transitions with audit, courier + tracking no., COD collected/settled, cancel, print invoice + packing slip | returns/exchanges, refunds UI (Q3), customers module, reports |
| Admin SEO | product (DONE) + category + home + content pages: title/description with counters and a Google preview; sitemap/robots status card | SEO & GEO center (Module 16), traffic analytics (Module 17) |
| Other | real content, brand, favicon, production Vercel, PageSpeed on the real domain | newsletter admin, settings editor (values stay in config/env), staff invite screens (staff created by the backend) |
| Admin security (D-271) | admin at `<domain>/admin` with Path=/admin Strict cookies and its own CSP (DONE, D-269) | ask for the 2FA code again before dangerous actions (refunds, staff and role changes, payment settings, bulk deletes); staff guide: use a separate browser profile for the admin |

**Nothing postponed is needed for orders to work.** Coupons, gift cards, points and wishlist are all optional inputs to the pricing engine and cart; the server simply never offers them at launch. Their UI entry points (wishlist hearts, gift-card links, points lines) are hidden behind one config switch each, not deleted (batch L12).

## 3. Batches (in order; each stops for review)
Size: S ≈ 1 day of batches, M ≈ 2–3, L ≈ 4+.

| # | Batch | Scope | Main files | Done when | Size |
|---|---|---|---|---|---|
| L1 | **Product photos** | Upload contract (request upload target → upload → confirm, D-168), mock storage in `.mock-store/media/`, per-colour photos in the editor (new **Photos** tab): upload with progress, browser compression (canvas → WebP, no package), reorder, set main, alt text (required), delete; shop + admin list read the saved photos; publish blocked without ≥1 photo per colour (Q1). Fixes "no images on a new product" (cause: the mock builds `/mock/products/<type>-<colour>-<side>.webp` and only 216 seed combinations exist). | `src/app/admin/api/media/*`, `src/mocks/admin/media/*`, `src/components/pages/admin-product-editor/photos/*`, `src/hooks/admin/products/use-product-photos.ts`, `src/lib/media/compress-image.ts`, `next.config` `remotePatterns` from env | create a product, upload 2 photos per colour, reorder, publish → shop page shows them; unit + e2e; Lighthouse on `/p/*` unchanged | L |
| L2 | **Stock per SKU** | Variants grid gains editable stock per SKU and a low-stock threshold per product; shop availability reads it (in stock / low / out); audit + cache refresh | editor `VariantsTab`/`SkuGrid`, `product-editor-schemas.ts`, mock availability | edit stock → product page shows "Only 2 left" / sold-out size; tests | M |
| L3 | **Categories (minimum)** | Per Q2 | `src/app/admin/(console)/categories/*`, `components/pages/admin-categories/*`, mock + BFF | create, rename, reorder, SEO, hide, delete-if-empty work; shop menu + sitemap update | M |
| L4 | **Page SEO** | Home + content pages: meta title/description with counters, shared `GooglePreview`; categories reuse it; sitemap/robots status card (last generated, URL count, robots rules, link to both) | `components/shared/admin/GooglePreview`, `admin/(console)/seo/*` | edit home title → `<title>` changes after refresh; status card shows live counts | M |
| L5 | **Cart A** | Server cart (guest cookie), add to bag on product page (size required, D-221 behaviour) + quick add on cards, cart drawer, header count | `src/app/api/cart/*` via proxy, `src/mocks/handlers/cart/*`, `store/cart/`, `hooks/cart/*`, `features/cart/*` | add → drawer opens with the line; count survives reload; tests | L |
| L6 | **Cart B** | Cart page, quantity, remove, stock checks (OUT_OF_STOCK, qty reduced warnings), price-changed note, merge on login (D-076) | `app/(shop)/cart`, `components/pages/cart/*` | sold-out SKU can't be added; qty capped by stock; e2e | M |
| L7 | **Checkout A** | Session + 15-min hold (D-050/D-118), steps in URL: contact (phone, email optional for guests) → address (division/district D-081) → delivery (zone fee from server, D-048) | `app/(shop)/checkout/[step]`, `components/pages/checkout/*`, `store/checkout/`, mocks | refresh on any step restores it; fee comes from server; e2e | L |
| L8 | **Checkout B** | Payment step (COD + phone OTP + ৳20,000 rule; online methods shown only when switched on), review, place order with `Idempotency-Key`, PRICE_CHANGED / OUT_OF_STOCK / RESERVATION_EXPIRED outcomes; fake provider + pass-through return/webhook routes (D-097) | `api/checkout/*`, `api/payments/[provider]/{return,webhook}`, `mocks/handlers/payments/*`, `lib/orders/order-transitions.ts` | COD order placed once even on double-click/refresh; online off by env; §18.16 checklist on the fake provider | L |
| L9 | **Order pages** | Order success (polling while processing, login prompt D-230, claim), guest tracking (order no. + phone, rate-limited), `/account/orders` list + detail | `app/(shop)/order/[id]/*`, `app/(shop)/track`, `app/(shop)/account/orders` | success page safe to reload; tracking generic errors; e2e | M |
| L10 | **Admin orders A** | Orders list (filters, search), detail (items, customer, address, payments, timeline, audit) | `admin/(console)/orders/*`, `components/pages/admin-orders/*` | filters in URL; seeded + placed orders visible | M |
| L11 | **Admin orders B** | Transitions via the state machine only (confirm → pack → ship → deliver, cancel with reason, COD collected/settled), courier + tracking no. (Q4), print invoice + packing slip (print CSS page, no PDF package) | `components/pages/admin-order-detail/*`, `lib/orders/*`, print routes | invalid move refused + audited; print preview fits A4 | L |
| L12 | **Launch hardening** | Hide postponed UI (switches), payment CSP hosts, rate limits + BotID on cart/checkout/OTP/place-order (§14.6), full e2e incl. order flow, **e2e on Firefox and WebKit (Safari/iPhone)** for the shop's main flows (browse, product, cart, checkout, login) + an admin smoke test, Lighthouse on every route, security review, a11y pass, `knip` | `src/config/features.ts`, tests | all gates green; checklist §5 ticked except your items | M |
| L13 | **Go-live** | Production Vercel (Pro, domain, env), real content in place, GA4 if chosen (Q5), PageSpeed on the real domain, human pre-launch review (§18.17), first real test order (COD) | config + docs | live; one real order end-to-end; `AUDITS.md` rows | S |

L1–L4 (admin) and L5–L9 (shop) don't depend on each other; the order above puts products first because the shop needs real photos and stock before carts make sense.

## 4. Launch essentials checklist (status)
- **Backend** live with every LAUNCH endpoint (`docs/LAUNCH-BACKEND-CHECKLIST.md`): **missing**.
- **SMS gateway** for OTP (login + COD) with the daily budget alert (D-241): backend; **missing**.
- **Email sending** (order emails D-104) with SPF/DKIM on the domain: backend; **missing**.
- **Image storage + CDN host** for product photos (D-168): **missing** (Q1).
- **Policy pages** (shipping, returns, privacy, terms), contact info (phone, email, address), brand name + logo (SVG), favicon set, Open Graph image: **you**; **missing**.
- **Business/legal** (I can't verify these; ask an accountant/lawyer): trade licence, Digital Commerce Guidelines duties (delivery times, refund timing, showing business details), VAT on prices, merchant-account requirements (live site with policies). **missing**.
- **Production:** Vercel Pro, domain + DNS (`www` + `admin.`), env vars, admin IP allowlist, `MOCK_BACKEND` unset (build refuses true), revalidate secret: **missing**.
- **Monitoring:** Vercel logs + alerts for 5xx and OTP budget; backend error alerts: **missing**.
- **Backups:** database backups and a restore test (backend): **missing**.
- **Human review** of payments, security and legal basics before real money (§18.17): **missing**.
- Sitemap, robots, llms.txt, 404s, security headers, CSP: **DONE**.

## 5. Questions — ANSWERED (D-264; overrides the recommendations below: no HEIC; couriers Pathao, Steadfast, RedX, Paperfly + Other)
1. **Photos:** limits and storage. Recommended: max 8 photos per colour; JPEG/PNG/WebP/HEIC in, up to 20 MB each; the browser shrinks to 2,000 px long edge, WebP ~85% (aim < 400 KB); 4:5 crop guide shown, not forced; alt text required; publish blocked until every colour has ≥1 photo. Storage: the backend owns it behind the upload-target contract (D-168); recommended Cloudflare R2 + its CDN or AWS S3 + CloudFront, host name given to us for `remotePatterns`.
2. **Categories minimum:** recommended create (under an audience: name, slug, size set), rename, slug change (old slug → 308 like products), reorder within its parent (up/down buttons), SEO title/description, show/hide in the menu, delete only when empty (D-257). No images, no drag-and-drop, no moving between parents.
3. **Cancel/refund at launch:** recommended cancel (with reason) for any order not yet shipped — for COD no money moves; full refund through the backend ships together with switching online payment on (needed then for cancels after payment and D-100); no partial refunds or returns UI at launch (returns handled by phone, policy page says so).
4. **Courier + documents:** recommended courier picked from a short list you give (e.g. Pathao, Steadfast, RedX, Sundarban) + "Other", tracking number free text, optional tracking link shown to the customer; invoice and packing slip as printable A4 pages (browser print, no PDF package).
5. **GA4 at launch:** recommended yes, with Consent Mode (denied until the customer accepts, D-107) and a small consent banner — about one small batch inside L12; or postpone to right after launch.
6. **Order messages to customers:** recommended SMS on confirmed, shipped (with tracking) and canceled, from the backend; email only when the customer gave one (D-104). Needs the SMS budget raised for order messages.
7. **Content you provide:** brand name, logo (SVG), favicon source (square SVG/PNG ≥ 512 px), contact phone/email/address, policy texts (shipping, returns, privacy, terms). Recommended: you send them; I place and format them, with no legal wording written by me.
8. **Who can do what with orders:** recommended Owner/Admin all; Order manager (existing `orderManager` role) confirm/pack/ship/deliver + courier + print; COD settled only Owner/Admin; cancel after confirmation only Owner/Admin.

## Appendix A — L1 status and new text for approval (D-265, D-266)
**Status:** built, waiting for review. Differences from the L1 row: mock bytes live in the mock store (`.mock-store`, JSON) instead of `.mock-store/media/`; file names `use-photos-field.ts` / `use-photo-uploads.ts` / `prepare-photo.ts`; alt text is part of the product's photos (no media PATCH). Fixed on the way: shop pages answered 500 after creating a product (D-265).

| Where | Text |
|---|---|
| Editor tab | Photos |
| Hint | JPEG, PNG or WebP, up to 20 MB each and 8 per colour. Photos are resized before upload. The first photo is the main one. |
| Count | {count} of {max} |
| Add button | Add {colour} photos |
| Badge | Main photo |
| Buttons (screen-reader names) | Make main photo · Move earlier · Move later · Remove photo |
| Alt field | Alt text — hint: Describe what the photo shows, for people who can't see it. |
| Progress | Preparing {name}… · Uploading {name}… {percent}% · Dismiss |
| Empty | No photos yet. · Choose colours on the Variants tab first. |
| Errors | {name}: use a JPEG, PNG or WebP file. · {name} is over 20 MB. · Up to 8 photos per colour. · {name} couldn't be opened. · This browser can't prepare photos. Use Chrome, Edge or Firefox. · {name} didn't upload. Try again. |
| Form errors | Describe this photo. · Add at least one photo for every colour before publishing. |
| API (backend-facing) | Immediate refresh is only allowed for price, stock and existence tags. |

## Appendix B — L2 status and new text for approval (D-267)
**Status:** built, waiting for review. Differences from the L2 row: stock has its own endpoint (inventory.edit), so order managers can change it; cells for colours/sizes added since the last save show 0 until saved.

| Where | Text |
|---|---|
| Grid caption | Stock · One SKU per colour and size |
| Cell (screen-reader name) | Stock for {colour}, size {size} |
| Under the grid | New colours and sizes start at 0. Save first, then set their stock. · (new product) Set stock after you create the product. |
| Threshold field | Low-stock alert — hint: At or below this number, the shop shows how many are left and the products list says Low stock. |
| Errors | Enter a whole number from 0 to 9,999. · Enter a whole number from 0 to 99. · Stock changed while you were editing, probably because of an order. Reload to see the latest numbers, then try again. |
| Stock-only notice | You can change this product's stock on the Variants tab. Other fields are view-only. |
| History | changed the stock of |
| API (backend-facing) | Stock changed since the editor loaded it. Reload and try again. |

## Appendix C — L3 status and new text for approval (D-268)
**Status:** built, waiting for review. As Q2, plus: the shop menu is now built from the categories; size sets live on categories; product pages refresh when their category changes.

| Where | Text |
|---|---|
| Sidebar / titles | Categories · New category · Edit category |
| List | Shop categories can be renamed, moved up or down, hidden from the menu and deleted when empty. Audiences, groups, age groups and collections can be renamed only. |
| Columns | Name · Type · Products · Menu · (Actions) |
| Types / menu | Audience · Group · Category · Collection · Shown · Hidden |
| Row buttons (screen-reader names) | Move {name} up · Move {name} down · Delete {name} |
| Delete confirm | Delete this category? · “{name}” will be removed for good. This cannot be undone. · Delete · Deleting… |
| List errors | Only an empty category can be deleted. Move its products first. · That didn't work. Try again. |
| Editor | Back to categories · New category |
| Fields + hints | Group — Where it sits in the shop: audience and group. · Size set — Products in this category use these sizes. It can't change later. · Size set: {sizeSet} · Name · Web address — The last part of /c/{audience}/… Changing it moves the page; the old address redirects. · Description — Shown at the top of the category page. · Search title — Leave empty to use the name. Up to 60 characters. · Search description — Leave empty to use the description. Up to 160 characters. · Show in the shop menu |
| Notices | This is an audience, group, age group or collection: only its name, description and search text can change. · You can view this category but not change it. · New categories start hidden from the menu. Show them when their products are ready. · Changes saved. |
| Buttons | Create category · Save changes · Saving… · Reload |
| Errors | Enter a name of up to 60 characters. · Use lowercase letters, numbers and dashes. · Another category already uses this web address. · Choose a group. · Choose a size set. · Up to 1,000 characters. · Up to 60 characters. · Up to 160 characters. · This category was changed by someone else. Reload to see the latest. · That didn't save. Try again. |
| API (backend-facing) | Another category already uses this web address. · Only an empty category can be deleted. Move its products first. · This category was changed by someone else. · This category does not exist. |

## Appendix D — L4 status and new text for approval (D-278)
**Status:** built, waiting for review. As D-278: SEO in the sidebar, status card, 9 pages, editor with counters and Google preview, shop reads one cached list; the category editor uses the same fields and preview.

| Where | Text |
|---|---|
| Sidebar / titles | SEO · Edit page SEO |
| SEO page | What Google shows for the home page and the information pages. Products and categories have their own search fields. |
| Page names | Home · About · Contact · FAQ · Shipping · Returns policy · Privacy · Terms · Size guide |
| Table | Page · Address · Search title · (Actions) · Uses the page's own text · Edit · Edit search text for {name} (screen readers) |
| Status card | Sitemap and robots · Search engines read these to find the shop's pages. · {count} addresses in {files} files · {file}: {count} · Newest change: {date} · Closed to search engines: {paths} · Open sitemap.xml · Open robots.txt |
| Editor | Back to SEO · Search title · Leave empty to use the page's own title. · Search description · Leave empty to use the page's own description. · Changes saved. · You can view this page's search text but not change it. · Save changes · Saving… · Reload |
| Errors | Up to 60 characters. · Up to 160 characters. · This page's search text was changed by someone else. Reload to see the latest. · That didn't save. Try again. |
| Counter / preview (shared) | {count}/{max} · Google preview · Google may show a different text. |
| Category editor (changed) | Search title hint: Leave empty to use the name. · Search description hint: Leave empty to use the description. ("Up to 60/160 characters." removed; the counters show the limit) |
| API (backend-facing) | This page does not exist. · This page was changed by someone else. |
