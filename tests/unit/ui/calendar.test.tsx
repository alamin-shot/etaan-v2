import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Calendar } from "@/components/ui/calendar";
import { DatePicker } from "@/components/ui/date-picker";

const labels = { previousMonth: "Previous month", nextMonth: "Next month" };
const base = { locale: "en" as const, labels, today: "2026-12-05" };
const day = (iso: string) =>
  document.querySelector<HTMLButtonElement>(`[data-iso="${iso}"]`);

describe("Calendar", () => {
  it("marks today and the selected day; only one day is tabbable", () => {
    render(<Calendar {...base} value="2026-12-10" onChange={() => {}} />);
    expect(screen.getByRole("grid")).toBeInTheDocument();
    expect(day("2026-12-05")).toHaveAttribute("aria-current", "date");
    expect(day("2026-12-10")?.closest("td")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(document.querySelectorAll('[data-iso][tabindex="0"]')).toHaveLength(
      1,
    );
  });

  it("arrow keys move by day and week; PageDown changes month", () => {
    render(<Calendar {...base} onChange={() => {}} />);
    const grid = screen.getByRole("grid");
    fireEvent.keyDown(grid, { key: "ArrowRight" });
    expect(document.activeElement).toBe(day("2026-12-06"));
    fireEvent.keyDown(grid, { key: "ArrowDown" });
    expect(document.activeElement).toBe(day("2026-12-13"));
    fireEvent.keyDown(grid, { key: "PageDown" });
    expect(document.activeElement).toBe(day("2027-01-13"));
  });

  it("days outside min..max are disabled and focus does not leave the range", () => {
    const onChange = vi.fn();
    render(
      <Calendar
        {...base}
        min="2026-12-05"
        max="2026-12-07"
        onChange={onChange}
      />,
    );
    expect(day("2026-12-04")).toBeDisabled();
    expect(day("2026-12-08")).toBeDisabled();
    fireEvent.keyDown(screen.getByRole("grid"), { key: "ArrowLeft" });
    expect(day("2026-12-05")).toHaveAttribute("tabindex", "0");
    fireEvent.click(day("2026-12-06")!);
    expect(onChange).toHaveBeenCalledWith("2026-12-06");
  });
});

describe("DatePicker", () => {
  it("opens the calendar, picks a day, closes and shows it", () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <DatePicker
        {...base}
        label="Delivery date"
        placeholder="Choose a date"
        onChange={onChange}
      />,
    );
    const trigger = screen.getByRole("button", { name: /Delivery date/ });
    expect(trigger).toHaveTextContent("Choose a date");
    fireEvent.click(trigger);
    fireEvent.click(day("2026-12-09")!);
    expect(onChange).toHaveBeenCalledWith("2026-12-09");
    expect(screen.queryByRole("grid")).toBeNull();
    rerender(
      <DatePicker
        {...base}
        label="Delivery date"
        placeholder="Choose a date"
        value="2026-12-09"
        onChange={onChange}
      />,
    );
    expect(trigger).toHaveTextContent("9");
  });
});
