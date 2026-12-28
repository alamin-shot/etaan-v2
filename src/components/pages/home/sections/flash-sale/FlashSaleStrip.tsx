import { FlashSaleCountdown } from "./FlashSaleCountdown";
import { HeroBanner } from "@/components/shared/content-sections/hero-banner";
import { ProductRail } from "@/components/shared/product-rail";
import { productCardLabels } from "@/lib/catalog/product-card-labels";
import { railQuery } from "@/lib/catalog/rail-query";
import { formatDateTime } from "@/lib/date/format-date-time";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";
import { listProductsCached } from "@/services/catalog/list-products-cached";
import { getActiveFlashSalesCached } from "@/services/content/get-active-flash-sales-cached";

const RAIL_SIZE = 12;

// The running flash sale (D-034, D-219): an inverted band with the countdown, then its products.
// Static HTML; only the countdown is a client leaf. No running sale = nothing is rendered.
export async function FlashSaleStrip() {
  const sales = await getActiveFlashSalesCached();
  const sale = sales.ok ? sales.data[0] : undefined;
  if (!sale) return null;
  const query = railQuery({ sort: "best_selling", pageSize: RAIL_SIZE });
  const [products, t] = await Promise.all([
    listProductsCached({ ...query, flashSale: sale.id }),
    getDictionary("catalog"),
  ]);
  if (!products.ok || products.data.length === 0) return null;
  return (
    <section data-flash-sale="" className="flex flex-col gap-6">
      {sale.banner ? (
        <HeroBanner
          section={{ type: "promoBanner", href: sale.href, ...sale.banner }}
          priority={false}
        />
      ) : null}
      <div className="flex flex-col gap-4 bg-bg-inverse px-gutter py-6 text-fg-inverse md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-bold caps">{sale.title}</h2>
          <p className="text-sm">
            <time dateTime={sale.endsAt}>
              {fill(t.flashEnds, { date: formatDateTime(sale.endsAt) })}
            </time>
          </p>
        </div>
        <FlashSaleCountdown
          endsAt={sale.endsAt}
          labels={{
            days: t.days,
            hours: t.hours,
            minutes: t.minutes,
            seconds: t.seconds,
            ended: t.flashEnded,
          }}
        />
      </div>
      <div className="px-gutter">
        <ProductRail
          title={t.badgeFlashSale}
          hideTitle
          products={products.data}
          labels={productCardLabels(t)}
          carouselLabels={{
            previous: t.previous,
            next: t.next,
            slide: t.slide,
          }}
          viewAll={{ href: sale.href, label: t.flashShop }}
          headingLevel={3}
        />
      </div>
    </section>
  );
}
