import { toFormImage, toImage } from "@/lib/admin/content/form-image";
import { toSitePath } from "@/lib/content/to-site-path";
import type { Discount, FlashSale } from "@/types/api/admin/discounts";
import type {
  BannerFormValues,
  DiscountFormValues,
  ScopeFormValues,
} from "@/types/forms/admin-discount";

/** `categories`: the ids of every category staff can choose. */
export const toScopeForm = (
  scope: Discount["scope"],
  categories: readonly string[],
): ScopeFormValues => ({
  type: scope?.type ?? "all",
  products:
    scope?.type === "products"
      ? scope.ids.map((productId) => ({
          productId,
          name:
            scope.products?.find((one) => one.productId === productId)?.name ??
            productId,
        }))
      : [],
  categories: categories.map((id) => ({
    id,
    chosen: scope?.type === "categories" && scope.ids.includes(id),
  })),
});

// Free delivery is always for the whole shop (plan 27 §2).
export function toScopeWrite({
  scope,
  kind,
}: Pick<DiscountFormValues, "scope" | "kind">) {
  if (!scope) return undefined;
  if (kind === "free_delivery" || scope.type === "all")
    return { type: "all" as const, ids: [] };
  const { type } = scope;
  return type === "products"
    ? { type, ids: scope.products.map(({ productId }) => productId) }
    : {
        type,
        ids: scope.categories
          .filter(({ chosen }) => chosen)
          .map(({ id }) => id),
      };
}

export const toBannerForm = (
  banner: Discount["banner"] | FlashSale["banner"],
): BannerFormValues => ({
  desktopImage: banner ? toFormImage(banner.desktopImage) : null,
  mobileImage: banner ? toFormImage(banner.mobileImage) : null,
  href: banner && "href" in banner ? banner.href : "",
});

// undefined: the backend doesn't have pictures yet; null: no picture.
export function toPicturesWrite(banner: BannerFormValues | null | undefined) {
  if (!banner) return undefined;
  const { desktopImage, mobileImage } = banner;
  return desktopImage && mobileImage
    ? { desktopImage: toImage(desktopImage), mobileImage: toImage(mobileImage) }
    : null;
}

export function toCodeBannerWrite(banner: DiscountFormValues["banner"]) {
  const pictures = toPicturesWrite(banner);
  if (!pictures || !banner) return pictures ? null : pictures;
  return { ...pictures, href: toSitePath(banner.href) };
}
