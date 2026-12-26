import type { AdminReturn } from "@/types/api/admin/returns";
import type { ReturnStep } from "@/types/admin/returns";
import type { PermissionCode } from "@/types/admin/staff";

const PERMISSION: Partial<Record<ReturnStep, PermissionCode>> = {
  decide: "returns.approve",
};

// What may happen next (BACKEND-ADMIN §6). An exchange whose new item costs something else becomes a
// refund, so "refund" stays possible there too.
export function returnSteps({
  status,
  kind,
  refund,
}: Pick<AdminReturn, "status" | "kind" | "refund">): ReturnStep[] {
  if (status === "open") return ["receive", "cancel"];
  if (status === "received")
    return kind === "exchange" ? ["exchange", "refund"] : ["refund"];
  if (status !== "refunding") return [];
  if (refund?.status === "requested") return ["decide"];
  return refund?.status === "approved" ? ["paid"] : [];
}

export const stepPermission = (step: ReturnStep): PermissionCode =>
  PERMISSION[step] ?? "returns.edit";
