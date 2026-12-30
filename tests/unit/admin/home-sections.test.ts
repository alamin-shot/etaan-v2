import { describe, expect, it } from "vitest";

import { toHome, toHomeForm } from "@/lib/admin/content/home-form";
import { createHomeFormSchema } from "@/validations/admin/content-form-schemas";
import {
  adminHomeSchema,
  adminHomeWriteSchema,
} from "@/validations/api/admin/home-schemas";
import text from "@/messages/en/admin-content.json";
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
    const again = toHome(toHomeForm(home), home.version, false);
    expect(again).toEqual(home);
    expect(adminHomeSchema.safeParse(again).success).toBe(true);
  });

  it("a banner with a video: only its id and words are sent, pictures may be missing", () => {
    const video = {
      videoId: "vid_0123456789",
      status: "processing",
      problem: null,
      desktop: null,
      mobile: null,
      alt: "A model walks",
    } as const;
    const bare = { ...banner, desktopImage: null, mobileImage: null };
    const film: AdminHome = {
      version: 1,
      sections: [{ ...base("1"), ...bare, type: "promoBanner", video }],
    };
    const form = toHomeForm(film);
    const sent = toHome(form, 1, true);
    expect(sent.sections[0]).toMatchObject({
      desktopImage: null,
      video: { videoId: video.videoId, alt: video.alt },
    });
    expect(adminHomeWriteSchema.parse(sent)).toEqual(sent);

    const check = createHomeFormSchema(text.errors);
    expect(check.safeParse(form).success).toBe(true);
    form.sections[0]!.video = null;
    expect(check.safeParse(form).error?.issues).toHaveLength(2);
  });
});
