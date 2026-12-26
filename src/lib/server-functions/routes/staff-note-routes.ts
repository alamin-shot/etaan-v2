import "server-only";

import { z } from "zod";

import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import { orderNoteRequestSchema } from "@/validations/api/admin/order-change-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

const NOTES = [
  { pattern: "/orders/:id/notes/:note", permission: "orders.notes" },
  { pattern: "/customers/:id/notes/:note", permission: "customers.edit" },
] as const;

// Correct or delete one's own note (BACKEND-ADMIN §22); the backend refuses somebody else's.
export const STAFF_NOTE_ROUTES: readonly ServerRoute[] = NOTES.flatMap(
  (note) => [
    moduleWrite({
      ...note,
      module: "listTools",
      method: "PATCH",
      body: orderNoteRequestSchema,
      result: z.undefined(),
    }),
    moduleWrite({
      ...note,
      module: "listTools",
      method: "DELETE",
      result: z.undefined(),
    }),
  ],
);
