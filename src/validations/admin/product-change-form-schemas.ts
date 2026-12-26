import { z } from "zod";

import {
  CHANGE_DIRECTIONS,
  CHANGE_KINDS,
  CHANGE_LIMITS as MAX,
  CHANGE_UNITS,
} from "@/constants/admin/product-changes";
import { STOCK_LIMITS } from "@/constants/admin/products";
import { PRODUCT_STATUSES } from "@/constants/catalog/product-status";
import type { ProductChangesText } from "@/types/admin/product-changes";

const isWhole = (text: string, min: number, max: number) =>
  /^\d+$/.test(text) && Number(text) >= min && Number(text) <= max;

// Only the fields of the chosen change are checked.
export const createProductChangeSchema = (t: ProductChangesText["errors"]) =>
  z
    .object({
      kind: z.enum(CHANGE_KINDS).or(z.literal("")),
      direction: z.enum(CHANGE_DIRECTIONS),
      unit: z.enum(CHANGE_UNITS),
      percent: z.string().trim(),
      amount: z.number().nullable(),
      season: z.string(),
      limit: z.string().trim(),
      collectionId: z.string(),
      reason: z.string().trim().min(1, t.reason).max(MAX.reason, t.reason),
    })
    .superRefine((v, context) => {
      const need = (isFine: boolean, path: string, message: string) => {
        if (!isFine)
          context.addIssue({ code: "custom", path: [path], message });
      };
      const byPercent = v.unit === "percent";
      const up = v.kind === "price" && v.direction === "up";
      need(v.kind !== "", "kind", t.kind);
      if (v.kind === "sale" || (v.kind === "price" && byPercent))
        need(
          isWhole(v.percent, 1, up ? MAX.up : MAX.down),
          "percent",
          up ? t.percentUp : t.percentDown,
        );
      if (v.kind === "price" && !byPercent)
        need((v.amount ?? 0) > 0, "amount", t.amount);
      if (v.kind === "season") need(v.season !== "", "season", t.season);
      if (v.kind === "lowStock")
        need(isWhole(v.limit, 0, STOCK_LIMITS.thresholdMax), "limit", t.limit);
      if (v.kind === "collection")
        need(v.collectionId !== "", "collectionId", t.collection);
    });

export const createQuickEditSchema = (
  t: ProductChangesText["quick"]["errors"],
) =>
  z
    .object({
      price: z
        .number()
        .nullable()
        .refine((value): boolean => (value ?? 0) > 0, t.price),
      compareAtPrice: z.number().nullable(),
      status: z.enum(PRODUCT_STATUSES),
      categoryId: z.string().min(1),
    })
    .refine(
      (v) => v.compareAtPrice === null || v.compareAtPrice > (v.price ?? 0),
      { path: ["compareAtPrice"], message: t.oldPrice },
    );
