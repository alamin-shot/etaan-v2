import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Accordion } from "@/components/ui/accordion";
import { Tabs } from "@/components/ui/tabs";

const items = ["A", "B", "C"].map((label) => ({
  id: label.toLowerCase(),
  label,
  content: <p>{`Panel ${label}`}</p>,
}));

describe("Tabs", () => {
  it("shows the selected panel, linked to its tab", () => {
    render(<Tabs label="Info" items={items} value="b" onChange={() => {}} />);
    const tab = screen.getByRole("tab", { name: "B" });
    expect(tab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel B");
    expect(screen.getByRole("tabpanel")).toHaveAccessibleName("B");
  });

  it("arrow keys move focus and select (wrapping), Home/End jump", () => {
    const onChange = vi.fn();
    render(<Tabs label="Info" items={items} value="a" onChange={onChange} />);
    const first = screen.getByRole("tab", { name: "A" });
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowRight" });
    expect(onChange).toHaveBeenLastCalledWith("b");
    fireEvent.keyDown(first, { key: "End" });
    expect(onChange).toHaveBeenLastCalledWith("c");
    fireEvent.keyDown(first, { key: "Home" });
    expect(onChange).toHaveBeenLastCalledWith("a");
  });
});

describe("Accordion", () => {
  const faq = [
    { id: "q1", title: "Q1", content: "A1", defaultOpen: true },
    { id: "q2", title: "Q2", content: "A2" },
  ];

  it("uses native details; defaultOpen opens the first", () => {
    const { container } = render(<Accordion items={faq} />);
    const details = container.querySelectorAll("details");
    expect(details).toHaveLength(2);
    expect(details[0]).toHaveAttribute("open");
    expect(details[1]).not.toHaveAttribute("open");
    expect(screen.getByText("Q2").closest("summary")).not.toBeNull();
  });

  it("single variant groups items by name", () => {
    const { container } = render(
      <Accordion items={faq} variant="single" name="faq" />,
    );
    container
      .querySelectorAll("details")
      .forEach((d) => expect(d).toHaveAttribute("name", "faq"));
  });
});
