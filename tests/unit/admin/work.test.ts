import { describe, expect, it } from "vitest";

import { permissionsForRole } from "@/lib/admin/permissions-for-role";
import { hasOnlyKnownFields } from "@/lib/admin/messages/message-fields";
import { roleAreas } from "@/lib/admin/roles/role-areas";
import { roleName } from "@/lib/admin/roles/role-name";
import { tickPermission } from "@/lib/admin/roles/tick-permission";
import { isLate } from "@/lib/admin/tasks/is-late";
import { whatsappTextHref } from "@/lib/phone/phone-links";
import admin from "@/messages/en/admin.json";
import t from "@/messages/en/admin-roles.json";

const rights = roleAreas(t).flatMap((area) => area.rights);

describe("roles (plan 26 E)", () => {
  it("doing something needs seeing it; without seeing nothing is left", () => {
    const one = tickPermission(["orders.view"], "returns.edit");
    expect(one).toEqual(["orders.view", "returns.view", "returns.edit"]);
    expect(tickPermission(one, "returns.edit")).toEqual([
      "orders.view",
      "returns.view",
    ]);
    expect(tickPermission(one, "returns.view")).toEqual(["orders.view"]);
  });

  it("never offers staff accounts or removing a customer", () => {
    const codes = rights.map(({ value }) => value);
    expect(codes.some((code) => code.startsWith("staff."))).toBe(false);
    expect(codes).not.toContain("customers.delete");
    expect(permissionsForRole("admin")).not.toContain("customers.delete");
    expect(new Set(codes).size).toBe(codes.length);
  });

  it("every right has words", () => {
    for (const { label } of [...rights, ...roleAreas(t)])
      expect(label).not.toMatch(/\./);
  });

  it("own roles keep their own name", () => {
    expect(roleName({ role: "support" }, admin.roles)).toBe(
      admin.roles.support,
    );
    expect(roleName({ role: "r1", roleName: "Packing" }, admin.roles)).toBe(
      "Packing",
    );
    expect(roleName({ role: "r1" }, admin.roles)).toBe("r1");
  });
});

describe("tasks and messages (plan 26 E)", () => {
  it("late: open and past its time", () => {
    const dueAt = "2026-12-01T10:00:00+06:00";
    const now = Date.parse("2026-12-02T10:00:00+06:00");
    expect(isLate({ dueAt, doneAt: null }, now)).toBe(true);
    expect(isLate({ dueAt, doneAt: dueAt }, now)).toBe(false);
    expect(isLate({ dueAt: null, doneAt: null }, now)).toBe(false);
  });

  it("a template only fills in what it can", () => {
    expect(hasOnlyKnownFields("Hi {name}, {number}")).toBe(true);
    expect(hasOnlyKnownFields("Hi {nmae}")).toBe(false);
    expect(hasOnlyKnownFields("Hi {}")).toBe(false);
  });

  it("the text is safe inside the link", () => {
    expect(whatsappTextHref("+8801711000001", "50% & more?")).toBe(
      "https://wa.me/8801711000001?text=50%25%20%26%20more%3F",
    );
  });
});
