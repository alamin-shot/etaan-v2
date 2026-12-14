import { z } from "zod";

// Building blocks shared by every contract schema (API-CONTRACTS "Conventions").

// Integer poisha, always with the currency (D-029, §18.3).
export const moneySchema = z.object({
  amount: z.int().nonnegative(),
  currency: z.literal("BDT"),
});

// Locale-less site path ("/c/men/shirts"); the UI adds "/en" or "/bn".
export const pathSchema = z.templateLiteral(["/", z.string()]);

// Local (/mock/...) or allow-listed remote image with its intrinsic size (§5.2).
export const imageSchema = z.object({
  src: z.string().min(1),
  alt: z.string(),
  width: z.int().positive(),
  height: z.int().positive(),
});

export const paginationSchema = z.object({
  page: z.int().positive(),
  pageSize: z.int().positive(),
  total: z.int().nonnegative(),
  totalPages: z.int().nonnegative(),
});

export const linkSchema = z.object({ label: z.string(), href: pathSchema });

export const isoDateTimeSchema = z.iso.datetime({ offset: true });
