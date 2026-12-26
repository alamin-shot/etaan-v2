import { adminRequest } from "@/lib/admin/http/admin-request";
import type { ChoiceAdd, ChoiceListWrite, ListKind } from "@/types/admin/lists";
import {
  choiceAddedSchema,
  choiceListSchema,
} from "@/validations/api/admin/choice-list-schemas";

// The shop's own lists (BACKEND-ADMIN §24): /lists only.
export const saveList = (kind: ListKind, data: ChoiceListWrite) =>
  adminRequest(
    { method: "PUT", url: `/lists/${kind}`, data },
    choiceListSchema,
  );

/** One new entry at the end, from inside a form. */
export const addChoice = (
  kind: ListKind,
  data: ChoiceAdd,
  idempotencyKey: string,
) =>
  adminRequest(
    { method: "POST", url: `/lists/${kind}`, data, idempotencyKey },
    choiceAddedSchema,
  );
