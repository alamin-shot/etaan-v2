import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import {
  BulkActionBar,
  ListSummary,
  StatusBadge,
} from "@/components/shared/admin/list";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import admin from "@/messages/en/admin.json";

// A2 batch 2: shared admin list blocks (plan 07 §4).
describe("admin list blocks", () => {
  it("the bulk bar shows only with ticked rows, with the count and its actions", () => {
    const onSelect = vi.fn();
    const onClear = vi.fn();
    const actions = [{ id: "archive", label: "Archive", onSelect }];
    const { rerender } = render(
      <BulkActionBar
        count={0}
        actions={actions}
        onClear={onClear}
        t={admin.list}
      />,
    );
    expect(screen.queryByRole("region", { name: "Bulk actions" })).toBeNull();
    rerender(
      <BulkActionBar
        count={3}
        actions={actions}
        onClear={onClear}
        t={admin.list}
      />,
    );
    expect(screen.getByRole("status")).toHaveTextContent("3 selected");
    fireEvent.click(screen.getByRole("button", { name: "Archive" }));
    fireEvent.click(screen.getByRole("button", { name: "Clear selection" }));
    expect(onSelect).toHaveBeenCalledOnce();
    expect(onClear).toHaveBeenCalledOnce();
  });

  it("summary and status badge", () => {
    render(<ListSummary page={2} pageSize={50} total={1284} t={admin.list} />);
    expect(screen.getByRole("status")).toHaveTextContent(
      "Showing 51–100 of 1,284",
    );
    render(
      <StatusBadge status="archived" label={admin.productStatus.archived} />,
    );
    expect(screen.getByText("Archived")).toBeInTheDocument();
  });

  it("the confirm button waits for the typed word", () => {
    const onConfirm = vi.fn();
    render(
      <ConfirmDialog
        open
        title="Delete product?"
        message="This cannot be undone."
        confirmLabel="Delete"
        closeLabel="Close"
        onConfirm={onConfirm}
        onCancel={vi.fn()}
        t={admin.confirm}
        requireText="DELETE"
      />,
    );
    const confirm = screen.getByRole("button", { name: "Delete" });
    expect(confirm).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Type DELETE to confirm"), {
      target: { value: "DELETE" },
    });
    expect(confirm).toBeEnabled();
    fireEvent.click(confirm);
    expect(onConfirm).toHaveBeenCalledOnce();
  });
});
