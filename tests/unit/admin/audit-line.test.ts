import { describe, expect, it } from "vitest";

import { auditLine } from "@/lib/admin/audit-line";
import t from "@/messages/en/admin.json";
import type { AuditEntry } from "@/types/api/admin/overview";

const entry: AuditEntry = {
  id: "a1",
  at: "2026-12-21T12:00:00Z",
  actor: { id: "s1", name: "Nadia Rahman", role: "owner" },
  action: "signedIn",
  entity: { type: "session", id: "s1", label: "Nadia Rahman" },
  changes: [],
  ip: null,
  userAgent: null,
};

describe("auditLine", () => {
  it("names the person once when they sign in", () => {
    expect(auditLine(entry, t)).toBe("Nadia Rahman signed in");
  });

  it("names the item for every other action", () => {
    const line = auditLine(
      {
        ...entry,
        action: "created",
        entity: { type: "product", id: "p1", label: "Linen shirt" },
      },
      t,
    );
    expect(line).toMatch(/^Nadia Rahman .+ Linen shirt$/);
  });
});
