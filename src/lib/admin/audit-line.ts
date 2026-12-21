import { fill } from "@/lib/text/fill";
import type { AuditEntry } from "@/types/api/admin/overview";
import type { AdminMessages } from "@/types/forms/admin";

// "Nadia changed the stock of Linen shirt". Signing in or out has no item, only the person.
export function auditLine(entry: AuditEntry, t: AdminMessages) {
  const self = entry.action === "signedIn" || entry.action === "signedOut";
  return fill(t.overview.activityLine, {
    name: entry.actor.name,
    action: t.overview.activityAction[entry.action],
    entity: self ? "" : entry.entity.label,
  }).trim();
}
