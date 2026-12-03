# Performance note (vs our targets D-039)

**PageSpeed Insights: pending `PAGESPEED_API_KEY` (D-143); re-run the 6 measurements when set.** The keyless PSI API returned **HTTP 429** (daily quota exceeded) for all 6 runs. To get real Lighthouse scores, we need either a PSI API key (server env, never committed) or a re-run tomorrow (G-19).

**Fallback, browser lab sample** (Playwright Chromium, 1440×900, **no CPU or network throttling**, one run each, PerformanceObserver plus Resource Timing). These numbers are indicative only and are **not** comparable to PSI mobile.

| Page | LCP (unthrottled) | CLS | Scripts | JS transferred | All transferred | Requests |
|---|---|---|---|---|---|---|
| Home | ~1.0 s | **0.823** | 79 | ~585 KB | **~43 MB** | 485 |
| Category | ~1.0 s | **0.876** | 84 | ~599 KB | ~6 MB | 519 |
| Product | ~0.5 s | 0.000 | 88 | ~639 KB | ~7 MB | 475 |

**Third-party script hosts seen on home (12):**
- Shopify CDN
- Microsoft Clarity
- Google Tag Manager
- Meta (connect.facebook.net)
- Mailchimp (chimpstatic)
- Searchanise (search)
- Brevo
- ajax.aspnetcdn
- Intuit Mailchimp
- sibautomation

## Where we must do better (our budgets: CLS ≤ 0.1, LCP ≤ 2.5 s mobile p75, Performance ≥ 90)

1. **CLS.** Theirs is about 0.8 on home and listing, roughly 8× our limit. Likely causes: late-loading banners and widgets, the marquee, injected app blocks, and the filter bar.
   Ours:
   - fixed aspect-ratio boxes for every image (2:3 cards);
   - reserved height for the announcement bar and header;
   - skeletons the same size as the content;
   - no injected third-party widgets above the fold.
2. **Third-party JS.** 12 script hosts and about 600 KB of JS. Ours: only GA4 and Pixel, after consent and through `next/script` (D-107, D-109). No chat, popup, marketing or heatmap widgets unless approved.
3. **Page weight.** About 43 MB on home, from many full-size images and two art versions per banner.
   Ours:
   - `next/image` with `sizes`, AVIF/WebP and lazy loading;
   - art direction through one `<picture>` per hero, not two loaded images;
   - home rails lazy below the fold.
4. **Request count.** About 500 per page. Ours: server components and cached data, so fewer client fetches.
5. **Search.** Their server search returned 0 results for a common term; ours needs a reliable index (backend).
