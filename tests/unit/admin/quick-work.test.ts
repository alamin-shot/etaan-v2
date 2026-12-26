import { describe, expect, it } from "vitest";

import { nextToConfirm } from "@/lib/admin/orders/next-to-confirm";
import office from "@/messages/en/admin-office.json";
import tools from "@/messages/en/admin-tools.json";
import { createQuickAddSchema } from "@/validations/admin/quick-add-form-schema";
import { createRepeatingFormSchema } from "@/validations/admin/repeating-form-schema";

describe("fewer clicks (plan 26 D)", () => {
  it("goes to the next order placed after this one, then to the oldest", () => {
    const at = (id: string, day: number) => ({
      id,
      placedAt: `2026-12-0${day}T10:00:00+06:00`,
    });
    const waiting = [at("c", 3), at("b", 2), at("a", 1)];
    const next = (one: ReturnType<typeof at>) =>
      nextToConfirm(waiting, one)?.id;
    expect(next(at("a", 1))).toBe("b");
    expect(next(at("c", 3))).toBe("a");
    expect(next(at("done", 2))).toBe("c");
    expect(nextToConfirm([at("a", 1)], at("a", 1))).toBeNull();
  });

  it("the short form asks only what its kind needs", () => {
    const empty = {
      name: "X",
      phone: "",
      swatch: "",
      parentId: "",
      sizeSet: "",
    };
    const check = (kind: Parameters<typeof createQuickAddSchema>[0]) =>
      createQuickAddSchema(kind, tools.add.errors).safeParse(empty).success;
    expect(check("supplier")).toBe(true);
    expect(check("colour")).toBe(false);
    expect(check("category")).toBe(false);
  });

  it("a repeating expense has a day every month has", () => {
    const schema = createRepeatingFormSchema(office.repeating.errors);
    const check = (day: string) =>
      schema.safeParse({
        ...{ category: "rent", amount: 100, note: "", active: true },
        day,
      }).success;
    expect(check("28")).toBe(true);
    expect(check("29")).toBe(false);
    expect(check("")).toBe(false);
  });
});
