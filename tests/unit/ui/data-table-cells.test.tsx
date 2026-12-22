import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { DataTable } from "@/components/shared/admin/data-table";
import admin from "@/messages/en/admin.json";

const rows = [{ id: "p1", name: "Pocket tee" }];
// New column functions on every render, as the products table makes them.
const table = (label: string) => (
  <DataTable
    caption="Products"
    rows={rows}
    columns={[
      {
        id: "more",
        header: "Actions",
        cell: (row) => <button type="button">{`${label} ${row.name}`}</button>,
      },
    ]}
    rowId={(row) => row.id}
    rowName={(row) => row.name}
    t={admin.list}
  />
);

// D-277: a rebuilt cell loses the focus, and a menu attached to its button opens in the corner.
it("keeps the same cell elements, and the focus, when the table renders again", () => {
  const { rerender } = render(table("More for"));
  const button = screen.getByRole("button", { name: "More for Pocket tee" });
  button.focus();
  rerender(table("Open for"));
  expect(screen.getByRole("button", { name: "Open for Pocket tee" })).toBe(
    button,
  );
  expect(button).toHaveFocus();
});
