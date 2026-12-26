import { problemText } from "@/lib/admin/problem-text";
import { fill } from "@/lib/text/fill";
import type { OrderBulkResult } from "@/types/api/admin/order-desk";
import type { OrderDeskText } from "@/types/forms/admin-order-desk";
import type { BulkNotice } from "@/types/hooks/admin-products";

// "Orders changed: 3. Not changed: ET-1 (This step is not possible now)."
export function bulkResult(
  { done, failed }: OrderBulkResult,
  { bulk, problems }: Pick<OrderDeskText, "bulk" | "problems">,
): BulkNotice {
  const count = fill(bulk.done, { count: done.length });
  if (!failed.length) return { kind: "done", text: count };
  const list = failed
    .map(({ number, code }) =>
      fill(bulk.reason, {
        number,
        text: problemText({ code }, problems, bulk.problem).replace(/\.$/, ""),
      }),
    )
    .join(", ");
  return { kind: "error", text: `${count} ${fill(bulk.failed, { list })}` };
}
