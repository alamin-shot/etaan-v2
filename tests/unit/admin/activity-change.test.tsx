import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ChangeList } from "@/components/pages/admin-activity/ChangeList";
import t from "@/messages/en/admin-activity.json";

// Personal data and costs come without values (D-342).
describe("a change", () => {
  const show = (before: string | null, after: string | null) => {
    const changes = [{ field: "email", before, after }];
    render(<ChangeList kind="customer" changes={changes} t={t} />);
    return screen.getByRole("listitem").textContent;
  };

  it("without values says only that it changed", () => {
    expect(show(null, null)).toBe("Email: changed");
  });

  it("with one value shows both sides", () => {
    expect(show(null, "a@b.test")).toBe(
      "Email: before empty →  after a@b.test",
    );
  });
});
