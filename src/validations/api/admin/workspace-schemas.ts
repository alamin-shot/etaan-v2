import { z } from "zod";

import { WORKSPACE_LIMITS as MAX } from "@/constants/admin/workspace";

const name = z.string().trim().min(1).max(MAX.name);
const favouriteSchema = z.object({
  label: name,
  href: z
    .string()
    .max(MAX.search)
    .regex(/^\/admin(\/|\?|$)[^\s\\]*$/),
});
const viewSchema = z.object({ name, search: z.string().max(MAX.search) });
const viewsSchema = z.record(
  z.string().regex(/^[a-z-]{1,30}$/),
  z.array(viewSchema).max(MAX.views),
);

// GET /admin/me/workspace.
export const workspaceSchema = z.object({
  favourites: z.array(favouriteSchema),
  /** Menu entries that are off. */
  hidden: z.array(z.string()),
  views: viewsSchema,
});

// PUT /admin/me/workspace: only the parts that are sent change; in `views` only the named lists.
export const workspaceChangeSchema = z
  .object({
    favourites: z.array(favouriteSchema).max(MAX.favourites),
    hidden: z.array(z.string().regex(/^[a-zA-Z]{1,30}$/)).max(40),
    views: viewsSchema,
  })
  .partial();
