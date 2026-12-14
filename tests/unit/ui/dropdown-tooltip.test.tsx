import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Dropdown } from "@/components/ui/dropdown";
import { Tooltip } from "@/components/ui/tooltip";

describe("Dropdown", () => {
  it("focuses the first item, moves with arrows, and reports the choice", () => {
    const onSelect = vi.fn();
    const items = [
      { id: "orders", label: "Orders" },
      { id: "logout", label: "Sign out" },
    ];
    render(<Dropdown label="Account" items={items} onSelect={onSelect} />);
    const trigger = screen.getByRole("button", { name: "Account" });
    fireEvent.click(trigger);
    expect(screen.getByRole("menuitem", { name: "Orders" })).toHaveFocus();
    fireEvent.keyDown(document.activeElement ?? trigger, { key: "ArrowDown" });
    expect(screen.getByRole("menuitem", { name: "Sign out" })).toHaveFocus();
    fireEvent.click(screen.getByRole("menuitem", { name: "Sign out" }));
    expect(onSelect).toHaveBeenCalledWith("logout");
    expect(trigger).toHaveFocus();
  });
});

describe("Tooltip", () => {
  it("describes its trigger and hides on Escape", () => {
    render(
      <Tooltip content="Free delivery over ৳3,000">
        <button type="button">Info</button>
      </Tooltip>,
    );
    const button = screen.getByRole("button", { name: "Info" });
    fireEvent.focus(button);
    expect(button).toHaveAccessibleDescription("Free delivery over ৳3,000");
    expect(screen.getByRole("tooltip")).toHaveClass("opacity-100");
    fireEvent.keyDown(button, { key: "Escape" });
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveClass(
      "invisible",
    );
  });
});
