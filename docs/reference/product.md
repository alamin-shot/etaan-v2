# Product detail (`/products/<handle>`)

## Layout
- **Desktop:**
  - left: the **media gallery as a vertical stack** (block layout; this product has 35 media);
  - right: the **sticky info column** (`product__info-container` sticky).
  - Every image opens a **media modal** (lightbox), "Open media N in modal".
- **Mobile:** gallery first, then the info (horizontal slider behaviour not confirmed, **unverified**).
- **Info column order:**
  1. title, fit label;
  2. price (+ BNPL line), "shipping calculated at checkout";
  3. meta line "Fit | Gender | Colour";
  4. **colour swatches** (radio inputs; sold-out variants still visible, marked "sold out or unavailable");
  5. **size buttons** with a "Size guide" button and a "Please select the size" validation message;
  6. a season attribute;
  7. **Add to cart**;
  8. **store pickup availability** ("Couldn't load pickup availability / Refresh" error state seen);
  9. product description and **model details** (size worn, height);
  10. three **info buttons that open modals**: Size guide, Product details & composition, Deliveries & returns;
  11. "View full details".
- Below: a **"You may also like"** rail of product cards with quick add.

## Interactions
- Selecting a variant updates the URL `?variant=<id>`. Unavailable sizes are disabled but visible (matches D-033).
- Add to cart with no size selected shows an inline error message. Add to cart opens the cart drawer or notification.
- The size guide is a **modal** (`PopupModal-size-guide`), not a separate page.

## Mapping
| Theirs | Ours |
|---|---|
| Vertical gallery + sticky info | `Gallery` (desktop stack) + sticky info column ✔ (layout spec to add to the component brief) |
| Lightbox | `Modal fullscreen` + `Carousel gallery` ✔ |
| Colour/size radios, OOS visible | `Swatch` + `VariantPicker` + `useProductDetail` ✔; URL `colour`, `size` (we use readable params instead of variant ids ✔) |
| Size guide modal | ours: size-guide data via `GET /catalog/size-guides/{id}` ✔; UI = `Modal` (plan said a modal or page, confirm: G-13) |
| Info modals | ours: `Accordion`. Theirs uses modals: G-13 |
| Fit label, model details, season | **contract fields missing** (`fit`, `modelInfo`, `season`): G-10 |
| Store pickup | **not in scope** (no stores decided): G-14 |
| You may also like | `/catalog/products/{slug}/related` ✔ |

## Data flow
- Theirs: server-rendered product JSON, variant change in client JS, pickup through an AJAX call.
- Ours: product data is static/cached; the availability hole is cached ~60 s (D-068); the variant picker is a client leaf; add to cart goes through `useCart`.
