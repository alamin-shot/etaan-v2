import { z } from "zod";

// Pieces every admin list contract shares. An empty URL param means "no filter".
export const emptyIsUnset = <T extends z.ZodType>(schema: T) =>
  z.preprocess(
    (value) => (value === "" ? undefined : value),
    schema.optional(),
  );

// { items, page, pageSize, total } (BACKEND-ADMIN §2).
export const listOf = <T extends z.ZodType>(row: T) =>
  z.object({
    items: z.array(row),
    page: z.int().positive(),
    pageSize: z.int().positive(),
    total: z.int().nonnegative(),
  });
