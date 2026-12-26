import { MAX_PRINT_IDS } from "@/constants/admin/orders";
import { orderIdSchema } from "@/validations/api/orders/order-schemas";

// ?ids=a,b,c → known-looking ids, each once, at most one list page of them.
export function parsePrintIds(value: string | string[] | undefined) {
  const text = (Array.isArray(value) ? value[0] : value) ?? "";
  const ids = text
    .split(",")
    .filter((id) => orderIdSchema.safeParse(id).success);
  return [...new Set(ids)].slice(0, MAX_PRINT_IDS);
}
