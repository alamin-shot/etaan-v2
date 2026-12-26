import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SegmentedControl } from "@/components/ui/segmented";
import { ADMIN_NAV } from "@/config/admin/nav";
import { adminBreadcrumb } from "@/lib/admin/admin-breadcrumb";
import { cn } from "@/lib/cn";
import { initials } from "@/lib/text/initials";
import t from "@/messages/en/admin.json";

describe("adminBreadcrumb (plan 20)", () => {
  it.each([
    ["/admin", [{ label: "Overview" }]],
    ["/admin/products", [{ label: "Products" }]],
    [
      "/admin/products/new",
      [
        { label: "Products", href: "/admin/products" },
        { label: "New product" },
      ],
    ],
    [
      "/admin/categories/men/shirts",
      [
        { label: "Categories", href: "/admin/categories" },
        { label: "Edit category" },
      ],
    ],
    ["/admin/staff/roles", [{ label: "Roles and permissions" }]],
    [
      "/admin/staff/roles/support",
      [
        { label: "Roles and permissions", href: "/admin/staff/roles" },
        { label: "Role" },
      ],
    ],
    ["/admin/403", []],
  ])("%s", (path, trail) => {
    expect(adminBreadcrumb(path, ADMIN_NAV, t)).toEqual(trail);
  });
});

describe("initials", () => {
  it.each([
    ["Rahim Uddin Khan", "RK"],
    ["brand", "B"],
    ["  Élodie  ", "É"],
    ["", ""],
  ])("%s → %s", (name, letters) => expect(initials(name)).toBe(letters));
});

describe("SegmentedControl", () => {
  it("marks the active choice, names icon buttons and reports a new one", () => {
    const onChange = vi.fn();
    render(
      <SegmentedControl
        label="Theme"
        iconsOnly
        value="dark"
        onChange={onChange}
        options={[
          { value: "light", label: "Light" },
          { value: "dark", label: "Dark" },
        ]}
      />,
    );
    expect(screen.getByRole("group", { name: "Theme" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Dark" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    fireEvent.click(screen.getByRole("button", { name: "Light" }));
    expect(onChange).toHaveBeenCalledWith("light");
  });
});

it("cn: a later radius class replaces our own radius names", () => {
  expect(cn("rounded-control", "rounded-full")).toBe("rounded-full");
});
