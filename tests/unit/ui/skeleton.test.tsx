import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Skeleton } from "@/components/ui/skeleton";

describe("Skeleton", () => {
  it("is hidden from screen readers and draws one bar per line", () => {
    const { container } = render(<Skeleton variant="text" lines={3} />);
    const root = container.firstElementChild;
    expect(root).toHaveAttribute("aria-hidden", "true");
    expect(root?.children).toHaveLength(3);
  });
});
