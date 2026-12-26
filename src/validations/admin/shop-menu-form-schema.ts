import { z } from "zod";

import { MENU_LIMITS as MAX } from "@/constants/admin/shop-menu";
import type { ShopMenuText } from "@/types/admin/shop-menu";

// One part of the shop's menu as a form.
export const createMenuFormSchema = (t: ShopMenuText["errors"]) => {
  const label = z.string().trim().min(1, t.label).max(MAX.label, t.label);
  const links = (max: number) =>
    z
      .array(
        z.object({
          label,
          href: z
            .string()
            .trim()
            .regex(/^\/(?!\/)\S*$/, t.href),
          shown: z.boolean(),
        }),
      )
      .max(max);
  return z.object({
    label,
    top: links(MAX.top),
    columns: z
      .array(
        z.object({
          title: label,
          shown: z.boolean(),
          links: links(MAX.links).min(1, t.links),
        }),
      )
      .max(MAX.columns),
    sale: links(MAX.sale),
  });
};
