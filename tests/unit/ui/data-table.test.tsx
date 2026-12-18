import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DataTable } from "@/components/shared/admin/data-table";
import admin from "@/messages/en/admin.json";

const t = admin.list;
const rows = [
  { id: "p1", name: "Pocket tee", price: 990 },
  { id: "p2", name: "Striped tee", price: 1290 },
];
const columns = [
  {
    id: "name",
    header: "Name",
    sortable: true,
    cell: (r: (typeof rows)[number]) => r.name,
  },
  {
    id: "price",
    header: "Price",
    align: "end" as const,
    cell: (r: (typeof rows)[number]) => r.price,
  },
];

function renderTable(selected: string[] = [], list = rows) {
  const onSort = vi.fn();
  const onToggle = vi.fn();
  const onToggleAll = vi.fn();
  render(
    <DataTable
      caption="Products"
      rows={list}
      columns={columns}
      rowId={(r) => r.id}
      rowName={(r) => r.name}
      t={t}
      sort={{ id: "name", direction: "asc" }}
      onSort={onSort}
      selection={{ selected: new Set(selected), onToggle, onToggleAll }}
    />,
  );
  return { onSort, onToggle, onToggleAll };
}

// A2 batch 2: the shared admin table (plan 07 §4).
describe("DataTable", () => {
  it("names the table, marks the sorted column and reports sort clicks", () => {
    const { onSort } = renderTable();
    const table = screen.getByRole("table", { name: "Products" });
    expect(
      within(table).getByRole("columnheader", { name: /Name/ }),
    ).toHaveAttribute("aria-sort", "ascending");
    fireEvent.click(screen.getByRole("button", { name: "Sort by Name" }));
    expect(onSort).toHaveBeenCalledWith("name");
    expect(screen.queryByRole("button", { name: "Sort by Price" })).toBeNull();
    expect(screen.getAllByRole("row")).toHaveLength(3);
  });

  it("ticks one row or the whole page", () => {
    const { onToggle, onToggleAll } = renderTable(["p1"]);
    const one = screen.getByRole("checkbox", { name: "Select Pocket tee" });
    expect(one).toBeChecked();
    expect(
      screen.getByRole("checkbox", { name: "Select all on this page" }),
    ).not.toBeChecked();
    fireEvent.click(
      screen.getByRole("checkbox", { name: "Select Striped tee" }),
    );
    expect(onToggle).toHaveBeenCalledWith("p2");
    fireEvent.click(
      screen.getByRole("checkbox", { name: "Select all on this page" }),
    );
    expect(onToggleAll).toHaveBeenCalledWith(["p1", "p2"]);
  });

  it("says so when nothing matches", () => {
    renderTable([], []);
    expect(screen.getByText(t.noResults)).toBeInTheDocument();
    expect(
      screen.getByRole("checkbox", { name: "Select all on this page" }),
    ).toBeDisabled();
  });
});
