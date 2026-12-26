import { describe, expect, it } from "vitest";

import { ADMIN_NAV } from "@/config/admin/nav";
import {
  ADMIN_ACTIONS,
  ADMIN_MODULES,
  EXTRA_PERMISSIONS,
} from "@/constants/admin/permissions";
import { STAFF_ROLES } from "@/constants/admin/roles";
import { permissionsForRole } from "@/lib/admin/permissions-for-role";

const has = (role: (typeof STAFF_ROLES)[number], code: string) =>
  permissionsForRole(role).includes(code as never);

// Part 7 §7 + §18.3 (D-149, D-231): spot checks of every role, read as a table.
const TABLE: [(typeof STAFF_ROLES)[number], string, boolean][] = [
  ["owner", "staff.delete", true],
  ["owner", "settings.edit", true],
  ["admin", "staff.view", false],
  ["admin", "settings.edit", true],
  ["admin", "orders.approve", true],
  ["catalogManager", "products.delete", true],
  ["catalogManager", "orders.edit", false],
  ["orderManager", "orders.approve", true],
  ["orderManager", "products.edit", false],
  ["support", "orders.notes", true],
  ["support", "orders.edit", false],
  ["admin", "orders.settle", true],
  ["admin", "orders.cancel", true],
  ["orderManager", "returns.edit", true],
  ["orderManager", "returns.approve", false],
  ["admin", "returns.approve", true],
  ["admin", "customers.block", true],
  ["support", "customers.block", false],
  ["orderManager", "orders.settle", false],
  ["orderManager", "orders.cancel", false],
  ["orderManager", "orders.notes", true],
  ["viewer", "orders.notes", false],
  ["support", "customers.edit", true],
  ["contentEditor", "content.delete", true],
  ["contentEditor", "orders.view", false],
  ["orderManager", "orders.create", true],
  ["support", "orders.create", true],
  ["viewer", "orders.create", false],
  ["orderManager", "orders.discount", false],
  ["admin", "orders.discount", true],
  ["orderManager", "billing.create", true],
  ["orderManager", "billing.settle", false],
  ["orderManager", "purchases.view", false],
  ["catalogManager", "products.cost", false],
  ["admin", "products.cost", true],
  ["admin", "expenses.view", true],
  ["support", "expenses.view", false],
  ["viewer", "orders.view", true],
  ["viewer", "products.edit", false],
  ["viewer", "audit.view", false],
];

describe("staff roles and permissions (Part 7 §7)", () => {
  it.each(TABLE)("%s · %s → %s", (role, code, expected) => {
    expect(has(role, code)).toBe(expected);
  });

  it("Owner has every code; only the Owner may see staff", () => {
    const all = ADMIN_MODULES.length * Object.keys(ADMIN_ACTIONS).length;
    const every = all + EXTRA_PERMISSIONS.length;
    expect(permissionsForRole("owner")).toHaveLength(every);
    for (const role of STAFF_ROLES.filter((r) => r !== "owner")) {
      expect(has(role, "staff.view")).toBe(false);
    }
  });

  it("every role may open the overview, and every nav item has a real code", () => {
    for (const role of STAFF_ROLES)
      expect(has(role, "overview.view")).toBe(true);
    for (const item of ADMIN_NAV)
      expect(permissionsForRole("owner")).toContain(item.permission);
  });

  it("Viewer can only view", () => {
    expect(
      permissionsForRole("viewer").every((code) => code.endsWith(".view")),
    ).toBe(true);
  });
});
