import { z } from "zod";

import { adminRequest } from "@/lib/admin/http/admin-request";
import type { NoteOwner } from "@/types/components/shared/admin-panel";

const urlOf = ({ kind, id }: NoteOwner, note: string) =>
  `/${kind}/${id}/notes/${note}` as const;

// One's own notes on an order or a customer (BACKEND-ADMIN §22).
export const updateNote = (owner: NoteOwner, note: string, text: string) =>
  adminRequest(
    { method: "PATCH", url: urlOf(owner, note), data: { text } },
    z.undefined(),
  );

export const deleteNote = (owner: NoteOwner, note: string) =>
  adminRequest({ method: "DELETE", url: urlOf(owner, note) }, z.undefined());
