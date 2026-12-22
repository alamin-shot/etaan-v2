import { z } from "zod";

// What a Server Function accepts (D-297). Anyone can send it, so it is checked like any request;
// each handler then checks the body with its own schema.
export const serverCallSchema = z.object({
  method: z.enum(["GET", "POST", "PUT", "PATCH", "DELETE"]),
  url: z
    .string()
    .max(4_000)
    .regex(/^\/(?!\/)[^\s\\#]*$/),
  // JSON text, or the bytes of a photo.
  body: z.union([z.string(), z.instanceof(Blob)]).optional(),
  requestId: z.string().max(64).optional(),
  idempotencyKey: z
    .string()
    .regex(/^[\x21-\x7e]{1,200}$/)
    .optional(),
});
