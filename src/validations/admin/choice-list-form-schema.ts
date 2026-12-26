import { z } from "zod";

import { CHOICE_LIMITS as MAX } from "@/constants/admin/lists";
import { toSizes } from "@/lib/admin/lists/to-sizes";
import type { ListKind, ListsText } from "@/types/admin/lists";

// One list as a form; colours need a colour, size sets their sizes.
export const createChoiceListSchema = ({
  kind,
  errors: t,
}: {
  kind: ListKind;
  errors: ListsText["errors"];
}) =>
  z
    .object({
      items: z
        .array(
          z.object({
            entry: z.string(),
            uses: z.number(),
            name: z.string().trim().min(1, t.name).max(MAX.name, t.name),
            shown: z.boolean(),
            swatch: z.string().trim(),
            sizes: z.string().trim(),
          }),
        )
        .min(1, t.items)
        .max(MAX.items, t.items),
    })
    .superRefine(({ items }, ctx) => {
      const seen = new Set<string>();
      items.forEach(({ name, swatch, sizes }, index) => {
        const issue = (field: string, message: string) =>
          ctx.addIssue({
            code: "custom",
            path: ["items", index, field],
            message,
          });
        if (seen.has(name.toLowerCase())) issue("name", t.double);
        seen.add(name.toLowerCase());
        if (kind === "colours" && !/^#[0-9a-f]{6}$/i.test(swatch))
          issue("swatch", t.swatch);
        const list = toSizes(sizes);
        const fine = list.length > 0 && list.length <= MAX.sizes;
        if (
          kind === "size-sets" &&
          !(fine && list.every((size) => size.length <= MAX.size))
        )
          issue("sizes", t.sizes);
      });
    });
