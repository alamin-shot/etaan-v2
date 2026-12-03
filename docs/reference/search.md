# Search

- **Entry:** the header icon opens a **search modal** (`search-modal`), with predictive suggestions while typing (Shopify predictive search; not exercised).
- **Results page:** `/search?q=`. Our test query returned **"0 results"** in the server HTML, so their server search (or index) didn't match a common term. Their page still shows the cart, menus and a recommendations rail.
- **Lesson for us:** our empty state must offer suggestions (popular categories or products) and spelling tolerance. That is a backend concern; noted for the API team.

## Mapping
| Theirs | Ours |
|---|---|
| Search modal + predictive | `SearchBar` + `useSearchBar` (debounced, abortable `/search/suggest`) ✔. Modal vs inline header field: G-15 |
| Results + filters | `/search` reuses the listing grid and filters ✔ (`noindex`, D-042) |
| Empty results | `EmptyState search` ✔ (add "popular categories" block: content from `/content/home` or a new field, part of G-15) |
