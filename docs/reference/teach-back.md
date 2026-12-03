# Teach-back: reference site behaviour (D-146)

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
- **Search:** inline field with an underline on desktop; an icon only on mobile (opens a modal, D-141).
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
  - Ours: D-140/D-145, generic success message, 5/h per IP, 1/day per email.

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
- Ours: `/content/home` sections, ISR (D-140).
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

**Data:** `/content/navigation` (D-140), static or ISR. The URL never changes while the menu is open.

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

**Wireframe (INFERRED, ours per D-141):**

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
- **Ours (D-141):** a modal or drawer plus an indexable `/size-guide` page.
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
- Everything else is INFERRED. Ours: D-086–D-095 and D-139 (phone OTP, email/password, Google, first/last name, terms checkbox, "Remember me").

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

## 14. Summary of confidence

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
