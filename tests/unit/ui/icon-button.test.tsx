import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { IconButton } from "@/components/ui/icon-button";

describe("IconButton", () => {
  it("is named by its label, and the icon is hidden", () => {
    render(
      <IconButton label="Open basket" icon={<svg data-testid="icon" />} />,
    );
    const button = screen.getByRole("button", { name: "Open basket" });
    expect(button).toHaveAttribute("type", "button");
    expect(screen.getByTestId("icon").parentElement).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });
});
