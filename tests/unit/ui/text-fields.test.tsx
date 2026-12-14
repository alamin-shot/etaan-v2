import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

describe("Input", () => {
  it("is labelled and links hint and error text", () => {
    render(
      <Input label="Phone" hint="11 digits" error="Enter a valid number" />,
    );
    const input = screen.getByLabelText("Phone");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("11 digits Enter a valid number");
  });

  it("has no description or invalid state when there is none", () => {
    render(<Input label="Name" />);
    const input = screen.getByLabelText("Name");
    expect(input).not.toHaveAttribute("aria-invalid");
    expect(input).not.toHaveAttribute("aria-describedby");
  });
});

describe("Textarea", () => {
  it("shows the counter for a controlled value", () => {
    render(
      <Textarea
        label="Note"
        value="hello"
        maxLength={200}
        showCounter
        onChange={() => {}}
      />,
    );
    expect(screen.getByText("5 / 200")).toBeInTheDocument();
  });
});
