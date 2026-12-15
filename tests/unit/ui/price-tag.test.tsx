import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PriceTag } from "@/components/ui/price-tag";

describe("PriceTag", () => {
  it("shows a sale with the earlier price struck through and spoken labels", () => {
    render(
      <PriceTag
        amount={99_000}
        compareAt={150_000}
        srLabels={{ current: "Sale price", original: "Original price" }}
      />,
    );
    expect(
      screen.getByText("Sale price", { exact: false }).parentElement,
    ).toHaveTextContent("Sale price ৳990");
    expect(screen.getByText("৳1,500").tagName).toBe("S");
  });

  it("ignores compareAt when it is not higher than the price", () => {
    render(<PriceTag amount={150_000} compareAt={150_000} />);
    expect(screen.queryByText("৳1,500", { selector: "s" })).toBeNull();
    expect(screen.getByText("৳1,500")).toBeInTheDocument();
  });
});
