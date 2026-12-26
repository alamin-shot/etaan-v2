import { describe, expect, it } from "vitest";

import { choiceName } from "@/lib/admin/lists/choice-name";
import { toListForm, toListWrite } from "@/lib/admin/lists/list-form";
import { optionsWith } from "@/lib/admin/lists/options-with";
import { toSizes } from "@/lib/admin/lists/to-sizes";
import lists from "@/messages/en/admin-lists.json";
import { createChoiceListSchema } from "@/validations/admin/choice-list-form-schema";

const row = { entry: "", uses: 0, shown: true, swatch: "", sizes: "" };

describe("the shop's own lists (plan 26 C)", () => {
  it("keeps a chosen entry that was hidden since", () => {
    const choices = {
      options: [{ value: "gift", label: "Gift" }],
      names: { gift: "Gift", vip: "VIP" },
    };
    expect(optionsWith(choices, ["gift", "vip", ""])).toEqual([
      { value: "gift", label: "Gift" },
      { value: "vip", label: "VIP" },
    ]);
    expect(choiceName(choices, "gone")).toBe("gone");
  });

  it("goes from list to form and back", () => {
    const values = toListForm({
      kind: "size-sets",
      version: 3,
      items: [
        { id: "a", name: "Letters", hidden: true, uses: 2, sizes: ["S", "M"] },
      ],
    });
    expect(values.items[0]).toMatchObject({ entry: "a", sizes: "S, M" });
    expect(toListWrite("size-sets", values, 3)).toEqual({
      version: 3,
      items: [{ id: "a", name: "Letters", hidden: true, sizes: ["S", "M"] }],
    });
    expect(toSizes(" S,M ,, S")).toEqual(["S", "M"]);
  });

  it("names the field to fix", () => {
    const { errors } = lists;
    const check = (kind: "colours" | "size-sets", items: object[]) =>
      createChoiceListSchema({ kind, errors })
        .safeParse({ items })
        .error?.issues.map(({ path, message }) => [path.at(-1), message]);
    const red = { ...row, name: "Red", swatch: "#ff0000" };
    expect(check("colours", [red])).toBeUndefined();
    expect(check("colours", [red, { ...red, name: "red" }])).toEqual([
      ["name", errors.double],
    ]);
    expect(check("colours", [{ ...red, swatch: "red" }])).toEqual([
      ["swatch", errors.swatch],
    ]);
    expect(check("size-sets", [{ ...row, name: "Feet" }])).toEqual([
      ["sizes", errors.sizes],
    ]);
    expect(check("colours", [])).toEqual([["items", errors.items]]);
  });
});
