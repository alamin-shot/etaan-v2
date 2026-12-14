import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";

import { Select } from "@/components/ui/select";

const options = [
  { value: "s", label: "Small" },
  { value: "m", label: "Medium" },
  { value: "l", label: "Large" },
];

function Harness() {
  const [value, setValue] = useState("m");
  return (
    <Select
      label="Size"
      options={options}
      value={value}
      onChange={setValue}
      placeholder="Choose"
    />
  );
}

describe("Select", () => {
  it("opens with ArrowDown on the chosen option, moves, and picks with Enter", () => {
    render(<Harness />);
    const trigger = screen.getByRole("button", { name: "Size" });
    expect(trigger).toHaveTextContent("Medium");

    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("option", { name: "Medium" })).toHaveFocus();

    fireEvent.keyDown(document.activeElement ?? trigger, { key: "ArrowDown" });
    expect(screen.getByRole("option", { name: "Large" })).toHaveFocus();

    fireEvent.keyDown(document.activeElement ?? trigger, { key: "Enter" });
    expect(trigger).toHaveTextContent("Large");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
  });

  it("closes on Escape (popover fallback path in jsdom)", () => {
    render(<Harness />);
    const trigger = screen.getByRole("button", { name: "Size" });
    fireEvent.click(trigger);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});
