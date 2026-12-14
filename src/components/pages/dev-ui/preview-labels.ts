import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";
import type { PreviewMoreCopy } from "@/types/components/pages/dev-ui";
import type { Locale } from "@/types/i18n/locale";

// Turns the preview's {n} templates into the label functions the components expect.
export function previewLabels(more: PreviewMoreCopy, locale: Locale) {
  const num = (n: number) => formatNumber(n, locale);
  return {
    page: (n: number) => fill(more.page, { n: num(n) }),
    pageStatus: (n: number, total: number) =>
      fill(more.pageStatus, { n: num(n), total: num(total) }),
    ratingOf: (n: number, max: number) =>
      fill(more.ratingOf, { n: num(n), max: num(max) }),
    stars: (n: number) => fill(more.stars, { n: num(n) }),
    slide: (n: number, total: number) =>
      fill(more.slide, { n: num(n), total: num(total) }),
    image: (n: number) => fill(more.image, { n: num(n) }),
    num,
  };
}
