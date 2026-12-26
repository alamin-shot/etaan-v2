import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DataTable } from "@/components/shared/admin/data-table";
import { FilterBar } from "@/components/shared/admin/list";
import admin from "@/messages/en/admin.json";

const set = vi.fn();
vi.mock("@/hooks/admin/common/use-list-params", () => ({
  useListParams: () => ({
    value: (name: string) => (name === "fit" ? "slim" : ""),
    set,
    clear: vi.fn(),
  }),
}));

const rows = [
  { id: "a", name: "First" },
  { id: "b", name: "Second" },
];

// Plan 24 batch B: the phone version of a table, and "More filters".
describe("cards of a table", () => {
  it("have the same ticks and sorting as the table", () => {
    const onSort = vi.fn();
    const onToggle = vi.fn();
    const onToggleAll = vi.fn();
    render(
      <DataTable
        caption="Orders"
        rows={rows}
        columns={[
          { id: "name", header: "Name", sortable: true, cell: (r) => r.name },
        ]}
        card={(row) => <p>Card {row.name}</p>}
        rowId={(row) => row.id}
        rowName={(row) => row.name}
        t={admin.list}
        sort={{ id: "name", direction: "asc" }}
        onSort={onSort}
        selection={{ selected: new Set(["a"]), onToggle, onToggleAll }}
      />,
    );
    const cards = within(screen.getByRole("region", { name: "Orders" }));
    expect(cards.getAllByRole("listitem")).toHaveLength(2);
    expect(cards.getByText("Card First")).toBeInTheDocument();
    const sort = cards.getByRole("button", { name: "Sort by Name" });
    expect(sort).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(sort);
    expect(onSort).toHaveBeenCalledWith("name");
    fireEvent.click(cards.getByRole("checkbox", { name: "Select Second" }));
    expect(onToggle).toHaveBeenCalledWith("b");
    fireEvent.click(
      cards.getByRole("checkbox", { name: "Select all on this page" }),
    );
    expect(onToggleAll).toHaveBeenCalledWith(["a", "b"]);
  });
});

it("More filters says how many are set and opens them", () => {
  const select = (name: string, label: string) => ({
    kind: "select" as const,
    name,
    label,
    options: [],
  });
  render(
    <FilterBar
      filters={[select("status", "Status")]}
      more={[select("fit", "Fit"), select("season", "Season")]}
      t={admin.list}
    />,
  );
  const button = screen.getByRole("button", { name: "More filters (1)" });
  expect(button).toHaveAttribute("aria-expanded", "false");
  expect(screen.queryByText("Season")).toBeNull();
  fireEvent.click(button);
  expect(screen.getByText("Season")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Clear filters" })).toBeVisible();
});
