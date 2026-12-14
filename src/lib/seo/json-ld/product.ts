import { absoluteUrl } from "./absolute-url";
import { siteConfig } from "@/config/site/site";
import type { Availability, ProductDetail } from "@/types/api/catalog";
import type { Locale } from "@/types/i18n/locale";
import type { JsonLdThing } from "@/types/seo/json-ld";

const POISHA_PER_TAKA = 100;

// Product + Offer (D-040): the lowest price a shopper can buy right now. No ratings until real
// reviews exist. Without price data there is no offer at all, never a guessed one.
export function productJsonLd(
  product: ProductDetail,
  availability: Availability,
  locale: Locale,
): JsonLdThing {
  const buyable = availability.filter((item) => item.stock.status !== "out");
  const prices = (buyable.length > 0 ? buyable : availability).map(
    (item) => item.price.amount,
  );
  const url = absoluteUrl(`/${locale}/p/${product.slug}`);
  return {
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    url,
    image: product.colours.flatMap((colour) =>
      colour.images.map((image) => absoluteUrl(image.src)),
    ),
    color: product.colours.map((colour) => colour.name).join(", "),
    brand: { "@type": "Brand", name: siteConfig.name },
    ...(prices.length > 0 && {
      offers: {
        "@type": "Offer",
        url,
        price: (Math.min(...prices) / POISHA_PER_TAKA).toFixed(2),
        priceCurrency: "BDT",
        itemCondition: "https://schema.org/NewCondition",
        availability: `https://schema.org/${buyable.length > 0 ? "InStock" : "OutOfStock"}`,
      },
    }),
  };
}
