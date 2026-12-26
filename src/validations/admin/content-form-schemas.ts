import { z } from "zod";

import {
  CONTENT_LIMITS as MAX,
  SECTION_TYPES,
} from "@/constants/admin/content";
import { PRODUCT_SORTS } from "@/constants/catalog/product-sorts";
import { formImageSchema } from "@/validations/admin/form-image-schema";
import type { ContentErrors } from "@/types/forms/admin-content";

const isPath = (text: string) => /^\/(?!\/)\S*$/.test(text);
const isCount = (text: string) =>
  /^\d{1,2}$/.test(text) && Number(text) >= 1 && Number(text) <= MAX.railMax;

const image = formImageSchema.nullable();
const query = z.object({
  category: z.string(),
  collection: z.string(),
  sort: z.enum(PRODUCT_SORTS),
  pageSize: z.string().trim(),
});

// One home section in the form: every kind's fields together, checked by its kind.
const section = (t: ContentErrors) =>
  z
    .object({
      sectionId: z.string(),
      type: z.enum(SECTION_TYPES),
      shown: z.boolean(),
      title: z.string().trim(),
      ctaLabel: z.string().trim(),
      href: z.string().trim(),
      viewAllHref: z.string().trim(),
      desktopImage: image,
      mobileImage: image,
      query,
      tiles: z.array(
        z.object({ title: z.string().trim(), href: z.string().trim(), image }),
      ),
      tabs: z.array(z.object({ label: z.string().trim(), query })),
    })
    .superRefine((s, ctx) => {
      const need = (ok: boolean, path: (string | number)[], message: string) =>
        ok || ctx.addIssue({ code: "custom", path, message });
      const text = (v: string, max: number) => v.length > 0 && v.length <= max;
      const pic = (v: z.infer<typeof image>, path: (string | number)[]) =>
        need(Boolean(v?.alt), v ? [...path, "alt"] : path, t.image);
      const banner = s.type === "heroBanner" || s.type === "promoBanner";
      if (banner) {
        need(isPath(s.href), ["href"], t.href);
        pic(s.desktopImage, ["desktopImage"]);
        pic(s.mobileImage, ["mobileImage"]);
      }
      if (s.type !== "promoBanner")
        need(text(s.title, MAX.title), ["title"], t.title);
      if (s.type === "heroBanner")
        need(text(s.ctaLabel, MAX.label), ["ctaLabel"], t.label);
      if (s.type === "productRail") {
        need(isPath(s.viewAllHref), ["viewAllHref"], t.href);
        need(isCount(s.query.pageSize), ["query", "pageSize"], t.count);
      }
      if (s.type === "tileGrid") {
        const count = s.tiles.length;
        need(count > 0 && count <= MAX.tiles, ["tiles"], t.tiles);
        s.tiles.forEach((tile, i) => {
          need(text(tile.title, MAX.label), ["tiles", i, "title"], t.label);
          need(isPath(tile.href), ["tiles", i, "href"], t.href);
          pic(tile.image, ["tiles", i, "image"]);
        });
      }
      if (s.type === "tabbedRail") {
        const count = s.tabs.length;
        need(count > 0 && count <= MAX.tabs, ["tabs"], t.tabs);
        s.tabs.forEach((tab, i) => {
          need(text(tab.label, MAX.label), ["tabs", i, "label"], t.label);
          const path = ["tabs", i, "query", "pageSize"];
          need(isCount(tab.query.pageSize), path, t.count);
        });
      }
    });

export const createHomeFormSchema = (t: ContentErrors) =>
  z.object({ sections: z.array(section(t)).max(MAX.sections, t.sections) });
