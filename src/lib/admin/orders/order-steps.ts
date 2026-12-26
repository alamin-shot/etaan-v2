import type { AdminOrder } from "@/types/api/admin/orders";
import type { StepLineItem } from "@/types/components/shared/admin-steps";
import type { DeliveryStatus } from "@/types/orders/status";

const PATH = ["placed", "confirmed", "packed", "shipped", "delivered"] as const;

// The order's way as a step line: the normal five steps, or, when it left that way (failed,
// returned, cancelled), the steps it took and where it ended up.
export function orderSteps(
  { timeline, status }: Pick<AdminOrder, "timeline" | "status">,
  label: Record<DeliveryStatus, string>,
  when: (iso: string) => string,
): StepLineItem[] {
  const now = status.delivery;
  const times = new Map(timeline.map((step) => [step.status, step.at]));
  const step = (id: DeliveryStatus, state: StepLineItem["state"]) => {
    const at = state === "todo" ? undefined : times.get(id);
    const note = at ? when(at) : undefined;
    return { id, label: label[id], note, state, now: id === now };
  };
  const reached = PATH.findIndex((id) => id === now);
  if (reached < 0) {
    const taken = PATH.filter((id) => id !== "delivered" && times.has(id));
    return [...taken.map((id) => step(id, "done")), step(now, "problem")];
  }
  return PATH.map((id, index) => {
    if (index > reached) return step(id, "todo");
    const last = index === reached && now !== "delivered";
    return step(id, last ? "current" : "done");
  });
}
