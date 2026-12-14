import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { RangeSlider, Slider } from "@/components/ui/slider";

describe("Slider", () => {
  it("is a native range with readable value text", () => {
    const onChange = vi.fn();
    render(
      <Slider
        label="Discount"
        min={0}
        max={70}
        step={5}
        value={20}
        onChange={onChange}
        formatValue={(v) => `${v}%`}
      />,
    );
    const input = screen.getByRole("slider", { name: "Discount" });
    expect(input).toHaveAttribute("aria-valuetext", "20%");
    fireEvent.change(input, { target: { value: "35" } });
    expect(onChange).toHaveBeenCalledWith(35);
  });
});

describe("RangeSlider", () => {
  const props = {
    label: "Price",
    min: 0,
    max: 100,
    value: [20, 60] as const,
    thumbLabels: { min: "Minimum price", max: "Maximum price" },
  };

  it("keeps the minimum thumb at or below the maximum", () => {
    const onChange = vi.fn();
    render(<RangeSlider {...props} onChange={onChange} />);
    fireEvent.change(screen.getByRole("slider", { name: "Minimum price" }), {
      target: { value: "90" },
    });
    expect(onChange).toHaveBeenLastCalledWith([60, 60]);
  });

  it("keeps the maximum thumb at or above the minimum", () => {
    const onChange = vi.fn();
    render(<RangeSlider {...props} onChange={onChange} />);
    fireEvent.change(screen.getByRole("slider", { name: "Maximum price" }), {
      target: { value: "5" },
    });
    expect(onChange).toHaveBeenLastCalledWith([20, 20]);
  });
});
