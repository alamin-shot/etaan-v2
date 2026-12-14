import { z } from "zod";

// URL query values arrive as a string, repeated keys as string[] (API-CONTRACTS "Conventions").
const asArray = (value: unknown) =>
  value === undefined ? [] : Array.isArray(value) ? value : [value];

export const codeListSchema = z.preprocess(
  asArray,
  z.array(z.string().min(1).max(40)).max(20),
);

export const pageNumberSchema = z.coerce.number().int().min(1).max(1000);

// Price filters are integer poisha like every amount (D-029).
export const poishaFilterSchema = z.coerce.number().int().min(0).optional();

export const booleanFlagSchema = z
  .enum(["true", "false"])
  .transform((value) => value === "true")
  .optional();
