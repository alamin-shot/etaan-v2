import { describe, expect, it } from "vitest";

import { toHome, toHomeForm } from "@/lib/admin/content/home-form";
import { adminHomeSchema } from "@/validations/api/admin/content-schemas";
import type { AdminHome } from "@/types/api/admin/content";

const image = { src: "/a.webp", alt: "A shirt", width: 20, height: 10 };
const query = { category: "men/shirts", sort: "newest", pageSize: 8 } as const;
const banner = {
  href: "/c/men",
  desktopImage: image,
  mobileImage: image,
} as const;
const base = (id: string) => ({ id, hidden: id === "2" }) as const;
const home: AdminHome = {
  version: 4,
  sections: [
    {
      ...base("1"),
      ...banner,
      type: "heroBanner",
      title: "Winter",
      ctaLabel: "Shop",
    },
    { ...base("2"), ...banner, type: "promoBanner" },
    {
      ...base("3"),
      type: "tileGrid",
      title: "Tiles",
      tiles: [{ title: "Men", href: "/c/men", image }],
    },
    {
      ...base("4"),
      type: "tabbedRail",
      title: "New",
      tabs: [{ label: "Men", query }],
    },
    {
      ...base("5"),
      type: "productRail",
      title: "Row",
      query,
      viewAllHref: "/c/men",
    },
  ],
};

describe("home page sections (plan 24 H)", () => {
  it("every kind comes back from the form unchanged", () => {
    const again = toHome(toHomeForm(home), home.version);
    expect(again).toEqual(home);
    expect(adminHomeSchema.safeParse(again).success).toBe(true);
  });
});
