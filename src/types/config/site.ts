import type { ShopImage } from "@/types/admin/content";

export type SiteConfig = {
  name: string;
  /** Local form (01…), or null until the shop has one. */
  supportPhone: string | null;
};

/** What customers see of the shop itself. */
export type Brand = {
  name: string;
  /** null: our own, black and white. */
  logo: ShopImage | null;
  /** null: our own icon.png. */
  icon: ShopImage | null;
};
