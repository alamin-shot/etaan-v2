import { productEditorHref } from "@/lib/admin/products/editor-values";
import type { MediaItem } from "@/types/api/admin/media";

// The page where a photo is used. Coupons, flash sales and the logo come as "content" too: their
// `id` tells them apart (D-339).
export function mediaUseHref({ type, id }: MediaItem["uses"][number]) {
  if (type === "product") return productEditorHref(id);
  if (type === "category") return `/admin/categories/${id}` as const;
  if (id.startsWith("dsc_")) return `/admin/discounts/${id}` as const;
  if (id.startsWith("fls_"))
    return `/admin/discounts/flash-sales/${id}` as const;
  return id === "store" ? "/admin/settings" : "/admin/content/home";
}
