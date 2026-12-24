import { describe, expect, it } from "vitest";

import { filterSeoRows, seoListRows } from "@/lib/admin/seo/seo-list-rows";
import admin from "@/messages/en/admin.json";
import type { AdminCategoryRow } from "@/types/api/admin/categories";
import type { AdminPageSeo } from "@/types/api/admin/page-seo";

const page = (id: AdminPageSeo["id"], title: string): AdminPageSeo => ({
  id,
  type: id === "home" ? "home" : "page",
  title,
  description: "",
  version: 1,
  updatedAt: null,
});
const category = (id: string, seoTitle?: string): AdminCategoryRow => ({
  id,
  kind: "category",
  parentId: null,
  hidden: false,
  scope: "full",
  productCount: 1,
  deletable: false,
  name: "Shirts",
  depth: 2,
  seoTitle,
});
const rows = seoListRows(
  [page("home", "Everyday clothing"), page("faq", "")],
  [category("men/shirts", "Shirts for men"), category("women/shirts")],
  admin.seo.names,
);
const ids = (query: Parameters<typeof filterSeoRows>[1]) =>
  filterSeoRows(rows, query).map((row) => row.id);

describe("SEO list (D-310)", () => {
  it("joins pages and categories, each with its address and editor", () => {
    expect(rows.map((row) => [row.path, row.editHref])).toEqual([
      ["/", "/admin/seo/pages/home"],
      ["/faq", "/admin/seo/pages/faq"],
      ["/c/men/shirts", "/admin/categories/men/shirts"],
      ["/c/women/shirts", "/admin/categories/women/shirts"],
    ]);
  });

  it("searches name, address and title, whatever the capitals", () => {
    expect(ids({ q: "EVERYDAY" })).toEqual(["home"]);
    expect(ids({ q: "/c/women" })).toEqual(["women/shirts"]);
  });

  it("filters by kind and by own or automatic text; unknown is neither", () => {
    expect(ids({ q: "", kind: "page" })).toEqual(["home", "faq"]);
    expect(ids({ q: "", text: "own" })).toEqual(["home", "men/shirts"]);
    expect(ids({ q: "", text: "auto" })).toEqual(["faq"]);
  });
});
