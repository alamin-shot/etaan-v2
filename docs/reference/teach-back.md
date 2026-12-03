# Teach-back: reference site behaviour (D-146)

> **Round 2 (section 17, below) corrects and extends round 1.** Where they disagree, section 17 wins.

What I understood from browsing the public pages of the reference store on 2026-12-03, at 1440×900 (desktop) and 390×844 (mobile).

- **Purpose:** you compare this with the live site and correct me. Nothing here is code.
- **What we copy:** only structure, layout, behaviour and flows. We never copy the logo, brand name, photos, banners, icons or text (D-132).
- **Legend:**
  - **OBSERVED** = seen in a screenshot or read from the live page;
  - **INFERRED** = my best guess, not seen;
  - **NOT SEEN** = I could not check it.

## 0. Screenshot index (`.reference-shots/`: gitignored, internal only, never shipped)

| # | File | What it shows |
|---|---|---|
| 01 | home-desktop-top | The scrolling announcement bar (marquee), a transparent header over a full-screen hero, the audience tabs and an inline search field |
| 02 | home-desktop-full | The whole home page (9546 px) with all 12 sections in order |
| 03 | home-desktop-tiles-focus | The category tile row, and "Categories in Focus" (a large image, vertical tabs and a card rail) |
| 04 | home-card-hover | Product card anatomy plus the hover bar ("Add to basket" with a bag icon) |
| 05 | megamenu-hover | Hovering MEN opens nothing: the tabs only switch audience |
| 06 | menu-drawer-desktop | The menu after clicking the hamburger: a full-width panel with links on the left, promo tiles in the middle and a large image on the right |
| 07 | listing-desktop | Breadcrumb, sub-category text tabs, grid-density toggles, the filter icon and a 4-column grid |
| 08 | filter-drawer-desktop | Filter drawer on the right (about 375 px) with accordion facets and sticky Apply / Clear All buttons |
| 09 | filter-facets-open | Accordions forced open by script; their content did not render visually (facet values were read from the page instead) |
| 10 | pdp-desktop | Product page: a 2-column image grid on the left, the buy box on the right |
| 11 | pdp-size-selected | After clicking size M: **no visible change** in the screenshot (selected style NOT confirmed) |
| 12 | size-guide-modal | Size guide: a right drawer about 55% wide with size pills, a CM/INCH table, a measuring diagram and a note |
| 13 | 404-desktop | 404 page: small "404", a large title, a "Continue shopping" button, then the newsletter and footer |
| 14 | search-predictive | Typing into search showed no visible dropdown (predictive search NOT observed) |
| 15 | home-mobile | Mobile home: marquee, header row, audience tabs row and hero (about 650 px) |
| 16 | menu-mobile | Hamburger clicked: the drawer was in the DOM but not yet painted; its contents were read from the page text |
| 17 | pdp-mobile | Mobile product page, full length (6632 px) |
| 18 | shopping-guide | Policy/FAQ hub: a 4-column icon grid of topics, a dotted divider, then Q&A text |

---

## 1. Global shell: announcement bar, header and footer

### Desktop wireframe

```
┌──────────────────────────────────────────────────────────────── 1440 ┐
│ ░ marquee: "free shipping…" repeated, scrolls left ░   h≈28 gray     │  not sticky
├──────────────────────────────────────────────────────────────────────┤
│ ☰  LOGO     MEN  WOMEN  JUNIORS         🔍 Search____   👤   👜       │  h≈86, sticky
│ (24px)     (tabs only on home/menu)                                  │
└──────────────────────────────────────────────────────────────────────┘
  home: header transparent over the hero, white text
  other pages: white background, black text, no audience tabs
```

### Mobile wireframe

```
┌───────────── 390 ┐
│ ░ marquee ░  h≈26│
│ ☰   LOGO   🔍 👤 👜│  h≈50
│ MEN  WOMEN JUNIORS│  h≈44 (home only)
└──────────────────┘
```

### Components and states

- **Marquee:** text scrolls continuously.
  - States: default only. Pause on hover: NOT SEEN.
- **Header:**
  - default: transparent on the home hero; white elsewhere;
  - scrolled: INFERRED to turn white (not captured);
  - sticky: OBSERVED on the product page (the marquee had scrolled away and the header stayed).
- **Audience tabs** (MEN / WOMEN / JUNIORS):
  - active = bold, inactive = regular;
  - hover opens NOTHING (shot 05);
  - a click switches the home page content and menu to that audience.
  - Whether the URL changes: NOT SEEN. In our plan it maps to `/c/<audience>` (D-135).
- **Search:** inline field with an underline on desktop; an icon only on mobile (opens a modal, D-140).
- **Account icon:** goes to `/account` (blocked by robots.txt, not opened).
- **Bag icon:** opens the cart drawer. INFERRED from the drawer markup in the page; not clicked.

### Footer (shot 17, bottom)

```
┌───────────── newsletter ─────────────────────────────────────────────┐
│ BE THE FIRST TO KNOW (big bold)  │ caption (bold caps)                │
│                                  │ ENTER YOUR EMAIL ____________      │
│                                  │ [ SIGN ME UP! ] black button       │
├──────────────── black footer ────────────────────────────────────────┤
│ GIANT LOGO (full width on mobile)                                    │
│ Shopping Guide          About Us                                     │
│ Log In/Sign Up          Retail Stores                                │
│ Exchange & Returns      Contact Us                                   │
│ Shipping & Deliveries                                                │
│ How To Buy · Payment                                                 │
│ © copyright line (small, centred)                                    │
└──────────────────────────────────────────────────────────────────────┘
```

- Several footer links are anchors on one page: `/pages/shopping-guide#link-…`.
- Social icons and payment logos: NOT SEEN in the footer.
- Newsletter states:
  - default and focus (underline) OBSERVED;
  - loading, success, error and duplicate email: NOT SEEN.
  - Ours: D-139/D-145, generic success message, 5/h per IP, 1/day per email.

**Confidence: 80%.**
- NOT SEEN: the header style after scrolling on home, the marquee pause, the newsletter result states, the footer accordions on mobile.

---

## 2. Home

### Desktop wireframe (page height ≈ 9546 px)

```
 marquee 28
 ┌ HERO slideshow (video/images), full width, 900 tall ───────────────┐
 │   header overlaid                                                  │
 │                 Big centred title (white)                          │
 │                         ● ○  (dots)                                │
 └────────────────────────────────────────────────────────────────────┘
 [tile][tile][tile][tile][tile][tile]→ category tiles 231×288, gap≈10, h≈347
 ┌ Categories in Focus ───────────────────────────── h≈689 ┐
 │ [large image 488w] │ Title                               │
 │                    │ tab1 (bold, underlined)             │
 │                    │ tab2 tab3 … (vertical list)         │
 │                    │ [card][card][card][card…peek] rail  │
 └──────────────────────────────────────────────────────────┘
 MEGA BANNER (full width) + product rail            h≈1500
 [ half image + title ][ half image + title ]       h≈838   "Shop the mood"
 MEGA BANNER #2 + rail                              h≈1500
 Title / subtitle / View All →                      h≈837   "Must-haves"
 text tabs: T-shirts · Shirts · Polos · Trousers · Accessories
 [card][card][card][card]→
 SALE BANNER full width                             h≈569
 COMMUNITY carousel ‹ ›                             h≈819   (OUT OF SCOPE, D-142)
 [ audience banner ][ audience banner ]             h≈616
 newsletter → footer
```

### Mobile wireframe

```
 marquee │ header │ audience tabs │ HERO ≈650 tall, title centred, dots
 tiles: about 2.4 visible (≈155 wide each), swipe sideways
 sections stack in one column; rails swipe sideways (about 1.5–2 cards visible)
```

### Product card (shot 04)

```
┌──────────────┐  image 2:3 on a light-gray background
│              │
│   [hover: Add to basket 👜] white bar at the bottom of the image
├──────────────┤
│ NAME CAPS 12px                   │
│ REGULAR FIT | MEN (tiny, spaced, gray) │
│ PKR 3,690 (bold)                 │
│ ■ □ ■  swatches ≈10px, selected one underlined │
└──────────────┘
```

**Card states:**
- default and hover: OBSERVED;
- swatch hover/click changing the image: NOT SEEN;
- sale price, badge, sold-out and loading/skeleton: NOT SEEN.

**Interactions:**
1. Hero: autoplay; the dots switch slides. Arrows: NOT SEEN.
2. Tiles and rails: horizontal scroll or swipe; the next item peeks.
3. Focus tabs: a click swaps the rail. A URL change was NOT observed (stays as client state; ours too).
4. Hover on a card, then "Add to basket": INFERRED to open the size picker or the drawer. Not clicked, because adding to cart is blocked by robots.txt. Ours: one shared lazy size picker, then the drawer opens (D-138).

**Data flow:** all content is server-rendered (CMS sections).
- Ours: `/content/home` sections, ISR (D-139).
- Nothing changes the URL except clicking through to another page.

**Confidence: 85%.**
- NOT SEEN: the hero autoplay timing and pause control; the video poster; the card swatch behaviour; the sale card style; quick add after the click.

---

## 3. Menu (the "mega-menu")

**Important:** there is no hover mega-menu. The whole menu lives behind the hamburger (shots 05 and 06).

### Desktop wireframe (shot 06)

```
┌ ✕  LOGO   MEN  WOMEN  JUNIORS             🔍 👤 👜 ┐ header stays
├────────────────────────────┬──────────┬─────────────────────────┤
│ NEW IN            (bold 18)│ [promo   │                         │
│ ARTISANAL COLLECTION       │  tile    │   LARGE IMAGE           │
│ SWEATS FW…                 │  154×217]│   (about 48% of width,  │
│ FW 2026-2027               │ caption  │    full height)         │
│                            │ [promo]  │                         │
│ SHOP BY CATEGORIES (bold13)│ caption  │                         │
│ VIEW ALL                   │ [promo]… │                         │
│ OUTERWEAR … ACCESSORIES    │ (scrolls)│                         │
│  (16 links, 14px, ≈26 apart)│          │                         │
│ + SPECIAL PRICES… (red)    │          │                         │
└────────────────────────────┴──────────┴─────────────────────────┘
```

### Mobile (shot 16 and page text)

```
┌ full-screen drawer 390×844 ┐
│ MEN  WOMEN  JUNIORS (tabs) │
│ NEW IN / featured links    │
│ SHOP BY CATEGORIES + 16    │
│ SPECIAL PRICES (red)       │
│ SHOP BY COLLECTION + links │
│ promo tiles                │
│ HELP: Contact us, Track    │
│ order, Scan bar code       │
│ Log in                     │
└────────────────────────────┘
```

**States:**
- hamburger ☰ ↔ ✕ (OBSERVED);
- audience tab active = bold;
- link hover: NOT SEEN;
- open/close animation: NOT SEEN (mobile was not painted yet when the screenshot was taken, so INFERRED to slide in).

**Interactions:**
1. Click ☰: the panel opens under the header and ☰ becomes ✕.
2. A click on an audience tab in the panel swaps the link lists.
3. A link click navigates and the menu closes.
4. Esc and closing on outside click: NOT SEEN (ours: focus trap plus Esc, required for accessibility).

**Data:** `/content/navigation` (D-139), static or ISR. The URL never changes while the menu is open.

**Confidence: 75%.**
- NOT SEEN: animations, hover styles, the mobile paint, whether the open menu locks page scroll.

---

## 4. Category listing

### Desktop wireframe (shot 07)

```
 marquee │ header (white)
 HOME/ MEN/ **MEN T-SHIRTS**  (breadcrumb, 14px)            ▢ ▥ ⊞ ⚙  (density 1/2/4 + filter)
 ALL  BASICS  TEXTURED  GRAPHICS  RIBBED …  (sub-category text tabs, active = bold + underline)
 ┌──────┬──────┬──────┬──────┐  4 columns, gap ≈6, edge to edge, images ≈355×532
 │ card │ card │ card │ card │
 └──────┴──────┴──────┴──────┘
 … infinite scroll: 96 cards first, then about 2× more loaded when near the bottom; the URL does NOT change
```

### Mobile wireframe

NOT captured. INFERRED:

```
 breadcrumb │ sub-tabs scroll sideways │ 2-column grid │ filter button
```

**States:**
- sub-tab active (OBSERVED);
- density toggle active icon: OBSERVED (the 2-col icon looked bold while 4 columns showed, unclear);
- loading more: NOT SEEN (no spinner caught);
- empty results and error: NOT SEEN.

**Interactions:**
1. Sub-tab click: navigates to a sub-collection (a real link).
2. Density toggle: changes the column count, client-side (persistence NOT SEEN).
3. Scrolling near the bottom loads more.
   - Ours: "Load more" plus a crawlable `?page=` that is never blocked (D-136). This is a **deliberate difference**.

**Confidence: 70%.**
- NOT SEEN: the mobile layout, the loading/empty/error states, whether the density choice persists, the back button keeping the scroll position.

---

## 5. Filters and sort (shots 08 and 09, plus values read from the page)

```
                                   ┌ FILTER                 ✕ ┐ ≈375 wide, full height
  page dimmed (overlay ≈50%)       │ + PRODUCT TYPE           │ accordions, 51px rows
                                   │ + COLOR                  │
                                   │ + SIZE                   │
                                   │ + SEASON                 │
                                   │ + PRICE                  │
                                   │ + GENDER                 │
                                   │ + FIT TYPE               │
                                   │ + SORT  (sort is inside the filter drawer) │
                                   ├──────────────────────────┤
                                   │ [ Apply ■ ] [ Clear All □ ] sticky footer  │
                                   └──────────────────────────┘
```

**Facet values:**
- checkbox lists, each with a count (for example "Black (57 products)");
- sizes XS to XXL plus combined sizes (S-M, L-XL);
- fits: Boxy, Oversized, Regular, Relaxed, Slim;
- sort options: Featured, Most relevant, Best selling, A–Z, Z–A, Price low/high, Date old/new.

**Bug seen on their site:** their "PRICE" facet lists internal tags ("aleena", "april26dis", dates) instead of a price range.
- Ours: a real price range, server-validated.
- Do not copy their bug.

**Interactions:**
1. Click the filter icon: the drawer slides in from the right over a dimmed page.
2. Click "+" on a facet: the accordion expands (could not see it rendered).
3. Tick boxes, then **Apply**: the filters are applied.
   - Whether the URL changes: NOT SEEN (theirs is INFERRED to use `?filter.…`).
   - Ours: `router.replace` with params and the page reset to 1 (§13).
4. **Clear All** resets everything. ✕ or the overlay closes the drawer.

**States:**
- collapsed (OBSERVED);
- expanded, checked, disabled (count 0), active-filter chips on the listing, Apply loading: NOT SEEN.

**Confidence: 60%.**
- NOT SEEN: expanded facets, checkbox and colour-swatch style, active chips, the mobile drawer (assumed full-screen), the result count after applying.

---

## 6. Search

| What | Status |
|---|---|
| Desktop inline field with an underline | OBSERVED |
| Mobile icon | OBSERVED |
| Predictive dropdown (combobox `aria-owns="predictive-search-results"`) | Exists in the markup; typing showed NO visible dropdown (shot 14) |
| Search results page `/search` | NOT OPENED (blocked by robots.txt) |

**Wireframe (INFERRED, ours per D-140):**

```
 desktop: field expands → dropdown panel under the header: suggestions │ products (4) │ "View all results"
 mobile: full-screen modal: input + ✕, suggestions, product list
 results page: same as the listing (grid + filters), noindex (§3.7)
```

**Confidence: 25%.**
- NOT SEEN: everything after typing; the empty state; the loading state; keyboard navigation.

---

## 7. Product detail page (PDP)

### Desktop wireframe (shot 10)

```
 header (sticky)
 ┌─────────────── 55% ───────────────┬──────────── buy box ≈544 ─────────┐
 │ [img 388×580] [img 388×580]       │ NAME BOLD CAPS                    │
 │ [img]         [img]               │ RELAXED FIT (small caps)          │
 │ [img]         [img]  (2-col grid, │ PKR 13,990 (bold)                 │
 │  scrolls with the page)           │ [BNPL badge] (OUT OF SCOPE D-142) │
 │                                   │ Black (colour name)               │
 │                                   │ ■ ■ ■ ■ swatches 18px, selected underlined │
 │                                   │ SELECT SIZE            SIZE GUIDE │
 │                                   │ S   M   L   XL  (text buttons)    │
 │                                   │ [ ADD TO CART             👜 ] black, h≈47 │
 │                                   │ PRODUCT DESCRIPTION               │
 │                                   │ paragraph, "Model details…" line  │
 │                                   │ + SIZE GUIDE                      │
 │                                   │ + PRODUCT DETAILS & COMPOSITION   │
 │                                   │ + DELIVERIES & RETURNS            │
 └───────────────────────────────────┴───────────────────────────────────┘
 YOU MAY ALSO LIKE (card grid)
```

### Mobile wireframe (shot 17, page height 6632 px)

```
 header │ image slider (full width ≈580 tall, dots) │ name, fit, price
 swatches │ [ ADD TO CART ] │ description │ accordions
 YOU MAY ALSO LIKE: 2-column grid (≈16 cards)
 newsletter │ footer
 STICKY bottom bar (appears after scrolling past the ATC button):
   name / fit | gender | colour / price / Select Size + SIZE GUIDE / S M L XL
```

**States:**

| State | Status |
|---|---|
| Swatch selected (underline) | OBSERVED |
| Size selected | Clicked, but NO visible change captured (shot 11) |
| Sold-out size | NOT SEEN (all in stock) |
| Disabled ATC | NOT SEEN |
| Loading ATC | NOT SEEN |
| ATC without a size (error / prompt) | NOT SEEN |
| Image zoom / lightbox | A `product-media-modal` exists in the markup; NOT opened |

**Interactions:**
1. A swatch click switches the colour (INFERRED to change the images and the `?variant=` URL; the listing links carry `?variant=`).
2. A size click selects it.
3. ATC adds the item and opens the drawer. NOT done (robots.txt); ours per D-138.
4. "SIZE GUIDE" opens the size guide (section 8).
5. Accordions expand/collapse ("+"); the info popups (`product-popup-modal`) exist.

**Data flow:**
- The product is server-rendered.
- Variant selection: ours puts it in `?color=&size=` (§13).
- Recommendations: ours loads them below the fold, lazily, with reserved height (D-144).

**Confidence: 65%.**
- NOT SEEN: the selected and sold-out size styles, the ATC flow, the lightbox, the swatch → image swap, the sticky bar's exact trigger point.

---

## 8. Size guide (shot 12)

```
 page dimmed │┌──────── right drawer ≈55% (793px) ──────────────────── ✕ ┐
             ││ Size Guide (bold 24)                                    │
             ││ Select size                     [garment diagram, front │
             ││ (S) (M) (L) (XL)  round pills    + back, A–D markers]   │
             ││ ───────────────                                         │
             ││ MEASUREMENTS          CM   INCH  A. CHEST WIDTH: how to │
             ││ Body Length           63   25    B. LENGTH…             │
             ││ Chest Width          61.5  25    C. SHOULDER…           │
             ││ Across Shoulder       53   21    D. SLEEVE…             │
             ││ Sleeve Length         59   24                           │
             ││ Note: measurements may vary slightly…                   │
             │└─────────────────────────────────────────────────────────┘
```

- **States:** pill selected = black fill with white text (OBSERVED, S is the default); unselected = outlined circle.
- **Interaction:** a pill click updates the table values (INFERRED from the design; not clicked); ✕ closes.
  - Whether picking a size in the guide also selects the size on the product page: NOT SEEN.
- **Mobile:** INFERRED as a full-screen sheet.
- **Ours (D-140):** a modal or drawer plus an indexable `/size-guide` page.
- **Confidence: 75%.**

---

## 9. Cart drawer (NOT OBSERVED: adding to cart is blocked by robots.txt)

- The markup exists: a `cart-drawer` element with an "is-empty" class and an overlay.
- Everything below is **INFERRED**.

```
 page dimmed │┌ YOUR BAG (n)                    ✕ ┐ right, ≈420 wide; mobile full width
             ││ [img] NAME / colour / size       │
             ││       PKR price   [– 1 +]  remove │
             ││ ……                               │
             ││ free-shipping note (prepaid)     │
             ││ YOU MAY ALSO LIKE rail (lazy, D-138)
             │├──────────────────────────────────┤ sticky footer
             ││ Subtotal              PKR x      │
             ││ [ CHECKOUT ]  [ View bag ]       │
             │└──────────────────────────────────┘
 empty: "Your bag is empty" + Continue shopping
```

**Confidence: 15%.**

---

## 10. Login / register (NOT OBSERVED: `/account` is blocked by robots.txt)

- The mobile menu has a "Log in" link, and the footer has "Log In/Sign Up".
- Everything else is INFERRED. Ours: D-086–D-095 and D-141 (phone OTP, email/password, Google, first/last name, terms checkbox, "Remember me").

```
 centred card ≈440 wide: Title │ tabs Login | Register │ fields │ [black button] │ links
```

**Confidence: 10%.**

---

## 11. Policy / FAQ: Shopping Guide (shot 18)

```
 header
 ─ Shopping Guide (bold 18, with a short rule on the left)
 ┌ FAQ'S ┐ ┌ HOW TO BUY ┐ ┌ ITEM AVAILABILITY ┐ ┌ PAYMENT ┐   4-col icon grid,
 │  (?)  │ │   ▭        │ │   hanger          │ │  eye    │   bold caps label above
 ├ SHIPPING ┐ EXCHANGE & RETURNS ┐ DISCOUNTS/CODES ┐ MODIFICATION ┐  line icons ≈40px
 └ CARE INSTRUCTION ┘
 - - - - - - - - - - dotted divider - - - - - - - - - -
            QUESTION IN BOLD CAPS (13px)
            answer paragraph (13px, gray)   centred column ≈630 wide
```

- **Interaction:** a topic tile click jumps or switches to that section (the footer anchors `#link-exchange-returns` etc. prove deep links). INFERRED as tabs or a scroll; NOT confirmed which.
- **Mobile:** INFERRED as a 2-column icon grid.
- **Ours:** static (SSG) content pages with anchor ids, plus FAQ JSON-LD.
- **Confidence: 60%.**

---

## 12. 404 (shot 13)

```
 header │ "404" small gray (14px) │ "Page not found" (≈40px) │ [ Continue shopping ] black
 ~120px gap │ newsletter │ footer
```

- **States:** button hover NOT SEEN.
- **Data:** the reference returns a real HTTP 404 (OBSERVED). Ours: `not-found.tsx` with a 404 status and noindex.
- **Confidence: 90%.**

---

## 13. Checkout / order / account pages: NOT OBSERVED (blocked by robots.txt)

Everything about these pages is **inferred** from our approved plan (Parts 3 and 4), not from the reference.

---

## 14. Summary of confidence (ROUND 1 — superseded by section 17)

| Page | Confidence | Biggest gap |
|---|---|---|
| Shell, header and footer | 80% | Header style after scrolling, newsletter states |
| Home | 85% | Card swatch and quick-add behaviour |
| Menu | 75% | Animations, mobile paint |
| Listing | 70% | Mobile layout, loading and empty states |
| Filters and sort | 60% | Expanded facets, chips, URL format |
| Search | 25% | Everything after typing |
| Product page | 65% | Size selected/sold-out states, ATC, lightbox |
| Size guide | 75% | Pill changes the table? Syncs with the product page? |
| Cart drawer | 15% | Not observed |
| Login/register | 10% | Not observed |
| Policy/FAQ | 60% | Tabs vs scroll |
| 404 | 90% | — |

## 15. Deliberate differences already approved

- Load more plus a crawlable `?page=` instead of pure infinite scroll (D-136).
- A real price-range facet (their price facet is broken).
- No COMMUNITY/Instagram section, no BNPL badge, no store pickup (D-142).
- CLS ≤ 0.1 with all space reserved (theirs is about 0.85, D-144).

## 16. Questions for your own walkthrough (please answer)

1. **Cart drawer:**
   - Does it open on add (and from the bag icon)?
   - Is there a quantity stepper, and a remove control?
   - Is there a free-shipping progress bar, recommendations, a note field?
   - Which buttons are at the bottom?
2. **Card "Add to basket":** what happens? A size picker popup, a size row on the card, or a link to the product page?
3. **Product page with no size chosen:** what does ATC do (error text, shake, button disabled)?
   - What do selected and sold-out sizes look like?
4. **Login/register:**
   - Separate pages or one page with tabs?
   - Which fields, social login, OTP?
   - Where does it redirect after login?
5. **Checkout:**
   - How many steps, and is guest checkout allowed?
   - Is the address form for Pakistan only?
   - Which payment methods, and is there a COD fee?
   - Where is the coupon field?
6. **Order success and tracking:** what does the success page show? How does "Track your order" work (order no. + phone/email)?
7. **Account:** which sections (orders, addresses, profile, wishlist)?
8. **Predictive search:** what appears while typing, and what is on the results page (filters? sort?)?
9. **Mobile listing and filters:** is the filter drawer full screen, and how is sort shown?
10. **Header on home:** does it turn white after scrolling?

Waiting for your comparison. Nothing else has been started (no M0, no code).


---

## 17. ROUND 2: re-observation, 2026-12-03

- **Viewports:** desktop 1440×900, plus a real mobile context (390×844, `isMobile`, `hasTouch`, iPhone user agent, scale 2).
- **Screenshots:** 76 in `.reference-shots/round-2/` (gitignored, D-146).
- **Safety:** every `/cart` request was **aborted inside the browser**, so no request ever reached their cart.
- **robots.txt respected:**
  - no `/cart`, `/account`, `/checkout` or `/search` pages;
  - no `sort_by` URL;
  - no combined filters (only one single filter URL was loaded).

### 17.1 Corrections to round 1 (I was wrong)

| Round 1 said | Round 2 observed |
|---|---|
| A mobile product page has a **sticky bottom bar** | **Wrong.** The mobile product page has **no size row**. A full-width "ADD TO CART" sits under the info and is **not sticky** (it scrolls away). Tapping it slides up a **bottom sheet** (0.3 s): name, fit \| gender \| colour, price, a strip of 6 images, "Select Size" plus SIZE GUIDE, sizes (sold-out struck through). Tapping a size adds to cart (not done: blocked). (m13, m14, m15) |
| Product page "+" rows are **accordions** | **Wrong.** Each "+" row opens a **right drawer** (same as the size guide, ≈55% wide on desktop). Esc or an overlay click closes it. Content: design code; fit + description; composition & care list; delivery and returns text. (d10, d11) |
| Filters: tick boxes, then Apply | **Partly wrong.** Values are **text options in a 2-column grid**: no checkboxes, no visible counts; colour has a 12 px square swatch before the name. Opening a facet **hides the other facets** (drill-in; "–" plus a bigger bold title). Clicking a value **applies at once** (the URL becomes `?filter.p.product_type=POLOS` and the grid behind updates); Apply / Clear All stay visible. (c01–c09) |
| The density toggle is unclear | **Desktop:** icon 1 = 2 large columns; icon 2 = 4 columns (**default**); icon 3 = **6 columns, image only** (flat-lay photos, no text). **Mobile:** 1 / 2 (default) / 4 image-only. The active icon has a bold outline. The choice is **NOT saved** (a reload goes back to the default). The URL does not change. (b03–b06, m06) |
| Predictive search not seen | **Fully observed.** It is a third-party search widget; ours is built ourselves (see 17.6). |

### 17.2 Header: before and after scrolling (a01–a03, m03, m04)

- **Desktop home:** at the top, transparent over the hero.
  - Scrolling **down**: the whole header **slides away**.
  - Scrolling **up**: it comes back **white** (black icons), compact, **without** the audience-tab row.
- **Mobile:** the same hide-on-scroll-down / show-on-scroll-up pattern. Height 83 px (with the tab row) at the top, **51 px** when it comes back (the tab row drops).
- **Other pages:** always white; the same hide/show behaviour.
- The marquee scrolls away with the page (not sticky).
- **Our plan:** reserve the header height (CLS, D-144). The hide/show is a transform only, so it causes no layout shift.

### 17.3 Home: card and section interactions (a04–a10)

- **Card hover (desktop):**
  - the image swaps to the **second photo** (a close-up);
  - an "Add to Basket 👜" white bar appears at the bottom of the image.
  - Clicking it turns the bar into a **"Select Size" panel inside the card** (sizes S M L XL in a row, over the bottom of the image). Clicking a size would add to cart (not done).
- **Card swatch:**
  - hover does **nothing**;
  - a **click swaps the card image to that colour** and underlines the swatch;
  - there is no navigation and the URL does not change.
- **Card on mobile:** a small **"+" square** at the bottom-right of the image, instead of hover.
  - Tap: a **bottom sheet** over a **blurred** page: name, fit \| gender, price, a strip of 5 images, "Select Size", sizes, ✕. (m09)
- **Sale card:** old price struck through (gray), new price, and a "-50%" text label (c03 background).
- **"Categories in Focus" tabs:**
  - a click swaps **both** the big left image and the rail;
  - active = bold + underline;
  - the URL does not change.
- **Hero:**
  - muted, looping, autoplaying **video** slides with a poster image (`preload=metadata`);
  - it moved to slide 2 about **9–10 s** after page load;
  - the dots switch slides.
  - Pause control: **none found**. Ours needs one (WCAG 2.2.2, pause for moving content longer than 5 s).
- **Newsletter (a11–a15):**
  - **empty** submit → the browser's own bubble "Please fill out this field.";
  - **invalid** → "Please include an '@'…";
  - the form is a full-page POST to `/contact`, then a reload showing the text **"Thanks for subscribing"** under the form;
  - no loading spinner, no duplicate-email message.
  - Ours: a client leaf with our own inline error text, a loading button and generic success (D-139, D-145). We do **not** use browser bubbles.
- **Third-party "Hey Community" subscribe prompt** (bottom card on mobile): **out of scope**, we do not copy it.

### 17.4 Menu (m02, f01)

- **Mobile:** slides in with `transform 0.2s`; page scroll is **locked** (`body overflow:hidden`).
  - Order: the header row stays (☰ becomes ✕) → MEN / WOMEN / JUNIORS tabs → a **row of 3 promo tiles** (image + caption) → large bold featured links → "SHOP BY CATEGORIES" + 16 links → red "SPECIAL PRICES" → collections → HELP links → Log in.
- **Desktop:** the same 0.2 s transform.
  - Link hover = text fades to **70% opacity** (no underline).
  - Esc closes the menu.
- Not captured: switching the audience tab **inside** the menu (the click timed out; the header tabs do the same job).

### 17.5 Listing (b01–b06, c09, c10, m05–m07)

- Sub-category tabs are **real links** with `?constraint=<slug>` (crawlable). On mobile the tab row scrolls sideways.
- Breadcrumb + density icons + filter icon sit on **one row on mobile too**.
- **Empty state:** "No products found" + "Use fewer filters or **remove all**" (link). (c10)
- **Active filter chips:** **none** are shown on the listing (the filter is visible only in the drawer, in bold).
  - Ours: show removable chips for clarity (proposal; see question A-1).
- **Mobile filter drawer:** slides in from the right, about 87% wide, leaving a strip of the dimmed page visible; same drill-in facets; same sticky Apply / Clear All.
- **Infinite scroll:** confirmed in round 1. Ours: Load more plus `?page=` (D-136).

### 17.6 Search (e01–e04, m16–m19): observed

- **Desktop:**
  - clicking the field opens a **pill-shaped input (≈750 wide) centred in the header**, with ✕ beside it;
  - under it, a **white panel ≈890 wide**, with the page dimmed behind.
  - **Empty field:** POPULAR SUGGESTIONS (5, with a 🔍 icon each) │ PRODUCTS "Start typing…" │ "RECENTLY VIEWED PRODUCTS" row (image, name, gender, price).
  - **Typing** (results after about 300–500 ms): the suggestions become completions with the **added words in bold** ("jeans **baggy**"); PRODUCTS = **3×2 grid** (image, name, gender, sale + struck price).
  - The input gets a clear (ⓧ) button.
  - Esc closes it. The URL never changes while typing.
- **Mobile:** a **full-screen** modal with an input row (← back, 🔍 / ✕ clear), POPULAR SUGGESTIONS and "Start typing for instant search results".
  - Typing shows suggestions plus a **vertical product list** (thumbnail left; name, gender, price + struck price right).
  - **No results:** "Sorry, nothing found for **xqzvw**." + "Try some of our **bestsellers →**".
- Not seen (blocked): the results page `/search`, and what Enter does.

### 17.7 Product page (d01–d12)

- **Size states (desktop):**
  - default: text 400, black;
  - **hover: no change**;
  - **selected: weight 500 + a 2 px black underline**;
  - **sold-out: 60% opacity + line-through**, still clickable, but **clicking does nothing** (the selection stays).
  - There is no "notify me" link.
- Selecting a size updates the URL to `?variant=<id>` (no page reload).
- **Colour swatch click:** the colour name above the swatches changes; the gallery re-orders so that colour comes first; the URL changes to `?variant=`; the **size selection resets**.
- **Gallery:** clicking an image opens a **lightbox**:
  - dark overlay; a counter "9 / 15";
  - toolbar: zoom (magnifies to fill the screen), slideshow ▶, fullscreen, thumbnails toggle, ✕;
  - round ‹ › arrows; a thumbnail strip showing **all colours' images**;
  - `#gallery-N` in the URL; arrow keys move; Esc closes.
- **Mobile gallery:** full-width swipe slider (scroll-snap) with **dash indicators** at the bottom.
- **Mobile info order:** name → price → BNPL (out of scope) → "fit \| gender \| colour" + swatches (right-aligned) → ADD TO CART → description.
- Not seen (blocked): add-to-cart results and the error when no size is chosen (Task B).

### 17.8 Size guide (d12, m20)

- **Desktop:** a right drawer (55%). **Mobile:** a full-screen sheet with ✕ top-right.
- Size **pills:** selected = black fill, white text. Clicking a pill **updates the table values** (S→M changes 61/34/27 to 63/37/29 cm).
- **Not synced:** picking a size in the guide does **not** select it on the product page.
- **Contents:** title, size pills, measurements table (CM \| INCH), a garment diagram with A–D markers, A–D "how to measure" text, and a note.
- On mobile the guide is opened from the add-to-cart sheet's "SIZE GUIDE" link.

### 17.9 Policy / FAQ: Shopping Guide (a16)

- **One long page.** The icon tiles are **anchor links** (`#link-exchange-returns` etc.) that jump down the page and update the hash.
- Q&A blocks are **always open**: a bold question, then the answer (no accordion).
- **Ours:** the same, plus FAQ JSON-LD. We add a "back to top" link (proposal; question A-2).

### 17.10 What still failed, and what I tried

| Item | What I tried | Result |
|---|---|---|
| Menu opening animation frames | Screenshots at 0/120/250/500/900 ms | Every frame showed the end state (0.2 s is shorter than the screenshot delay). **Read from CSS instead:** `transform 0.2s`, slides from the left. |
| Audience tab inside the open menu | Click via text, inside the drawer | Timed out (the element was not clickable by text). Not retried with coordinates; low value. |
| Desktop link hover in the filter values | — | Not captured. |
| Loading states (infinite-scroll spinner, filter re-render) | Scrolled to the bottom and applied one filter; screenshots taken about 1–3 s later | **Not captured.** By the time of each screenshot the new content was already in place, so I cannot say whether a loader exists. Ours uses the shared Loader/skeleton anyway (§6). |

### 17.11 New confidence (supersedes section 14)

| Page | R1 | **R2** | What is left / what would raise it |
|---|---|---|---|
| Shell, header and footer | 80% | **93%** | Footer accordions on mobile (the footer is plain links, so they don't exist). |
| Home | 85% | **92%** | Card quick-add result (Task B). |
| Menu | 75% | **90%** | The exact slide direction on desktop (read from CSS, not filmed). |
| Listing | 70% | **93%** | — |
| Filters and sort | 60% | **92%** | Multi-select behaviour (robots blocks combined filters; I did not test it). |
| Search (suggestions) | 25% | **90%** | Results page and Enter (blocked, Task B). |
| Product page | 65% | **91%** | No-size add-to-cart error and the add result (blocked, Task B). |
| Size guide | 75% | **95%** | — |
| Policy/FAQ | 60% | **93%** | — |
| 404 | 90% | **92%** | — |
| Cart drawer | 15% | 15% | **Blocked**: your walkthrough (Task B). |
| Login/register | 10% | 10% | **Blocked**: Task B. |
| Checkout/account/orders | 0–10% | same | **Blocked**: Task B. |

**Every non-blocked page is now at 90% or higher.**

### 17.12 Deliberate differences found in round 2 (proposals; you decide in question batch A)

- **A-1:** Show active-filter chips on the listing (they show none).
- **A-2:** A "back to top" link on long policy pages.
- **A-3:** A hero pause button (they have none; WCAG 2.2.2).
- **A-4:** A "notify me" link on sold-out sizes (they have none). Needs a backend endpoint.
- **A-5:** Remember the density choice? They don't. We could keep it in the URL (`?view=`), in a store, or not at all.
- **A-6:** Size guide → product sync? Picking a size in the guide could also select it on the page (they don't).
- **A-7 (touches an approved decision):** D-140 says the other product-page info is shown as **accordions**. Round 2 showed the reference uses **right drawers** (the same component as the size guide). Keep D-140 (accordions), or switch to drawers?

---

## 18. ROUND 3: the user's walkthrough (19 screenshots in `.reference-shots/user/`, 2026-12-03)

Files are named by timestamp; the order below is the file order. Desktop only (mobile: we design our own, D-173).

### 18.1 What each screenshot shows
| # | File (…_image.png) | What it shows |
|---|---|---|
| u01 | 1796299248343 | `/products` "Collections" index: 3-column grid of square tiles, label + → arrow under each, page title top-left. |
| u02 | 1796299313866 | PDP before choosing: name, fit line, price, BNPL line, colour swatch, sizes as plain letters, SIZE GUIDE link, full-width black ADD TO CART with a bag icon, description, three "+" rows. |
| u03 | 1796299348863 | PDP, ATC with no size: red small text **"*Please Select The Size"** under the sizes. No shake, button stays enabled, nothing else changes. |
| u04 | 1796299363116 | Size guide as a **right drawer (~55% width)**: size pills (selected = filled black circle), CM/INCH measurement table, garment diagram with A–D letters and how-to-measure text, footnote; ✕ top right, page dimmed. |
| u05 | 1796299392899 | "Product details & composition" drawer: design code, fit + description, bulleted composition & care. |
| u06 | 1796299400470 | "Deliveries & returns" drawer: delivery fee and times, exchange rules, link to the full policy. |
| u07 | 1796299409791 | After ATC: small **toast top-right** (thumbnail, ✓ "Item added to your cart"); selected size underlined; bag icon shows a count. |
| u08 | 1796299418434 | Then the **cart drawer** (~22% width, right): "ADDED TO YOUR BASKET", item row (image, name, colour / size / season, "1x", price, trash icon), Total, BNPL line, delivery-time note, black **Check out**, outlined **VIEW SHOPPING BASKET**, "YOU MAY ALSO LIKE" 3-column product grid. **No quantity stepper, no free-shipping bar, no note or coupon field.** |
| u09 | 1796299435323 | `/cart` page: table (product / quantity / total); row with image, name, price, colour, size, season; **– 1 + stepper** + trash; subtotal, BNPL, "Taxes, discounts and shipping calculated at checkout", Check out + Continue shopping; "YOU MAY ALSO LIKE" row. |
| u10 | 1796299461171 | Hosted **one-page checkout**: left column Contact (email, "email me with news" ticked), Delivery (country select, first/last name, address, city, postal optional, phone, "save info"), Shipping method (radio cards: COD flat fee vs prepaid free), Payment (card fields, BNPL, card, COD; radio list), big **Pay now**. Right column: summary (item with qty badge, gift-card field + Apply, subtotal, shipping, total). |
| u11 | 1796299487404 | Empty `/cart`: "Your cart is empty", Continue shopping, "Have an account? Log in to check out faster", YOU MAY ALSO LIKE. |
| u12 | 1796299493491 | Recommendations row cards, then newsletter block ("BE THE FIRST TO KNOW", underline email field, SIGN ME UP!), then the black footer. |
| u13 | 1796299516419 | `/account/login`: left big store photo, right "SIGN IN", "Not a member yet? ▸ Create Account", underline Email + Password, "Forgot your password?", outlined grey SIGN IN. **No social login, no OTP, no remember-me.** |
| u14 | 1796299530818 | Create account on the **same URL** (form swap): first name, last name, phone, email, password, terms checkbox with links, outlined CREATE. |
| u15 | 1796299546737 | Reset password (`#recover`, same page): heading, one line of help, Email, black Submit, Cancel link. |
| u16 | 1796299575886 | After reset submit: back on sign-in with a bordered success line **"We've sent you an email with a link to update your password."** (Generic: it doesn't say whether the email exists, but a single made-up email can't prove that.) |
| u17 | 1796299633814 | Search overlay over a dimmed page: pill input with clear ✕ and search icon, close ✕; panel with POPULAR SUGGESTIONS (5 lines with icons) and PRODUCTS (3 × 2 grid: image, name, audience, sale + struck price). |
| u18 | 1796299664461 | Card quick add: a bar "Add to Basket" at the image bottom turns into **"Select Size"** with size letters over the image. |
| u19 | 1796299675808 | After picking a size on a card: **toast only** (same top-right toast), bag count updates, **no drawer**. |

### 18.2 Answers to section 16
1. **Cart drawer:** opens after PDP add (toast first, then drawer). Only "1x" and a trash icon (no stepper; the stepper is on `/cart`). No free-shipping bar and no note field; "You may also like" grid. Bottom: Check out + View shopping basket. Opening from the bag icon was not captured.
2. **Card quick add:** the size row appears on the image; picking a size → toast only (u18, u19). **Our choice is asked (question Q-1 below).**
3. **No size on PDP:** inline red text "Please select the size"; button stays enabled. Selected size = underlined letter. Sold-out look not captured.
4. **Login/register:** one URL, forms swap (sign in / create / recover). Email + password only. Redirect after login not captured. Ours stays as approved (Part 3: phone OTP + email, D-086–D-095).
5. **Checkout:** hosted one-page; guest allowed (email field + "Sign in" link). Shipping and payment as radio cards; gift card field in the summary. **Ours: copy the visual style only; flow stays multi-step (D-035, D-172).**
6. **Order success / tracking:** not captured (not reachable without ordering). Ours = our own design from the approved plan.
7. **Account:** not captured. Ours = Part 3/4 plan.
8. **Search:** overlay = u17. Results page after Enter not captured → **designed from the listing page style (D-174).**
9. **Mobile listing/filters:** not captured → our own mobile design (D-173).
10. **Header on home after scroll:** covered in round 2 (§17.2).

### 18.3 Style notes to reuse (structure only, our tokens)
- Underline-only text fields (login, register, newsletter); black primary and outlined secondary buttons, full width in drawers.
- Right drawers share one shell (size guide, details, delivery, cart) at different widths.
- Toast: top-right, thumbnail + check + one line.
- Checkout radio cards with price on the right; summary column with a quantity badge on the thumbnail.
- Inline field errors in small red text right under the control.

### 18.4 New confidence (supersedes 17.11 for these pages)
| Page | R2 | **R3** | Note |
|---|---|---|---|
| Product page (incl. no-size error, add result) | 91% | **96%** | Sold-out size look not captured. |
| Cart drawer | 15% | **92%** | Opening from the bag icon not captured. |
| Cart page + empty cart | 0% | **95%** | — |
| Login / register / reset | 10% | **92%** | Field errors not captured; our method mix is our own (Part 3). |
| Checkout (visual) | 0% | **90%** | Visual style only; our steps are our own (D-172). |
| Search (overlay) | 90% | **93%** | Results page = ours, from listing (D-174). |
| Card quick add | — | **95%** | Behaviour choice pending (Q-1). |
| Order success, tracking, account | 0% | n/a | Not reachable; our own design from the approved plan. |
| Mobile (all pages) | — | n/a | Our own design (D-173). |

All reachable pages are at ≥ 90%.

### 18.5 Still unclear
- **Q-1 (asked):** quick add from a card: toast only (like the reference) or open the drawer (D-138 says drawer)?
- Not captured, designed by us: sold-out size style, the bag-icon open, login field errors, the order success and tracking pages, the search results page.

### 18.6 Our designs for what wasn't captured (same visual style, our tokens)
- **Q-1 answered (D-138 amended):** card quick add → toast only, with a "View basket" link that opens the drawer; product-page Add to Cart → drawer. Toast is fixed top-right (no layout shift), `aria-live="polite"`, auto-hides after ~5 s, pauses on hover/focus, closes with Esc.
- **Sold-out sizes:** the letter stays visible in muted text with a diagonal strike-through line; `aria-disabled="true"` and the label "S, sold out"; still focusable, and choosing it shows the "Notify me when back in stock" link (D-170) under the sizes instead of enabling Add to Cart. Same in the card quick-add row (struck, not selectable).
- **Bag-icon drawer:** the same drawer shell as after adding, titled "YOUR BASKET" instead of "ADDED TO YOUR BASKET". Item rows add a small –/+ stepper (ours; the reference only has it on `/cart`) and the trash icon. Empty state: "Your basket is empty", a black "Continue shopping" button, and the "You may also like" grid. Bottom buttons: Check out (black), View shopping basket (outlined).
- **Login / register field errors:** small red text right under the underlined field (same as the "Please select the size" pattern), the underline turns red, `aria-invalid` + `aria-describedby`; focus moves to the first invalid field on submit. A wrong email/password shows one generic bordered message above the form (same box as the reset-success line, red icon): "Email or password is incorrect." (no enumeration).
- **Order success:** centred column like the empty cart: a check icon, "Thank you, your order is placed", order number, payment status read from the server (D-099; never trusted from the URL), a compact summary (items, delivery address, total), and two buttons: "Track your order" (black) and "Continue shopping" (outlined). Safe to reload.
- **Order tracking:** a form in the login-page style (underlined fields: order number + phone or email, black "Track" button); the result is a vertical status timeline (placed → confirmed → shipped → out for delivery → delivered) with dates, plus the item list. Errors use the generic bordered box ("We couldn't find an order with those details").
