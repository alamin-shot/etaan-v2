import type { AdminOrder } from "@/types/api/admin/orders";

// Oldest first: the next one placed after this order, else the oldest that waits.
export function nextToConfirm<T extends Pick<AdminOrder, "id" | "placedAt">>(
  waiting: readonly T[],
  { id, placedAt }: Pick<AdminOrder, "id" | "placedAt">,
) {
  const others = waiting
    .filter((one) => one.id !== id)
    .toSorted((a, b) => Date.parse(a.placedAt) - Date.parse(b.placedAt));
  const later = others.find(
    (one) => Date.parse(one.placedAt) > Date.parse(placedAt),
  );
  return later ?? others[0] ?? null;
}
