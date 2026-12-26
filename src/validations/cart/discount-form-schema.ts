import { z } from "zod";

export const createDiscountCodeSchema = (required: string) =>
  z.object({ code: z.string().trim().min(1, required).max(40, required) });
