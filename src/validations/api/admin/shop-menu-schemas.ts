import { z } from "zod";

import { MENU_LIMITS as MAX, MENU_PARTS } from "@/constants/admin/shop-menu";
import { pathSchema } from "@/validations/api/common-schemas";

const label = z.string().trim().min(1).max(MAX.label);
const link = z.object({ label, href: pathSchema, hidden: z.boolean() });

const fields = {
  label,
  /** Links in front of the columns; Juniors uses them for its age groups. */
  top: z.array(link).max(MAX.top),
  columns: z
    .array(
      z.object({
        title: label,
        hidden: z.boolean(),
        links: z.array(link).max(MAX.links),
      }),
    )
    .max(MAX.columns),
  /** Shown in the sale colour under the columns. */
  sale: z.array(link).max(MAX.sale),
};

// One part of the menu (BACKEND-ADMIN §25); the footer has two columns and nothing else.
export const menuPartSchema = z.object({
  id: z.enum(MENU_PARTS),
  version: z.int().positive(),
  /** There is a version to go back to. */
  hasPrevious: z.boolean(),
  ...fields,
});
export const menuSchema = z.object({ parts: z.array(menuPartSchema) });
export const menuWriteSchema = z.object({
  version: z.int().positive(),
  ...fields,
});
export const menuBackSchema = z.object({ version: z.int().positive() });
