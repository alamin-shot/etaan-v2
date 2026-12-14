import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup } from "@/components/ui/radio";
import { Swatch } from "@/components/ui/swatch";
import { Switch } from "@/components/ui/switch";

describe("Checkbox", () => {
  it("toggles through its label and reads its description", () => {
    render(<Checkbox label="Subscribe" description="Weekly news" />);
    const box = screen.getByRole("checkbox", { name: "Subscribe" });
    fireEvent.click(screen.getByText("Subscribe"));
    expect(box).toBeChecked();
    expect(box).toHaveAccessibleDescription("Weekly news");
  });
});

describe("Switch", () => {
  it("is announced as a switch", () => {
    render(<Switch label="Dark theme" defaultChecked />);
    expect(screen.getByRole("switch", { name: "Dark theme" })).toBeChecked();
  });
});

describe("RadioGroup", () => {
  it("is named by its legend and reports the chosen value", () => {
    const onChange = vi.fn();
    const options = [
      { value: "dhaka", label: "Inside Dhaka" },
      { value: "outside", label: "Outside Dhaka" },
    ];
    render(
      <RadioGroup
        name="zone"
        legend="Delivery"
        options={options}
        value="dhaka"
        onChange={onChange}
      />,
    );
    expect(screen.getByRole("group", { name: "Delivery" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Inside Dhaka" })).toBeChecked();
    fireEvent.click(screen.getByRole("radio", { name: "Outside Dhaka" }));
    expect(onChange).toHaveBeenCalledWith("outside");
  });
});

describe("Swatch", () => {
  it("keeps sold-out sizes selectable and says they are sold out", () => {
    render(
      <Swatch
        name="size"
        value="xl"
        label="XL"
        soldOut
        soldOutLabel="sold out"
      />,
    );
    const radio = screen.getByRole("radio", { name: /XLs*, sold out/ });
    expect(radio).toBeEnabled();
    fireEvent.click(radio);
    expect(radio).toBeChecked();
  });

  it("names a colour swatch by its colour name", () => {
    render(
      <Swatch
        variant="colour"
        name="colour"
        value="black"
        label="Black"
        colour="#111111"
      />,
    );
    expect(screen.getByRole("radio", { name: "Black" })).toBeInTheDocument();
  });
});
