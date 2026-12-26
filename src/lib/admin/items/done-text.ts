import { fill } from "@/lib/text/fill";
import type { ItemAction, ItemChange, ItemsText } from "@/types/admin/items";

// "Linen shirt is in the bin." for one, "3 are in the bin." for more.
export function doneText(
  action: ItemAction,
  done: ItemChange["done"],
  t: ItemsText,
) {
  const [first] = done;
  return done.length === 1 && first
    ? fill(t.done[action], { name: first.name })
    : fill(t.doneMany[action], { count: String(done.length) });
}
