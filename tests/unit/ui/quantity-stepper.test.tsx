import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { QuantityStepper } from "@/components/ui/quantity-stepper";

const labels = {
  quantity: "Quantity",
  decrease: "Decrease",
  increase: "Increase",
};

describe("QuantityStepper", () => {
  it("steps within min and max", () => {
    const onChange = vi.fn();
    render(
      <QuantityStepper value={1} max={2} onChange={onChange} labels={labels} />,
    );
    expect(screen.getByRole("button", { name: "Decrease" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Increase" }));
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it("stops at max (stock)", () => {
    render(
      <QuantityStepper value={2} max={2} onChange={() => {}} labels={labels} />,
    );
    expect(screen.getByRole("button", { name: "Increase" })).toBeDisabled();
    expect(screen.getByRole("group", { name: "Quantity" })).toHaveTextContent(
      "2",
    );
  });
});
