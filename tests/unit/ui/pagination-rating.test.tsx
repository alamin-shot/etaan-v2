import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Pagination } from "@/components/ui/pagination";
import { RatingDisplay, RatingInput } from "@/components/ui/rating";

const labels = {
  nav: "Pagination",
  previous: "Previous",
  next: "Next",
  page: (n: number) => `Page ${n}`,
  status: (n: number, total: number) => `Page ${n} of ${total}`,
};
const hrefFor = (n: number) => `/en/shop?page=${n}` as const;

describe("Pagination", () => {
  it("renders real links and marks the current page", () => {
    render(
      <Pagination
        page={5}
        totalPages={12}
        hrefFor={hrefFor}
        locale="en"
        labels={labels}
      />,
    );
    expect(
      screen.getByRole("navigation", { name: "Pagination" }),
    ).toBeInTheDocument();
    // Two lists (compact for phones, full); CSS shows one, so both mark the current page.
    const current = screen.getAllByRole("link", { name: "Page 5" });
    expect(current).toHaveLength(2);
    current.forEach((link) =>
      expect(link).toHaveAttribute("aria-current", "page"),
    );
    expect(screen.getAllByRole("link", { name: "Page 4" })).toHaveLength(1);
    expect(screen.getByRole("link", { name: "Next" })).toHaveAttribute(
      "href",
      "/en/shop?page=6",
    );
    expect(screen.getAllByRole("link", { name: "Page 12" })).toHaveLength(2);
  });

  it("has no Previous link on page 1; simple variant shows the status", () => {
    render(
      <Pagination
        page={1}
        totalPages={3}
        hrefFor={hrefFor}
        locale="en"
        labels={labels}
        variant="simple"
      />,
    );
    expect(screen.queryByRole("link", { name: "Previous" })).toBeNull();
    expect(screen.getByText("Page 1 of 3")).toBeInTheDocument();
  });
});

describe("Rating", () => {
  it("display reads the label, not the stars", () => {
    render(<RatingDisplay value={4.5} label="4.5 out of 5" />);
    expect(
      screen.getByRole("img", { name: "4.5 out of 5" }),
    ).toBeInTheDocument();
  });

  it("input is a radio group that reports the chosen star", () => {
    const onChange = vi.fn();
    render(
      <RatingInput
        name="r"
        legend="Your rating"
        value={2}
        onChange={onChange}
        starLabel={(n) => `${n} stars`}
      />,
    );
    expect(
      screen.getByRole("group", { name: "Your rating" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "2 stars" })).toBeChecked();
    fireEvent.click(screen.getByRole("radio", { name: "4 stars" }));
    expect(onChange).toHaveBeenCalledWith(4);
  });
});
