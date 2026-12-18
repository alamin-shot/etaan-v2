import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { MoneyInput } from "@/components/ui/money-input";

function Money({ spy }: { spy: (value: number | null) => void }) {
  const [value, setValue] = useState<number | null>(125_000);
  return (
    <MoneyInput
      label="Price"
      value={value}
      onChange={(next) => {
        setValue(next);
        spy(next);
      }}
    />
  );
}

// A2 batch 2: price entry in whole Taka, stored as poisha (D-029, D-202).
describe("MoneyInput", () => {
  it("money entry: whole Taka in, poisha out; other keys ignored", () => {
    const spy = vi.fn();
    render(<Money spy={spy} />);
    const input = screen.getByLabelText("Price");
    expect(input).toHaveValue("1250");
    fireEvent.change(input, { target: { value: "1499" } });
    expect(spy).toHaveBeenLastCalledWith(149_900);
    fireEvent.change(input, { target: { value: "14a" } });
    expect(input).toHaveValue("1499");
    fireEvent.change(input, { target: { value: "" } });
    expect(spy).toHaveBeenLastCalledWith(null);
  });
});
