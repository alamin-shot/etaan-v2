import { OverviewList } from "./OverviewList";
import { productsHref } from "@/lib/admin/products/products-href";
import { fill } from "@/lib/text/fill";
import type { OverviewSectionProps } from "@/types/components/pages/admin-overview";

// Which sizes sold most in the period (plan 25 N): what to buy more of.
export function BestSizes({ overview, t }: OverviewSectionProps) {
  const sizes = overview.bestSizes;
  if (!sizes) return null;
  const most = Math.max(1, ...sizes.map(({ sold }) => sold));
  return (
    <OverviewList
      id="best-sizes"
      ranked
      heading={t.overview.sizesHeading}
      empty={t.overview.emptyData}
      items={sizes.map(({ size, sold }) => ({
        id: size,
        name: size,
        href: productsHref({}),
        detail: fill(t.overview.soldCount, { count: sold }),
        percent: (sold / most) * 100,
        tone: "accent",
      }))}
    />
  );
}
