import type { MouseEventHandler, ReactNode } from "react";

import type { Availability, ProductDetail } from "@/types/api/catalog";
import type { LightboxImage } from "@/types/components/ui/lightbox";
import type { ProductDetailApi } from "@/types/hooks/product";
import type { Locale } from "@/types/i18n/locale";
import type { Messages } from "@/types/i18n/messages";
import type { ProductDrawerId } from "@/types/store/ui";

export type ProductViewProps = { slug: string; locale: Locale };

export type ProductSectionProps = { product: ProductDetail; locale: Locale };

export type DeliveryInfoProps = { locale: Locale };

export type ProductGalleryProps = {
  colours: ProductDetail["colours"];
  label: string;
  locale: Locale;
  /** `slide` is a template with {n} and {total}. */
  labels: Record<
    | "previous"
    | "next"
    | "slide"
    | "close"
    | "fullScreen"
    | "zoomIn"
    | "zoomOut",
    string
  >;
};

export type ProductGalleryViewProps = ProductGalleryProps & { colour?: string };

export type GalleryPhotoProps = {
  image: LightboxImage;
  first: boolean;
  openLabel: string;
  onOpen: MouseEventHandler<HTMLElement>;
};

// What the buy box needs of the product, and nothing more (it is sent to the browser).
export type PurchaseData = Pick<ProductDetail, "colours" | "sizes" | "skus"> & {
  availability: Availability;
};

export type PurchaseLabels = Pick<
  Messages["product"],
  | "colour"
  | "selectSize"
  | "sizeGuide"
  | "addToBag"
  | "soldOut"
  | "sizeSoldOut"
  | "lowStock"
  | "priceUnavailable"
> & { price: { current: string; original: string } };

export type PurchasePanelProps = {
  data: PurchaseData;
  locale: Locale;
  labels: PurchaseLabels;
};

export type PurchasePanelViewProps = PurchasePanelProps & {
  detail: ProductDetailApi;
};

export type DrawerTriggerProps = {
  drawer: ProductDrawerId;
  children: ReactNode;
  className?: string;
};

export type InfoDrawerProps = {
  drawer: ProductDrawerId;
  title: string;
  closeLabel: string;
  wide?: boolean;
  children: ReactNode;
};

export type InfoListProps = { title: string; items: readonly string[] };
