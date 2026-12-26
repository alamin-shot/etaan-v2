import { z } from "zod";

import { bdPhoneSchema } from "@/validations/api/auth/fields";

const version = z.int().positive();
const id = z.string().min(1).max(120);

// Removing a person's data and joining two records of one person (BACKEND-ADMIN §33), Owner only.
export const eraseSchema = z.object({ version });

export const joinPreviewRequestSchema = z.object({ phone: bdPhoneSchema });
export const joinPreviewSchema = z.object({
  id,
  name: z.string(),
  phone: z.string(),
  orders: z.int().nonnegative(),
  version,
});
export const joinSchema = z.object({
  otherId: id,
  otherVersion: version,
  version,
});
